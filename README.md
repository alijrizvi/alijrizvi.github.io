# alijrizvi.github.io

Portfolio of **Ali Rizvi** — AI Data Scientist & ML Systems Architect. Live at **https://alijrizvi.github.io**.

A full-stack TypeScript app: Vite frontend on GitHub Pages, Hono REST API, Postgres, and CI/CD with GitHub Actions.
For the request-by-request walkthrough, see [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Layer map — where each part of the stack lives

| Layer | Folder / file | Tech | Responsibility |
|---|---|---|---|
| 🎨 **Frontend** | `apps/web/` | Vite, TypeScript, Tailwind | What visitors see |
| ↳ page shell | `apps/web/index.html` | HTML | Layout, profile, tab buttons |
| ↳ controller | `apps/web/src/main.ts` | TS | Tab clicks → load → render |
| ↳ presentation | `apps/web/src/render.ts` | TS | Project → safe (escaped) HTML card |
| ↳ static assets | `apps/web/public/` | — | Headshot, icons, favicon |
| 🔌 **Communication layer** | | REST over HTTPS, JSON | How frontend and backend talk |
| ↳ client side | `apps/web/src/api.ts` | `fetch()` | Calls the API (4 s timeout), falls back to bundled snapshot |
| ↳ server side | `apps/api/src/app.ts` | Hono | Routes, validation, auth, CORS, error responses |
| ↳ shared contract | `packages/shared/src/index.ts` | zod | One `Project` schema both sides validate against |
| ⚙️ **Backend** | `apps/api/` | Node, Hono, TypeScript | Business logic + data access |
| ↳ entry point | `apps/api/src/server.ts` | Node | Reads env vars, starts the server |
| ↳ data access | `apps/api/src/repository.ts`, `pgRepository.ts` | `postgres` driver | The only code that touches storage |
| ↳ tests | `apps/api/test/` | Vitest | API behaviour tests |
| 🗄️ **Database** | `db/` | PostgreSQL (Supabase/Neon) | Stores the projects |
| ↳ schema | `db/schema.sql` | SQL | `projects` table definition |
| ↳ seed data | `db/projects.seed.json` | JSON | Source-of-truth project list (also the frontend fallback) |
| ↳ loader | `apps/api/src/seed.ts` | TS | Creates table + upserts seed data |
| 🚀 **DevOps** | `.github/workflows/`, `render.yaml` | GitHub Actions, Render | Quality gate + deployment |
| ↳ CI | `.github/workflows/ci.yml` | Actions | Typecheck, test, build on every push/PR |
| ↳ CD (frontend) | `.github/workflows/deploy-pages.yml` | Actions → Pages | Builds and publishes the site on push to `main` |
| ↳ CD (backend) | `render.yaml` | Render blueprint | Hosts the API, health check at `/api/health` |
| ↳ config | `.env.example` | — | Required environment variables (real `.env` is git-ignored) |

## API endpoints
| Method | Path | Access |
|---|---|---|
| GET | `/api/health` | public |
| GET | `/api/projects?tab=ai\|stats\|de` | public |
| GET | `/api/projects/:slug` | public |
| POST | `/api/projects` | admin (Bearer token) |
| PATCH | `/api/projects/:slug` | admin |
| DELETE | `/api/projects/:slug` | admin |

## Run locally
```bash
npm install
npm test                                     # backend tests
ADMIN_TOKEN=dev npm run dev:api              # API on :8787 (in-memory data, no DB needed)
VITE_API_URL=http://localhost:8787 npm run dev:web
```
