# AlgoVision — System Architecture

This document describes how AlgoVision's components interact at runtime. For feature details and schemas, see [PROJECT_SPEC.md](./PROJECT_SPEC.md).

---

## 1. Architectural Principles

1. **Separation of concerns** — Step generation lives on the server; rendering lives on the client.
2. **Stateless API** — Access tokens in headers; refresh tokens in HTTP-only cookies.
3. **Event-sourced animations** — Algorithms emit discrete events; the UI is a pure function of `(steps, currentIndex)`.
4. **Progressive delivery** — Lazy-loaded routes; optional step streaming for large graphs later.
5. **Defense in depth** — Validation at edge (client), middleware (server), and schema (Mongoose).

---

## 2. Component Diagram

```mermaid
flowchart TB
    subgraph Client["Client (React + TypeScript)"]
        UI[Pages & Components]
        Redux[Redux Store]
        VizRenderer[Viz Renderer]
        APIClient[Axios API Client]
        UI --> Redux
        UI --> VizRenderer
        Redux --> APIClient
    end

    subgraph Server["Server (Express)"]
        Routes[Routes]
        AuthMW[Auth Middleware]
        ValidMW[Validation Middleware]
        Controllers[Controllers]
        Services[Services Layer]
        VizEngine[Viz Engine]
        Sandbox[Sandbox Runner]
        Routes --> AuthMW --> ValidMW --> Controllers --> Services
        Services --> VizEngine
        Services --> Sandbox
    end

    subgraph Data["Data Layer"]
        MongoDB[(MongoDB Atlas)]
        Redis[(Redis)]
    end

    APIClient -->|HTTPS REST| Routes
    Services --> MongoDB
    Services --> Redis
    VizRenderer -->|steps + index| UI
```

---

## 3. Layer Responsibilities

### 3.1 Client

