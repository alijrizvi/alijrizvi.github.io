import { describe, it, expect, beforeEach } from "vitest";
import type { Project } from "@portfolio/shared";
import seed from "../../../db/projects.seed.json" with { type: "json" };
import { createApp } from "../src/app.js";
import { MemoryRepository } from "../src/repository.js";

const TOKEN = "test-token";
const auth = { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" };
let app: ReturnType<typeof createApp>;

beforeEach(() => {
  app = createApp(new MemoryRepository(seed as Project[]), { adminToken: TOKEN, allowedOrigin: "*" });
});

const newProject: Project = {
  ...(seed[0] as Project),
  slug: "fight-predictor",
  title: "Fight Predictor Platform",
  position: 7,
};

describe("seed data", () => {
  it("every seeded project passes the shared schema", async () => {
    const { ProjectSchema } = await import("@portfolio/shared");
    for (const p of seed) expect(() => ProjectSchema.parse(p)).not.toThrow();
  });
});

describe("public reads", () => {
  it("health check", async () => {
    const res = await app.request("/api/health");
    expect(res.status).toBe(200);
  });

  it("lists a tab in slot order", async () => {
    const res = await app.request("/api/projects?tab=ai");
    const { data } = (await res.json()) as { data: Project[] };
    expect(data.map((p) => p.slug)).toEqual([
      "ufc", "football", "batcomputer", "churn", "retailCopilot", "aiBlueprint",
    ]);
  });

  it("rejects unknown tabs", async () => {
    expect((await app.request("/api/projects?tab=nope")).status).toBe(400);
  });

  it("404s on a missing project", async () => {
    expect((await app.request("/api/projects/missing")).status).toBe(404);
  });
});

describe("admin writes", () => {
  it("blocks writes without the token", async () => {
    const res = await app.request("/api/projects", { method: "POST", body: JSON.stringify(newProject) });
    expect(res.status).toBe(401);
  });

  it("creates, updates and deletes a project", async () => {
    const created = await app.request("/api/projects", {
      method: "POST", headers: auth, body: JSON.stringify(newProject),
    });
    expect(created.status).toBe(201);

    const dup = await app.request("/api/projects", {
      method: "POST", headers: auth, body: JSON.stringify(newProject),
    });
    expect(dup.status).toBe(409);

    const patched = await app.request("/api/projects/fight-predictor", {
      method: "PATCH", headers: auth, body: JSON.stringify({ position: 1 }),
    });
    expect(((await patched.json()) as { data: Project }).data.position).toBe(1);

    const del = await app.request("/api/projects/fight-predictor", { method: "DELETE", headers: auth });
    expect(del.status).toBe(204);
  });

  it("validates the body", async () => {
    const res = await app.request("/api/projects", {
      method: "POST", headers: auth, body: JSON.stringify({ slug: "bad" }),
    });
    expect(res.status).toBe(400);
  });
});
