# Todos — Full-stack Exercise

A small monorepo with two apps managed via **NPM Workspaces**:

```
test-fullstack/
├── packages/
│   ├── backend/    # Express + TypeScript API (mocked in-memory data)
│   └── frontend/   # React + Vite + TypeScript UI
├── CANDIDATE.md    # 👉 Start here. Your tasks.
└── package.json    # Workspaces root
```

The app is a simple todo list. The backend serves a mocked list of todos and the
frontend fetches and renders them. Your job is described in **`CANDIDATE.md`**.

## Requirements

- Node.js 18+ (20+ recommended)
- npm 9+ (workspaces support)

## Setup

From the repository root:

```bash
npm install
```

This installs dependencies for both workspaces in one go.

## Running

Run both apps together (recommended):

```bash
npm run dev
```

Or run them individually in separate terminals:

```bash
npm run dev:backend    # http://localhost:3001
npm run dev:frontend   # http://localhost:5173
```

- Backend: `http://localhost:3001`
- Frontend: `http://localhost:5173`

The frontend talks to the backend at `http://localhost:3001`. CORS is already
enabled on the backend.

## API (current)

| Method | Path     | Status            |
| ------ | -------- | ----------------- |
| GET    | `/todos` | ✅ Implemented     |
| POST   | `/todos` | ⬜ For you to build |
| PATCH  | `/todos/:id` | ⬜ For you to build |

## Build

```bash
npm run build
```
