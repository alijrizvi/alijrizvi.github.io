/** One-time loader: creates the table and upserts every project from db/projects.seed.json. */
import { readFile } from "node:fs/promises";
import postgres from "postgres";
import { ProjectSchema } from "@portfolio/shared";
import seed from "../../../db/projects.seed.json" with { type: "json" };

const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL is required");
const sql = postgres(url, { ssl: "require" });

await sql.unsafe(await readFile(new URL("../../../db/schema.sql", import.meta.url), "utf8"));
for (const raw of seed) {
  const p = ProjectSchema.parse(raw);
  await sql`
    INSERT INTO projects (slug, tab, position, title, url, repo_url, domain, badge, badge_style,
      description, skills, highlight_icon, highlight_text, highlight_style)
    VALUES (${p.slug}, ${p.tab}, ${p.position}, ${p.title}, ${p.url}, ${p.repoUrl ?? null}, ${p.domain}, ${p.badge},
      ${p.badgeStyle}, ${p.description}, ${p.skills}, ${p.highlightIcon}, ${p.highlightText},
      ${p.highlightStyle})
    ON CONFLICT (slug) DO UPDATE SET
      tab = EXCLUDED.tab, position = EXCLUDED.position, title = EXCLUDED.title,
      url = EXCLUDED.url, repo_url = EXCLUDED.repo_url, domain = EXCLUDED.domain, badge = EXCLUDED.badge,
      badge_style = EXCLUDED.badge_style, description = EXCLUDED.description,
      skills = EXCLUDED.skills, highlight_icon = EXCLUDED.highlight_icon,
      highlight_text = EXCLUDED.highlight_text, highlight_style = EXCLUDED.highlight_style,
      updated_at = now()`;
}
console.log(`Seeded ${seed.length} projects`);
await sql.end();
