# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

React SPA client portal for pet owners using VetScheduler. Allows clients to book appointments and view their appointment history. Communicates with the Go REST API (`vet-scheduler` repo) via `/api/v1`.

## Commands

```bash
# Install dependencies
npm install

# Start dev server (proxies /api → localhost:8080)
npm run dev

# Type-check
npx tsc --noEmit

# Lint
npm run lint

# Production build (outputs to dist/)
npm run build

# Preview production build locally
npm run preview
```

There is no test runner configured. Tests do not exist yet.

## Environment

Copy `.env.example` to `.env.local`. Required variables:

| Variable | Example |
|---|---|
| `VITE_API_BASE_URL` | `http://localhost:8080/api/v1` |

In production on the Pi, Nginx serves `dist/` as static files and reverse-proxies `/api` to the Go backend, so `VITE_API_BASE_URL` can be left unset (defaults to `/api/v1`).

## Architecture

```
src/
  api/              Typed fetch functions (vets, appointments)
  hooks/            TanStack Query hooks wrapping the API functions
  types/            TypeScript types mirroring Go domain structs
  lib/
    utils.ts        cn() Tailwind class merge helper
    constants.ts    API base URL, status labels and badge colours
  components/
    layout/         ClientLayout (header nav)
  pages/
    BookingPage.tsx       Book a new appointment
    MyAppointmentsPage.tsx View appointment history
    NotFoundPage.tsx
  App.tsx           BrowserRouter + route tree (/ redirects to /book)
  main.tsx          QueryClientProvider entry point (staleTime: 30s, retry: 1)
```

**Request flow:** `React component → TanStack Query hook → api/* function → fetch → Go /api/v1`

## Key design decisions

- **No SSR** — pure SPA, static files served by Nginx on a Raspberry Pi. Never introduce a Node.js server.
- **No Next.js** — Vite + React for simplicity and low resource usage.
- **TanStack Query** — all server state lives here; do not use `useState` + `useEffect` for data fetching.
- **shadcn/ui** — components are copied into `src/components/ui/`, not imported from a package. Add new ones with `npx shadcn@latest add <component>`.
- **ApiError** is a plain object interface (not a class) due to `erasableSyntaxOnly` TypeScript config. Use `makeApiError()` to create and `isApiError()` to narrow.
- **Zod + React Hook Form** — use for all forms. Zod schemas should mirror the Go request validation rules.
- Vite dev proxy: `/api` → `http://localhost:8080`. Production uses Nginx reverse proxy, same path.

## API

Backend repo: `vet-scheduler` (Go, chi router, PostgreSQL).
Base path: `/api/v1`. All types in `src/types/index.ts`.

Notable endpoints used by this app:
- `GET /api/v1/vets` — list active vets for booking form
- `GET /api/v1/appointments?client_id=&status=&date=` — filterable appointments for a client
- `POST /api/v1/appointments` — create a new appointment
- `GET /health` / `GET /health/db` — liveness probes

Conflict response: `409` when a vet has an overlapping appointment. Check `isApiError(err) && err.isConflict`.
