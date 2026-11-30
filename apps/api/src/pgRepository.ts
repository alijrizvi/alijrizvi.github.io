/** Postgres implementation of the same interface (snake_case columns <-> camelCase fields). */
import postgres from "postgres";
import type { Project, ProjectUpdate, Tab } from "@portfolio/shared";
import { ConflictError, type ProjectRepository } from "./repository.js";

type Row = Record<string, unknown>;

const toProject = (r: Row): Project => ({
  slug: r.slug as string,
  tab: r.tab as Tab,
  position: r.position as number,
  title: r.title as string,
  url: r.url as string,
  ...(r.repo_url ? { repoUrl: r.repo_url as string } : {}),
  domain: r.domain as string,
  badge: r.badge as string,
  badgeStyle: r.badge_style as string,
  description: r.description as string,
  skills: r.skills as string[],
  highlightIcon: r.highlight_icon as string,
  highlightText: r.highlight_text as string,
  highlightStyle: r.highlight_style as string,
});

const COLUMN: Record<keyof Project, string> = {
  slug: "slug", tab: "tab", position: "position", title: "title", url: "url", repoUrl: "repo_url",
  domain: "domain", badge: "badge", badgeStyle: "badge_style", description: "description",
  skills: "skills", highlightIcon: "highlight_icon", highlightText: "highlight_text",
  highlightStyle: "highlight_style",
};

const toRow = (p: Partial<Project>) =>
  Object.fromEntries(
    Object.entries(p).map(([k, v]) => [COLUMN[k as keyof Project], v]),
  ) as Record<string, postgres.ParameterOrJSON<never>>;

export class PostgresRepository implements ProjectRepository {
  constructor(private sql: postgres.Sql) {}

  async list(tab?: Tab) {
    const rows = tab
      ? await this.sql`SELECT * FROM projects WHERE tab = ${tab} ORDER BY position`
      : await this.sql`SELECT * FROM projects ORDER BY tab, position`;
    return rows.map(toProject);
  }
  async get(slug: string) {
    const [row] = await this.sql`SELECT * FROM projects WHERE slug = ${slug}`;
    return row ? toProject(row) : null;
  }
  async create(project: Project) {
    try {
      const [row] = await this.sql`INSERT INTO projects ${this.sql(toRow(project))} RETURNING *`;
      return toProject(row);
    } catch (e) {
      if ((e as { code?: string }).code === "23505") throw new ConflictError(project.slug);
      throw e;
    }
  }
  async update(slug: string, changes: ProjectUpdate) {
    if (Object.keys(changes).length === 0) return this.get(slug);
    const [row] = await this.sql`
      UPDATE projects SET ${this.sql(toRow(changes))}, updated_at = now()
      WHERE slug = ${slug} RETURNING *`;
    return row ? toProject(row) : null;
  }
  async remove(slug: string) {
    const result = await this.sql`DELETE FROM projects WHERE slug = ${slug}`;
    return result.count > 0;
  }
}
