/**
 * DATA ACCESS LAYER — the only file family that knows *where* data lives.
 * Routes talk to this interface, never to SQL directly. That lets us swap
 * Postgres for an in-memory store in tests (and later, for anything else).
 */
import type { Project, ProjectUpdate, Tab } from "@portfolio/shared";

export interface ProjectRepository {
  list(tab?: Tab): Promise<Project[]>;
  get(slug: string): Promise<Project | null>;
  create(project: Project): Promise<Project>;
  update(slug: string, changes: ProjectUpdate): Promise<Project | null>;
  remove(slug: string): Promise<boolean>;
}

const byOrder = (a: Project, b: Project) =>
  a.tab === b.tab ? a.position - b.position : a.tab.localeCompare(b.tab);

/** In-memory store: used for tests and for running locally without a database. */
export class MemoryRepository implements ProjectRepository {
  private rows = new Map<string, Project>();

  constructor(seed: Project[] = []) {
    seed.forEach((p) => this.rows.set(p.slug, structuredClone(p)));
  }
  async list(tab?: Tab) {
    return [...this.rows.values()].filter((p) => !tab || p.tab === tab).sort(byOrder);
  }
  async get(slug: string) {
    return this.rows.get(slug) ?? null;
  }
  async create(project: Project) {
    if (this.rows.has(project.slug)) throw new ConflictError(project.slug);
    this.rows.set(project.slug, structuredClone(project));
    return project;
  }
  async update(slug: string, changes: ProjectUpdate) {
    const current = this.rows.get(slug);
    if (!current) return null;
    const next = { ...current, ...changes };
    this.rows.set(slug, next);
    return next;
  }
  async remove(slug: string) {
    return this.rows.delete(slug);
  }
}

export class ConflictError extends Error {
  constructor(slug: string) {
    super(`Project "${slug}" already exists`);
  }
}
