/** Entry point: reads config from env, picks a repository, starts the HTTP server. */
import { serve } from "@hono/node-server";
import postgres from "postgres";
import type { Project } from "@portfolio/shared";
import seed from "../../../db/projects.seed.json" with { type: "json" };
import { createApp } from "./app.js";
import { MemoryRepository, type ProjectRepository } from "./repository.js";
import { PostgresRepository } from "./pgRepository.js";

const { DATABASE_URL, ADMIN_TOKEN, ALLOWED_ORIGIN = "*", PORT = "8787" } = process.env;

if (!ADMIN_TOKEN) throw new Error("ADMIN_TOKEN is required (see .env.example)");

const repo: ProjectRepository = DATABASE_URL
  ? new PostgresRepository(postgres(DATABASE_URL, { ssl: "require" }))
  : new MemoryRepository(seed as Project[]);

const app = createApp(repo, { adminToken: ADMIN_TOKEN, allowedOrigin: ALLOWED_ORIGIN });

serve({ fetch: app.fetch, port: Number(PORT) }, ({ port }) =>
  console.log(`API on :${port} using ${DATABASE_URL ? "Postgres" : "in-memory seed data"}`),
);
