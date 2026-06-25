# AlgoVision

**Interactive DSA learning platform** — visualize, practice, compare, and share data structures and algorithms through step-by-step animations, analytics, and a personalized learning dashboard.

> A production-grade, full-stack SaaS-style educational product built to demonstrate end-to-end software engineering for SDE internship and entry-level portfolios.

---

## Problem Statement

Data structures and algorithms are difficult to internalize through static explanations alone. Learners need an environment that combines **visual intuition**, **conceptual depth**, **performance insight**, and **progress tracking** — without sacrificing the polish and reliability expected of real software products.

AlgoVision solves this by turning algorithm execution into structured, replayable animation timelines backed by persistent user data, analytics, and community sharing.

---

## Highlights

| Area | What it demonstrates |
|------|----------------------|
| **Full-stack ownership** | React + Express + MongoDB end-to-end |
| **Auth & security** | JWT, refresh tokens, HTTP-only cookies, bcrypt, RBAC |
| **Product thinking** | Dashboard, history, comparison, community, admin |
| **Engineering rigor** | Validation, rate limiting, logging, tests, Docker, CI/CD |
| **Visual systems** | Reusable animation engine for sort, graph, tree, and list domains |

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React, TypeScript, Tailwind CSS, Redux Toolkit, Framer Motion, React Router |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose (Atlas) |
| Cache | Redis |
| Auth | JWT access + refresh tokens, bcrypt |
| Tooling | Winston, Swagger, Jest, Docker, GitHub Actions |
| Deployment | Vercel (client), Render (server), MongoDB Atlas |

---

## Repository Structure

```
algovision/
├── client/                 # React SPA
│   └── src/
│       ├── components/     # Reusable UI + viz primitives
│       ├── pages/          # Route-level views
│       ├── hooks/          # Custom React hooks
│       ├── redux/          # Global state (auth, viz, progress)
│       ├── services/       # API clients
│       ├── utils/          # Helpers, formatters
│       └── algorithms/     # Client-side step generators (mirror server)
├── server/                 # Express API
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── models/
│   ├── services/           # Viz engine, analytics, sandbox
│   ├── utils/
│   └── config/
├── docs/                   # Architecture, API, roadmap
└── README.md
```

---

## Quick Start

```bash
# 1. Start MongoDB (Docker)
docker compose up mongo redis -d

# 2. Server
cd server
cp .env.example .env   # already created if you cloned with defaults
npm install
npm run seed           # seed algorithm catalog
npm run dev            # http://localhost:5000

# 3. Client (new terminal)
cd client
npm install
npm run dev            # http://localhost:5173
```

Or install everything from the root:

```bash
npm run install:all
npm run seed
# Run server + client in separate terminals
npm run dev:server
npm run dev:client
```

**API docs:** http://localhost:5000/api/docs  
**Health check:** http://localhost:5000/api/health

---

## Documentation

| Document | Description |
|----------|-------------|
| [Project Specification](./docs/PROJECT_SPEC.md) | Features, schemas, API, UI map, roadmap |
| [Architecture](./docs/ARCHITECTURE.md) | System design, data flow, security model |

---

## Core Features

1. **Authentication** — Register, login, refresh tokens, password reset, profile
2. **Visualization Engine** — Sorting, graphs, trees, linked lists with step timelines
3. **Learning Hub** — Explanations, pseudocode, complexity, interview notes per algorithm
4. **Dashboard** — Progress, bookmarks, streaks, suggested next topics
5. **History** — Save, replay, filter, and trend visualization runs
6. **Comparison** — Side-by-side algorithm runs on identical input
7. **Analytics** — Comparisons, swaps, visits, rotations, runtime metrics
8. **Community** — Publish, like, comment, browse trending visualizations
9. **Playground** — Sandboxed custom algorithm execution
10. **Admin** — Moderation, reports, platform analytics

---

## Resume Positioning

Use AlgoVision to show you can **ship a real product**, not just a demo:

- Designed and implemented a full-stack DSA learning platform with JWT auth, MongoDB persistence, and Redis caching
- Built a reusable visualization engine emitting structured animation steps across 20+ algorithms
- Delivered analytics, comparison mode, and community features with role-based access control
- Containerized services and configured CI/CD for automated testing and deployment

See [full resume bullets](./docs/PROJECT_SPEC.md#resume-bullet-points) in the project spec.

---

## License

MIT