| Layer | Responsibility |
|-------|----------------|
| **Pages** | Route composition, data fetching triggers |
| **Components** | Presentational UI, viz canvases, forms |
| **Redux** | Auth session, viz playback state, optimistic community actions |
| **Services** | HTTP wrappers, token refresh queue |
| **Algorithms/** | Optional client-side preview generators (must match server output for offline demo mode) |

### 3.2 Server

| Layer | Responsibility |
|-------|----------------|
| **Routes** | HTTP mapping, middleware chain |
| **Controllers** | Request/response shaping, status codes |
| **Services** | Business logic — no direct `req`/`res` |
| **Models** | Mongoose schemas, indexes, hooks |
| **Middleware** | Auth, RBAC, rate limit, validate, error handler |
| **Viz Engine** | Pure algorithm step generators |

---

## 4. Authentication Architecture

```mermaid
sequenceDiagram
    participant C as Client
    participant A as Auth API
    participant D as MongoDB

    C->>A: POST /auth/login { email, password }
    A->>D: Find user, bcrypt.compare
    A->>A: Sign access + refresh JWT
    A->>D: Store refresh token hash
    A-->>C: { accessToken, user } + Set-Cookie refreshToken

    Note over C: Subsequent requests
    C->>A: API call + Authorization Bearer
    A->>A: Verify access JWT

    Note over C: Access expired
    C->>A: POST /auth/refresh-token (cookie)
    A->>D: Validate refresh token
    A-->>C: { new accessToken }
```

**Token policy:**

| Token | Storage | Lifetime | Payload |
|-------|---------|----------|---------|
| Access | Memory / Redux | 15 min | `{ userId, role }` |
| Refresh | HTTP-only cookie | 7 days | `{ userId, tokenId }` |

---

## 5. Visualization Pipeline

```mermaid
flowchart LR
    Input[User Input] --> Validate[Input Validation]
    Validate --> Registry[Algorithm Registry]
    Registry --> Generator[Step Generator]
    Generator --> Steps[Animation Steps]
    Generator --> Stats[Statistics]
    Steps --> Persist[(MongoDB)]
    Stats --> Persist
    Steps --> Response[API Response]
    Stats --> Response
    Response --> Redux[Redux viz slice]
    Redux --> Renderer[Canvas Renderer]
    Renderer --> Motion[Framer Motion]
```

### Step Event Types (union)

```typescript
type AnimationEvent =
  | { type: 'compare'; indices: number[]; values?: number[] }
  | { type: 'swap'; indices: number[] }
  | { type: 'overwrite'; index: number; value: number }
  | { type: 'highlight'; indices: number[]; label?: string }
  | { type: 'pivot'; index: number; value: number }
  | { type: 'partition'; left: number; right: number; pivotIndex: number }
  | { type: 'visit-node'; nodeId: string }
  | { type: 'visit-edge'; from: string; to: string; weight?: number }
  | { type: 'rotate'; nodeId: string; direction: 'left' | 'right' }
  | { type: 'pointer'; name: string; nodeId: string }
  | { type: 'message'; text: string };
```

---

## 6. Comparison Mode

```
POST /compare { algorithmA, algorithmB, input }
                    │
        ┌───────────┴───────────┐
        ▼                       ▼
  Generator A              Generator B
        │                       │
        └───────────┬───────────┘
                    ▼
            ComparisonResult
    { resultA, resultB, summary }
```

**Summary object:**

```json
{
  "fasterAlgorithm": "merge-sort",
  "comparisonDelta": { "comparisons": 42, "swaps": 18 },
  "recommendation": "Merge Sort scales better for larger inputs due to O(n log n) average case."
}
```

---

## 7. Caching Strategy

| Key pattern | TTL | Invalidation |
|-------------|-----|--------------|
| `algorithms:all` | 1 hour | Admin updates catalog |
| `algorithms:slug:{slug}` | 1 hour | Seed reload |
| `posts:trending` | 5 min | New like/post |
| `user:progress:{userId}` | 10 min | PUT /progress |

Use **cache-aside**: read Redis first; on miss, query MongoDB and populate cache.

---

## 8. Sandbox Security Model

```
User code → AST parse (block require, import, eval)
         → isolated-vm context (memory limit 32MB, timeout 3s)
         → Wrapped with step-emitter hook (optional)
         → Return { output, stats, error? }
```

**Never** use `eval()` or `Function()` on raw user input in the main process.

---

## 9. Deployment Topology

```
                    ┌─────────────┐
                    │   Vercel    │
                    │  (React SPA)│
                    └──────┬──────┘
                           │ HTTPS
                    ┌──────▼──────┐
                    │   Render    │
                    │  (Express)  │
                    └──────┬──────┘
              ┌────────────┼────────────┐
              ▼            ▼            ▼
        ┌──────────┐ ┌──────────┐ ┌──────────┐
        │ MongoDB  │ │  Redis   │ │  Email   │
        │  Atlas   │ │ (Upstash)│ │ (Resend) │
        └──────────┘ └──────────┘ └──────────┘
```

**CI/CD (GitHub Actions):**

```
on: [push, pull_request]
jobs:
  test:
    - npm ci (client + server)
    - lint
    - jest --coverage
  deploy:
    - on main only
    - vercel deploy (client)
    - render deploy hook (server)
```

---

## 10. Folder Structure — Server Detail

```
server/
├── src/
│   ├── index.ts
│   ├── app.ts
│   ├── config/
│   │   ├── db.ts
│   │   ├── redis.ts
│   │   └── swagger.ts
│   ├── controllers/
│   │   ├── auth.controller.ts
│   │   ├── visualization.controller.ts
│   │   ├── progress.controller.ts
│   │   ├── community.controller.ts
│   │   └── admin.controller.ts
│   ├── middleware/
│   │   ├── auth.middleware.ts
│   │   ├── rbac.middleware.ts
│   │   ├── validate.middleware.ts
│   │   ├── rateLimit.middleware.ts
│   │   └── error.middleware.ts
│   ├── models/
│   │   ├── User.model.ts
│   │   ├── Visualization.model.ts
│   │   ├── Progress.model.ts
│   │   ├── Algorithm.model.ts
│   │   └── SharedPost.model.ts
│   ├── routes/
│   │   └── index.ts
│   ├── services/
│   │   ├── auth.service.ts
│   │   ├── visualization.service.ts
│   │   ├── analytics.service.ts
│   │   ├── community.service.ts
│   │   └── sandbox.service.ts
│   ├── algorithms/
│   │   ├── registry.ts
│   │   ├── base.generator.ts
│   │   ├── sorting/
│   │   ├── graph/
│   │   ├── tree/
│   │   └── linked-list/
│   └── utils/
│       ├── logger.ts
│       ├── jwt.ts
│       └── ApiError.ts
├── tests/
├── Dockerfile
└── package.json
```

---

## 11. Folder Structure — Client Detail

```
client/
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── pages/
│   │   ├── Landing.tsx
│   │   ├── Dashboard.tsx
│   │   ├── AlgorithmCatalog.tsx
│   │   ├── AlgorithmDetail.tsx
│   │   ├── Compare.tsx
│   │   ├── History.tsx
│   │   ├── Community.tsx
│   │   ├── Playground.tsx
│   │   └── admin/
│   ├── components/
│   │   ├── layout/
│   │   ├── auth/
│   │   ├── viz/
│   │   │   ├── ArrayViz.tsx
│   │   │   ├── GraphViz.tsx
│   │   │   ├── TreeViz.tsx
│   │   │   └── PlaybackControls.tsx
│   │   ├── learning/
│   │   └── community/
│   ├── redux/
│   │   ├── store.ts
│   │   └── slices/
│   │       ├── authSlice.ts
│   │       ├── vizSlice.ts
│   │       └── progressSlice.ts
│   ├── services/
│   │   └── api.ts
│   └── hooks/
│       ├── useAuth.ts
│       └── useVizPlayback.ts
└── package.json
```

---

## 12. Error Handling Flow

```
Controller throws ApiError(400, 'VALIDATION_ERROR', details)
        ↓
error.middleware catches
        ↓
Winston logs { level, message, stack, requestId }
        ↓
Client receives { success: false, error: { code, message, details } }
        ↓
Redux / toast displays user-friendly message
```

---

## 13. Scalability Notes (Future)

- **Step streaming:** For graphs with 10k+ events, stream steps via SSE instead of single payload.
- **Worker threads:** Offload heavy generators to `worker_threads` pool.
- **Read replicas:** MongoDB Atlas read preference for catalog and community feeds.
- **CDN:** Cache static algorithm learning content as JSON at build time.

---

*This architecture supports the 14-week roadmap in PROJECT_SPEC.md and can ship an MVP (auth + 6 sorts + dashboard) in ~5 weeks.*
