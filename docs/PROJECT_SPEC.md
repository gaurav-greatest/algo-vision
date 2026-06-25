# AlgoVision — Project Specification

> **Version:** 1.0  
> **Status:** Planning / Pre-implementation  
> **Audience:** SDE internship & entry-level portfolio reviewers

---

## Table of Contents

1. [Product Vision](#1-product-vision)
2. [Target Audience](#2-target-audience)
3. [Feature Breakdown](#3-feature-breakdown)
4. [System Architecture](#4-system-architecture)
5. [API Design](#5-api-design)
6. [Database Schemas](#6-database-schemas)
7. [UI Page Map](#7-ui-page-map)
8. [Visualization Engine Design](#8-visualization-engine-design)
9. [Engineering Requirements](#9-engineering-requirements)
10. [Development Roadmap](#10-development-roadmap)
11. [Resume Bullet Points](#11-resume-bullet-points)
12. [Stretch Goals](#12-stretch-goals)

---

## 1. Product Vision

AlgoVision is an interactive learning platform where users:

- Explore DSA concepts through **step-by-step visual animations**
- **Experiment** with custom inputs in an algorithm playground
- **Save and replay** previous runs with full analytics
- **Track progress** across topics over time
- **Compare algorithms** side by side on identical input
- **Share** public visualizations with the community
- Use a **personalized dashboard** to continue learning efficiently

The platform must feel **polished, scalable, and engineered like a real SaaS product** — not a college mini-project.

### Core Problem

DSA is hard to understand through static explanations alone. Users need an interactive environment combining:

| Pillar | Value |
|--------|-------|
| Visual learning | Intuition through animation |
| Conceptual depth | Explanations, pseudocode, complexity |
| Performance insight | Comparisons, swaps, visits, runtime |
| Personalization | Progress, history, recommendations |
| Social discovery | Share, like, comment, trending |

---

## 2. Target Audience

| Persona | Primary need |
|---------|--------------|
| Interview prep students | Fast intuition + complexity recall |
| DSA beginners | Guided, visual first exposure |
| Working developers | Quick revision and tradeoff comparison |
| Performance analysts | Side-by-side metrics on same input |
| Community contributors | Publish and discover demos |

---

## 3. Feature Breakdown

### 3.1 Authentication & Account System

| Feature | Priority | Notes |
|---------|----------|-------|
| Registration (name, email, password) | P0 | Unique email, strong password rules |
| Login / logout | P0 | JWT access + refresh flow |
| HTTP-only secure cookies | P0 | Refresh token storage |
| Password hashing (bcrypt) | P0 | Cost factor ≥ 12 |
| Forgot / reset password | P1 | Email token with expiry |
| Email verification | P2 | Optional MVP stretch |
| Profile management | P1 | Name, avatar URL |
| Password change | P1 | Requires current password |
| Activity history | P2 | Last logins, viz count |

**Validation:** unique email, strong passwords, server-side sanitization, express-validator or Zod on all inputs.

---

### 3.2 Algorithm Visualization Engine

The heart of the system. Converts algorithm logic into **structured animation steps** consumed by the frontend renderer.

#### Sorting (P0)

| Algorithm | Events |
|-----------|--------|
| Bubble Sort | compare, swap, sorted-boundary |
| Selection Sort | compare, swap, min-index highlight |
| Insertion Sort | compare, shift/overwrite, insert |
| Merge Sort | compare, merge, overwrite, divide |
| Quick Sort | compare, swap, pivot, partition |
| Heap Sort | compare, swap, heapify, extract |

**Event schema example:**

```json
[
  { "type": "compare", "indices": [1, 2], "values": [5, 3] },
  { "type": "swap", "indices": [1, 2] },
  { "type": "highlight", "indices": [0, 1, 2], "label": "sorted" },
  { "type": "pivot", "index": 3, "value": 8 },
  { "type": "partition", "left": 0, "right": 4, "pivotIndex": 3 }
]
```

#### Graph Algorithms (P1)

| Algorithm | Capabilities |
|-----------|--------------|
| BFS | Level-order visit, frontier edges |
| DFS | Stack/recursion visit order |
| Dijkstra | Distance updates, relax edges |
| A* | Heuristic-guided expansion |
| Prim's MST | Growing tree, edge selection |
| Kruskal's MST | Union-find, sorted edges |

**Graph editor:** add/remove/drag nodes, weighted edges, delete edges, highlight visited nodes and active frontier.

#### Tree Structures (P1)

| Structure | Operations |
|-----------|------------|
| Binary Search Tree | insert, search, delete |
| AVL Tree | insert, delete, rotations (LL, RR, LR, RL) |
| Heap | insert, extract-min/max, heapify |

**Visualization:** level-by-level layout, node highlight transitions, rotation animations.

#### Linked Lists (P1)

| Type | Operations |
|------|------------|
| Singly linked | insert head/tail/index, delete, search |
| Doubly linked | bidirectional pointer animation |
| Circular linked | cycle visualization |

---

### 3.3 Algorithm Learning Hub (P0)

Every algorithm page is a **mini learning module**:

- Plain-language explanation
- Step-by-step working principle
- Pseudocode (syntax-highlighted)
- Time & space complexity
- Best / average / worst-case behavior
- Advantages & disadvantages
- Real-world use cases
- Common interview questions

**Layout:** hero + viz panel + tabbed content (Explanation | Complexity | Code | Practice).

---

### 3.4 Personalized Dashboard (P1)

Post-login home summarizing the learning journey:

| Widget | Data source |
|--------|-------------|
| Topic progress bars | `Progress.topicProgress` |
| Completed algorithms | `Progress.completedAlgorithms` |
| Recently viewed | `Visualization` + `Progress.lastVisited` |
| Bookmarks | `Bookmark` collection |
| Saved runs | `Visualization` history |
| Streaks / achievements | Derived analytics |
| Suggested next | Rule-based recommender |

Example metrics: Sorting 75%, Graphs 45%, Trees 20%.

---

### 3.5 Visualization History System (P1)

Persist every run for replay and trend analysis.

**Record shape:**

```json
{
  "userId": "ObjectId",
  "algorithm": "quick-sort",
  "category": "sorting",
  "input": [5, 3, 8, 1],
  "steps": [],
  "statistics": {
    "executionTimeMs": 12,
    "comparisons": 9,
    "swaps": 4,
    "overwrites": 2,
    "recursionDepth": 3
  },
  "createdAt": "ISO8601"
}
```

**User actions:** replay, compare runs, filter by algorithm/category, view performance trends (chart over time).

---

### 3.6 Side-by-Side Comparison Tool (P1)

Run two algorithms on **identical input** with parallel timelines.

| Comparison type | Example |
|-----------------|---------|
| Sorting | Bubble Sort vs Merge Sort |
| Graph traversal | BFS vs DFS |
| Trees | BST vs AVL insertion |

**Display:** dual animation panels, execution time, comparisons, swaps, recursion depth, memory/visit stats, final summary card.

---

### 3.7 Analytics Engine (P1)

Server-side metric collection during step generation:

| Domain | Metrics |
|--------|---------|
| Sorting | comparisons, swaps, overwrites, runtime |
| Graphs | nodes visited, edges explored, path length |
| Trees | height, balancing events, rotations |
| Recursion | max depth, call count |
| Trends | input size vs runtime (stored per user) |

Metrics feed dashboard widgets and comparison summaries.

---

### 3.8 Community Sharing (P2)

Users publish visualizations publicly.

**Post fields:** title, algorithm, input size, description, performance summary, visibility toggle.

**Social actions:** like, save, comment, re-run visualization, browse popular/trending.

**Moderation hooks:** report post, admin hide/remove.

---

### 3.9 Custom Algorithm Playground (P2)

Sandboxed execution of user-submitted logic:

```javascript
function customSort(arr) {
  // user-defined logic
}
```

**Requirements:**

- Isolated execution (VM2 / isolated-vm / worker sandbox)
- Timeout and memory limits
- No filesystem/network access
- Output + execution stats
- Optional complexity estimation (input-size sweep)
- Step extraction when user follows generator contract

---

### 3.10 Admin & Moderation (P2)

| Capability | Endpoint area |
|------------|---------------|
| User list / ban | `/api/admin/users` |
| Reported content review | `/api/admin/reports` |
| Shared viz management | `/api/admin/posts` |
| Platform analytics | DAU, viz count, top algorithms |
| Rate-limit overrides | Config / env |

**RBAC:** `role: "user" | "admin"` on User model; middleware guards admin routes.

---

## 4. System Architecture

### 4.1 High-Level Diagram

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         CLIENT (React + TS)                              │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────────┐  │
│  │  Pages   │ │  Redux   │ │ Viz      │ │ Framer   │ │ React Router │  │
│  │          │ │  Store   │ │ Renderer │ │ Motion   │ │ (lazy routes)│  │
│  └────┬─────┘ └────┬─────┘ └────┬─────┘ └──────────┘ └──────────────┘  │
│       └────────────┴────────────┘                                       │
│                         │ HTTPS (axios)                                  │
└─────────────────────────┼───────────────────────────────────────────────┘
                          ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                    API GATEWAY LAYER (Express)                           │
│  ┌────────────┐ ┌────────────┐ ┌────────────┐ ┌────────────────────────┐│
│  │ Auth MW    │ │ Validation │ │ Rate Limit │ │ Error Handler + Winston││
│  └────────────┘ └────────────┘ └────────────┘ └────────────────────────┘│
└─────────────────────────┬───────────────────────────────────────────────┘
                          │
        ┌─────────────────┼─────────────────┐
        ▼                 ▼                 ▼
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│ Auth Service │  │ Viz Engine   │  │ Community    │
│ JWT/bcrypt   │  │ Step Gen     │  │ Posts/Likes  │
└──────┬───────┘  └──────┬───────┘  └──────┬───────┘
       │                 │                 │
       └─────────────────┼─────────────────┘
                         ▼
              ┌──────────────────────┐
              │   MongoDB Atlas      │
              │ Users, Viz, Progress │
              │ Posts, Analytics     │
              └──────────┬───────────┘
                         │
              ┌──────────▼───────────┐
              │   Redis (cache)      │
              │ Algorithm catalog,   │
              │ trending posts       │
              └──────────────────────┘
```

### 4.2 Request Flow — Visualization Run

```
User submits input → POST /api/visualizations
  → Validate input (size limits, type checks)
  → Auth middleware (attach userId)
  → VizService.generateSteps(algorithm, input)
  → AnalyticsService.collect(metrics)
  → Persist Visualization document
  → Update Progress (lastVisited, optional completion)
  → Return { steps, statistics, id }
Client → Redux stores run → Framer Motion plays timeline
```

### 4.3 Auth Flow

```
Register/Login → Access token (15m, Authorization header)
              → Refresh token (7d, HTTP-only Secure cookie)
Refresh → POST /api/auth/refresh-token → new access token
Logout → Clear cookie + invalidate refresh token in DB/Redis
```

### 4.4 Security Model

| Concern | Mitigation |
|---------|------------|
| XSS | HTTP-only cookies, sanitize outputs |
| CSRF | SameSite cookies, CSRF token for state-changing ops |
| Injection | Mongoose parameterized queries, input validation |
| Brute force | Rate limiting on auth routes |
| Sandbox escape | isolated-vm, timeouts, no require() |
| RBAC | Role middleware on admin routes |

---

## 5. API Design

Base URL: `/api`  
Auth: `Authorization: Bearer <accessToken>` unless noted.

### 5.1 Authentication

| Method | Endpoint | Body | Response |
|--------|----------|------|----------|
| POST | `/auth/register` | `{ name, email, password }` | `{ user, accessToken }` + refresh cookie |
| POST | `/auth/login` | `{ email, password }` | `{ user, accessToken }` + refresh cookie |
| POST | `/auth/logout` | — | `{ message }` |
| POST | `/auth/refresh-token` | — (cookie) | `{ accessToken }` |
| POST | `/auth/forgot-password` | `{ email }` | `{ message }` |
| POST | `/auth/reset-password` | `{ token, password }` | `{ message }` |
| GET | `/auth/me` | — | `{ user }` |
| PATCH | `/auth/profile` | `{ name, avatar }` | `{ user }` |
| PATCH | `/auth/password` | `{ currentPassword, newPassword }` | `{ message }` |

### 5.2 Algorithms (Catalog)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/algorithms` | List all (`?category=sorting`) — cached in Redis |
| GET | `/algorithms/:slug` | Single algorithm metadata + learning content |

### 5.3 Visualizations

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/visualizations` | Run algorithm: `{ algorithm, input, options? }` |
| GET | `/visualizations` | User history (`?algorithm=&page=&limit=`) |
| GET | `/visualizations/:id` | Single run with steps |
| DELETE | `/visualizations/:id` | Delete own run |

### 5.4 Progress

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/progress` | User progress document |
| PUT | `/progress` | Update bookmarks, mark complete |
| GET | `/progress/trends` | Analytics trends for charts |

### 5.5 Comparison

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/compare` | `{ algorithmA, algorithmB, input }` → dual steps + stats |

### 5.6 Community

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/posts` | Create shared visualization |
| GET | `/posts` | Feed (`?sort=trending\|recent`) |
| GET | `/posts/:id` | Single post |
| POST | `/posts/:id/like` | Toggle like |
| POST | `/posts/:id/comment` | `{ text }` |
| POST | `/posts/:id/save` | Bookmark post |
| POST | `/posts/:id/report` | `{ reason }` |

### 5.7 Playground

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/playground/run` | `{ code, input, language }` → output + stats |
| POST | `/playground/visualize` | `{ code, input }` → steps if compatible |

### 5.8 Admin

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/admin/users` | Paginated user list |
| PATCH | `/admin/users/:id` | Ban / role change |
| GET | `/admin/posts` | All posts + report flags |
| PATCH | `/admin/posts/:id` | Hide / remove |
| GET | `/admin/analytics` | Platform-wide metrics |

### 5.9 Standard Error Format

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Human-readable message",
    "details": [{ "field": "email", "message": "Invalid format" }]
  }
}
```

---

## 6. Database Schemas

### 6.1 User

```javascript
{
  _id: ObjectId,
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, select: false },
  avatar: { type: String, default: null },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  isVerified: { type: Boolean, default: false },
  refreshTokens: [{ token: String, expiresAt: Date }],
  resetPasswordToken: String,
  resetPasswordExpires: Date,
  lastLoginAt: Date,
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:** `email` (unique), `role`

---

### 6.2 Algorithm (Catalog — seed data)

```javascript
{
  _id: ObjectId,
  slug: { type: String, unique: true },        // e.g. "quick-sort"
  name: String,                                 // "Quick Sort"
  category: { type: String, enum: ['sorting','graph','tree','linked-list'] },
  description: String,
  explanation: String,                        // markdown
  pseudocode: String,
  timeComplexity: { best: String, average: String, worst: String },
  spaceComplexity: String,
  advantages: [String],
  disadvantages: [String],
  useCases: [String],
  interviewNotes: [String],
  defaultInput: Mixed,
  isActive: { type: Boolean, default: true }
}
```

---

### 6.3 Visualization

```javascript
{
  _id: ObjectId,
  userId: { type: ObjectId, ref: 'User', required: true, index: true },
  algorithm: { type: String, required: true },
  category: String,
  inputData: Mixed,
  steps: [{ type: Mixed }],                   // animation events (optional store)
  statistics: {
    executionTimeMs: Number,
    comparisons: Number,
    swaps: Number,
    overwrites: Number,
    nodesVisited: Number,
    edgesExplored: Number,
    rotations: Number,
    recursionDepth: Number,
    recursionCalls: Number
  },
  isPublic: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now, index: true }
}
```

**Indexes:** `{ userId: 1, createdAt: -1 }`, `{ userId: 1, algorithm: 1 }`

---

### 6.4 Progress

```javascript
{
  _id: ObjectId,
  userId: { type: ObjectId, ref: 'User', unique: true },
  completedAlgorithms: [String],               // slugs
  topicProgress: {
    sorting: { type: Number, default: 0 },     // 0–100
    graph: { type: Number, default: 0 },
    tree: { type: Number, default: 0 },
    linkedList: { type: Number, default: 0 }
  },
  bookmarks: [{ type: ObjectId, ref: 'Algorithm' }],
  savedPostIds: [{ type: ObjectId, ref: 'SharedPost' }],
  lastVisited: [{
    algorithm: String,
    visitedAt: Date
  }],
  streak: { current: Number, longest: Number, lastActiveDate: Date },
  updatedAt: Date
}
```

---

### 6.5 SharedPost (Community)

```javascript
{
  _id: ObjectId,
  userId: { type: ObjectId, ref: 'User', required: true },
  visualizationId: { type: ObjectId, ref: 'Visualization' },
  title: { type: String, required: true },
  algorithm: String,
  description: String,
  inputSize: Number,
  performanceSummary: Mixed,
  likes: [{ type: ObjectId, ref: 'User' }],
  likeCount: { type: Number, default: 0 },
  comments: [{
    userId: ObjectId,
    text: String,
    createdAt: Date
  }],
  visibility: { type: String, enum: ['public', 'private'], default: 'public' },
  reportCount: { type: Number, default: 0 },
  isHidden: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
}
```

**Indexes:** `{ visibility: 1, likeCount: -1 }`, `{ createdAt: -1 }`

---

### 6.6 AnalyticsSnapshot (optional — trends)

```javascript
{
  userId: ObjectId,
  algorithm: String,
  inputSize: Number,
  executionTimeMs: Number,
  comparisons: Number,
  recordedAt: Date
}
```

---

## 7. UI Page Map

### 7.1 Public Routes

| Route | Page | Description |
|-------|------|-------------|
| `/` | Landing | Hero, feature grid, CTA to explore |
| `/algorithms` | Algorithm Catalog | Filter by category, search |
| `/algorithms/:slug` | Algorithm Detail | Viz + learning hub tabs |
| `/compare` | Comparison Tool | Dual-algorithm runner (guest: limited) |
| `/community` | Community Feed | Trending / recent posts |
| `/community/:id` | Post Detail | Comments, re-run, like |
| `/login` | Login | |
| `/register` | Register | |
| `/forgot-password` | Forgot Password | |
| `/reset-password/:token` | Reset Password | |

### 7.2 Protected Routes (require auth)

| Route | Page | Description |
|-------|------|-------------|
| `/dashboard` | Dashboard | Progress, streaks, suggestions |
| `/history` | Visualization History | Filter, replay, trends chart |
| `/bookmarks` | Bookmarks | Saved algorithms & posts |
| `/playground` | Custom Playground | Code editor + sandbox run |
| `/profile` | Profile Settings | Name, avatar, password |
| `/profile/activity` | Activity History | Recent actions |

### 7.3 Admin Routes

| Route | Page | Description |
|-------|------|-------------|
| `/admin` | Admin Dashboard | Platform metrics |
| `/admin/users` | User Management | |
| `/admin/posts` | Content Moderation | |
| `/admin/reports` | Report Queue | |

### 7.4 Key UI Components

```
Layout: AppShell, Navbar, Sidebar, Footer
Auth: LoginForm, RegisterForm, ProtectedRoute
Viz: ArrayBars, GraphCanvas, TreeCanvas, LinkedListCanvas, TimelineControls
Learning: ComplexityBadge, PseudocodeBlock, InterviewTips
Dashboard: ProgressRing, TopicBar, StreakBadge, SuggestionCard
Community: PostCard, CommentThread, LikeButton
Shared: LoadingSpinner, EmptyState, ErrorBoundary, Toast
```

---

## 8. Visualization Engine Design

### 8.1 Architecture

```
AlgorithmRegistry
  └── register(slug, generatorFn)
  └── get(slug) → generatorFn

BaseGenerator
  └── emit(event)        // push to steps[]
  └── getMetrics()       // return analytics object

SortingGenerator extends BaseGenerator
GraphGenerator extends BaseGenerator
TreeGenerator extends BaseGenerator
LinkedListGenerator extends BaseGenerator
```

### 8.2 Generator Contract

Every generator receives `(input, options)` and returns:

```typescript
interface VizResult {
  steps: AnimationEvent[];
  statistics: AlgorithmStatistics;
  output?: unknown;           // sorted array, path, tree state, etc.
}
```

### 8.3 Frontend Renderer

- **Redux slice:** `viz` — current steps, index, playing, speed
- **Hooks:** `useVizPlayback`, `useVizMetrics`
- **Framer Motion:** bar height transitions, node position, edge color
- **Controls:** play/pause, step forward/back, speed, scrubber

### 8.4 Supported Algorithms — MVP vs Full

| Phase | Algorithms |
|-------|------------|
| MVP (P0) | 6 sorting algorithms |
| Phase 2 | BFS, DFS, BST |
| Phase 3 | Dijkstra, AVL, linked lists |
| Phase 4 | A*, Prim, Kruskal, heap, circular list |

---

## 9. Engineering Requirements

| Category | Requirement |
|----------|-------------|
| API | RESTful, consistent naming, versioning ready (`/api/v1`) |
| Structure | Modular controllers / services / models |
| Validation | Middleware on all mutating routes |
| Errors | Centralized handler, no stack traces in prod |
| Logging | Winston — request ID, level, JSON in prod |
| Docs | Swagger UI at `/api/docs` |
| Testing | Jest unit tests (generators, utils), Supertest integration (auth, viz) |
| Docker | `docker-compose.yml` — api, mongo, redis |
| CI/CD | GitHub Actions — lint, test, build on PR |
| Cache | Redis — algorithm catalog (TTL 1h), trending posts (TTL 5m) |
| Frontend | Lazy routes, code splitting, optimistic UI for likes/bookmarks |
| UX | Responsive (mobile-first), loading/empty/error states |
| Security | Helmet, cors whitelist, rate limit (100 req/15min general, 5/min auth) |

---

## 10. Development Roadmap

### Phase 0 — Foundation (Week 1–2)

- [ ] Monorepo scaffold (`client/`, `server/`, Docker)
- [ ] Express app shell: middleware, error handler, Winston, Swagger stub
- [ ] MongoDB connection + User model
- [ ] Auth: register, login, JWT + refresh, logout
- [ ] React app: routing, Tailwind, Redux auth slice
- [ ] Protected routes + axios interceptors (token refresh)

**Exit criteria:** User can register, login, see empty dashboard.

---

### Phase 1 — Core Visualization MVP (Week 3–5)

- [ ] Visualization engine: base generator + 6 sorting algorithms
- [ ] Algorithm catalog seed + GET endpoints
- [ ] POST `/visualizations` — generate, persist, return steps
- [ ] Array bar renderer + playback controls
- [ ] Algorithm detail page with learning hub content (static seed)
- [ ] Basic analytics (comparisons, swaps, time)

**Exit criteria:** Guest/user can run and animate all 6 sorts with learning content.

---

### Phase 2 — Dashboard & History (Week 6–7)

- [ ] Progress model + auto-update on viz completion
- [ ] Dashboard widgets (progress bars, recent, suggestions)
- [ ] History page with filter + replay
- [ ] Comparison endpoint + dual-panel UI
- [ ] Redis cache for algorithm list

**Exit criteria:** Logged-in user sees progress, history, and can compare two sorts.

---

### Phase 3 — Graph & Tree (Week 8–10)

- [ ] Graph editor component (React Flow or custom canvas)
- [ ] BFS, DFS, Dijkstra generators
- [ ] BST insert/search/delete + tree renderer
- [ ] AVL with rotation events
- [ ] Category progress updates

**Exit criteria:** Graph and tree modules functional with analytics.

---

### Phase 4 — Community & Playground (Week 11–12)

- [ ] SharedPost model + community feed
- [ ] Like, comment, save, report
- [ ] Sandboxed playground (isolated-vm)
- [ ] Trending algorithm (Redis sorted set)

**Exit criteria:** Users can publish, interact, and run sandbox code safely.

---

### Phase 5 — Admin, Polish & Deploy (Week 13–14)

- [ ] Admin RBAC + moderation UI
- [ ] Forgot/reset password flow
- [ ] Email verification (optional)
- [ ] Jest coverage ≥ 70% on server generators + auth
- [ ] GitHub Actions CI
- [ ] Deploy: Vercel + Render + Atlas
- [ ] README demo GIF, Swagger live, seed script

**Exit criteria:** Production deployment with demo account and documentation.

---

### Milestone Summary

| Milestone | Duration | Deliverable |
|-----------|----------|-------------|
| M0 Auth | 2 weeks | Secure login system |
| M1 Sort Viz | 3 weeks | 6 animated sorts + learning hub |
| M2 Personalization | 2 weeks | Dashboard, history, compare |
| M3 Graph/Tree | 3 weeks | Interactive graph + BST/AVL |
| M4 Social/Sandbox | 2 weeks | Community + playground |
| M5 Ship | 2 weeks | Tests, CI/CD, deploy |

**Total estimated timeline:** 14 weeks (part-time adjustable to 8–10 weeks full-time).

---

## 11. Resume Bullet Points

Use these as starting points — quantify with your actual metrics after building:

1. **Architected and deployed AlgoVision**, a full-stack DSA learning platform (React, Node.js, MongoDB) serving 20+ interactive algorithm visualizations with JWT authentication, refresh-token sessions, and role-based admin access.

2. **Designed a reusable visualization engine** that emits structured animation timelines and execution analytics (comparisons, swaps, graph visits, tree rotations), enabling step replay, side-by-side comparison, and performance trend tracking.

3. **Implemented persistent learning features** including progress dashboards, visualization history, bookmarking, and rule-based topic recommendations, backed by MongoDB schemas optimized with compound indexes.

4. **Built community and sandbox modules** with post sharing, likes/comments, Redis-cached trending feeds, and isolated-vm code execution with timeout guards for safe custom algorithm submission.

5. **Established production engineering practices**: Dockerized services, GitHub Actions CI/CD, Swagger API docs, Winston structured logging, rate limiting, and 70%+ Jest test coverage on core algorithm generators.

6. **Delivered responsive, animation-rich UX** using Redux Toolkit for state management, Framer Motion for timeline playback, and route-based code splitting — deployed on Vercel and Render with MongoDB Atlas.

---

## 12. Stretch Goals

| Goal | Impact |
|------|--------|
| **Dark/light theme toggle** | UX polish |
| **OAuth (Google/GitHub)** | Faster onboarding |
| **WebSocket live collaboration** | Watch viz together |
| **AI explanation assistant** | LLM-generated hints per step |
| **LeetCode-style challenges** | Gamification |
| **Export viz as GIF/MP4** | Shareability |
| **PWA offline mode** | Mobile credibility |
| **i18n (EN + ES)** | Broader audience |
| **Input generator presets** | Nearly sorted, reversed, random |
| **Complexity auto-estimation** | Run at n=100,500,1000 → plot curve |
| **OpenAPI client codegen** | Type-safe frontend API |
| **E2E tests (Playwright)** | CI confidence |

---

## Appendix A — Algorithm Slug Registry

| Slug | Name | Category |
|------|------|----------|
| `bubble-sort` | Bubble Sort | sorting |
| `selection-sort` | Selection Sort | sorting |
| `insertion-sort` | Insertion Sort | sorting |
| `merge-sort` | Merge Sort | sorting |
| `quick-sort` | Quick Sort | sorting |
| `heap-sort` | Heap Sort | sorting |
| `bfs` | Breadth-First Search | graph |
| `dfs` | Depth-First Search | graph |
| `dijkstra` | Dijkstra's Algorithm | graph |
| `a-star` | A* Search | graph |
| `prims-mst` | Prim's MST | graph |
| `kruskals-mst` | Kruskal's MST | graph |
| `bst` | Binary Search Tree | tree |
| `avl-tree` | AVL Tree | tree |
| `heap` | Binary Heap | tree |
| `singly-linked-list` | Singly Linked List | linked-list |
| `doubly-linked-list` | Doubly Linked List | linked-list |
| `circular-linked-list` | Circular Linked List | linked-list |

---

## Appendix B — Environment Variables

**Server (`.env`):**

```
NODE_ENV=development
PORT=5000
MONGODB_URI=
JWT_ACCESS_SECRET=
JWT_REFRESH_SECRET=
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY=7d
REDIS_URL=
CLIENT_URL=http://localhost:5173
EMAIL_SERVICE_API_KEY=      # optional
```

**Client (`.env`):**

```
VITE_API_URL=http://localhost:5000/api
```

---

*End of specification.*
