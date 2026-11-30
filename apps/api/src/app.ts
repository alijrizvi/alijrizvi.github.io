/**
 * COMMUNICATIONS LAYER — the REST API.
 * Every route: parse & validate input (zod) -> call the repository -> return JSON.
 *
 *   GET    /api/health              liveness check (used by the host + CI)
 *   GET    /api/projects?tab=ai     list projects, optionally one tab, in slot order
 *   GET    /api/projects/:slug      one project
 *   POST   /api/projects            create   (admin only)
 *   PATCH  /api/projects/:slug      update   (admin only)
 *   DELETE /api/projects/:slug      delete   (admin only)
 */
import { Hono } from "hono";
import { cors } from "hono/cors";
import { bearerAuth } from "hono/bearer-auth";
import { HTTPException } from "hono/http-exception";
import { ProjectSchema, ProjectUpdateSchema, TabSchema } from "@portfolio/shared";
import { ConflictError, type ProjectRepository } from "./repository.js";

export interface AppOptions {
  adminToken: string;
  allowedOrigin: string;
}

export function createApp(repo: ProjectRepository, opts: AppOptions) {
  const app = new Hono();
  const adminOnly = bearerAuth({ token: opts.adminToken });

  app.use("/api/*", cors({ origin: opts.allowedOrigin }));

  app.get("/api/health", (c) => c.json({ data: { status: "ok" } }));

  app.get("/api/projects", async (c) => {
    const tabParam = c.req.query("tab");
    if (tabParam === undefined) return c.json({ data: await repo.list() });
    const tab = TabSchema.safeParse(tabParam);
    if (!tab.success) return c.json({ error: `Unknown tab "${tabParam}"` }, 400);
    return c.json({ data: await repo.list(tab.data) });
  });

  app.get("/api/projects/:slug", async (c) => {
    const project = await repo.get(c.req.param("slug"));
    return project ? c.json({ data: project }) : c.json({ error: "Not found" }, 404);
  });

  app.post("/api/projects", adminOnly, async (c) => {
    const parsed = ProjectSchema.safeParse(await c.req.json().catch(() => null));
    if (!parsed.success) {
      return c.json({ error: "Invalid project", details: parsed.error.flatten() }, 400);
    }
    try {
      return c.json({ data: await repo.create(parsed.data) }, 201);
    } catch (e) {
      if (e instanceof ConflictError) return c.json({ error: e.message }, 409);
      throw e;
    }
  });

  app.patch("/api/projects/:slug", adminOnly, async (c) => {
    const parsed = ProjectUpdateSchema.safeParse(await c.req.json().catch(() => null));
    if (!parsed.success) {
      return c.json({ error: "Invalid changes", details: parsed.error.flatten() }, 400);
    }
    const updated = await repo.update(c.req.param("slug"), parsed.data);
    return updated ? c.json({ data: updated }) : c.json({ error: "Not found" }, 404);
  });

  app.delete("/api/projects/:slug", adminOnly, async (c) => {
    const removed = await repo.remove(c.req.param("slug"));
    return removed ? c.body(null, 204) : c.json({ error: "Not found" }, 404);
  });

  app.onError((err, c) => {
    // Expected HTTP errors (e.g. 401 from bearerAuth) keep their status code.
    if (err instanceof HTTPException) return err.getResponse();
    console.error(err);
    return c.json({ error: "Internal server error" }, 500);
  });

  return app;
}
