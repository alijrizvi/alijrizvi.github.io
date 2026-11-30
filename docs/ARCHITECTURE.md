# Architecture — alijrizvi.github.io

```
 Browser (alijrizvi.github.io)          REST over HTTPS, JSON           API (Render)            Database (Supabase/Neon)
 ┌──────────────────────────┐   GET /api/projects?tab=ai   ┌──────────────────────┐   SQL   ┌─────────────────────┐
 │ apps/web  (Vite + TS)    │ ───────────────────────────▶ │ apps/api (Hono + TS) │ ──────▶ │ Postgres: projects  │
 │  main.ts  → controller   │ ◀─────────────────────────── │  app.ts  → routes    │ ◀────── │  db/schema.sql      │
 │  api.ts   → fetch()      │   { "data": [ ...projects ]} │  repository.ts → DAL │         └─────────────────────┘
 │  render.ts→ HTML         │                              └──────────────────────┘
 └──────────────────────────┘
             ▲  both import the same contract: packages/shared (zod schemas + TS types)
```

## Folder map
| Folder | Layer | What it does |
|---|---|---|
| `packages/shared` | Contract | `ProjectSchema` — the single definition of a project, used by both sides |
| `apps/api/src/app.ts` | Communications (server side) | REST routes, validation, auth, CORS, error handling |
| `apps/api/src/repository.ts`, `pgRepository.ts` | Data access | Talks to Postgres (or memory in tests) |
| `apps/api/src/server.ts` | Entry point | Reads env vars, starts HTTP server |
| `apps/web/src/api.ts` | Communications (client side) | `fetch()` + timeout + fallback to bundled snapshot |
| `apps/web/src/render.ts` | Presentation | Project → escaped HTML card |
| `apps/web/src/main.ts` | Controller | Tab clicks → fetch → render |
| `db/` | Database | Schema + seed data (`projects.seed.json`) |
| `.github/workflows` | DevOps | CI (typecheck/test/build) and Pages deploy |

## The communications layer, step by step
1. You click **Data Engineering** → `main.ts` calls `fetchProjects("de")`.
2. `api.ts` sends `GET https://<api>/api/projects?tab=de` (gives up after 4 s).
3. The API checks the origin (CORS), validates `tab` with zod, asks the repository.
4. The repository runs `SELECT … WHERE tab = 'de' ORDER BY position`.
5. API replies `200 { "data": [...] }`. Errors are always `{ "error": "..." }` with a proper status (400/401/404/409/500).
6. The browser re-validates the JSON with the **same** `ProjectSchema`, then renders.
7. If the API is asleep or down, the site uses the snapshot bundled at build time — it never goes blank.

Writes (`POST`/`PATCH`/`DELETE`) need `Authorization: Bearer <ADMIN_TOKEN>`; only you (and Claude, at your direction) hold it.

## Run it locally
```bash
npm install
ADMIN_TOKEN=dev npm run dev:api          # API on :8787 with in-memory data (no DB needed)
VITE_API_URL=http://localhost:8787 npm run dev:web
npm test                                  # API tests
```

## Adding a new project (once the API is live)
```bash
curl -X POST "$API/api/projects" -H "Authorization: Bearer $ADMIN_TOKEN" \
  -H "Content-Type: application/json" -d @new-project.json
```
Also add it to `db/projects.seed.json` so the fallback snapshot stays current.
