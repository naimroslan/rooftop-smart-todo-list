## Smart To‑Do List (Dependency‑Aware)

A small React Router + TypeScript app that implements a **dependency‑aware to‑do list**.  
Tasks can depend on other tasks, and the UI enforces rules about which states are allowed based on those dependencies.

### Features

- **Dependency‑aware states**: Tasks can be marked **TODO**, **IN PROGRESS**, **BLOCKED**, or **DONE**.
- **Actionable vs blocked logic**:
  - A task is **actionable** only when all of its dependencies are **DONE**.
  - Blocked tasks cannot be moved by the user until their blockers are completed.
- **State transitions guarded in the UI**:
  - Status dropdown only offers **TODO / IN PROGRESS / DONE**.
  - When a task is effectively blocked, its status badge becomes read‑only.
- **Cycle detection for dependencies**:
  - When adding a new dependency, the app checks if it would create a cycle (A → B → … → A) and shows an error instead of allowing it.
- **Task management**:
  - Create new tasks.
  - Inline title editing.
  - Delete tasks.
  - View and add dependencies from each task row.
- **Filtering by state**:
  - Compact filter using a funnel icon.
  - Options: **ALL**, **TODO**, **IN PROGRESS**, **BLOCKED**, **DONE**.
- **Feedback & error handling**:
  - API errors (including add‑dependency failures) are surfaced in a top‑level toast.
- **Modern UI stack**:
  - React Router 7, React 19, TypeScript.
  - TailwindCSS‑based styling and simple, clean components.

### Architecture overview

- **Frontend only** in this repo, built with React Router.
- Expects a **JSON API backend** running at:
  - `http://localhost:8000` (see `app/utils/constants.ts`).
- The frontend talks to endpoints via `app/services/api.ts` and normalizes responses in `app/utils/apiMapper.ts`.

You will need to run a compatible backend on port `8000` for the app to load and mutate tasks.

## Getting started

### Prerequisites

- **Node.js**: v18+ recommended.
- A **backend API** listening on `http://localhost:8000` with the expected task endpoints.

### Install dependencies

From the project root:

```bash
# with npm
npm install

# or with Yarn
yarn

# or with pnpm
pnpm install
```

### Run the development server

Make sure your backend API is running on `http://localhost:8000`, then:

```bash
# with npm
npm run dev

# or with Yarn
yarn dev

# or with pnpm
pnpm dev
```

By default, the app will be available at `http://localhost:5173`.

## Production build and serve

### Build

```bash
# with npm
npm run build

# or with Yarn
yarn build

# or with pnpm
pnpm build
```

This produces the optimized client and server bundles in `build/`.

### Start (serve the built app)

After building:

```bash
# with npm
npm run start

# or with Yarn
yarn start

# or with pnpm
pnpm start
```

The app will start using the server bundle (`react-router-serve ./build/server/index.js`).

## Type checking

Run a full TypeScript and route‑types check:

```bash
# with npm
npm run typecheck

# or with Yarn
yarn typecheck

# or with pnpm
pnpm typecheck
```

This will generate React Router types and run `tsc` in strict mode.
