/**
 * FRONTEND SIDE OF THE COMMUNICATIONS LAYER.
 * Calls the REST API; if it is slow or down (free hosts "sleep"), falls back
 * to the snapshot bundled at build time, so the site never shows a blank list.
 */
import { ProjectSchema, type Project, type Tab } from "@portfolio/shared";
import snapshot from "../../../db/projects.seed.json";

const API_URL = import.meta.env.VITE_API_URL as string | undefined;
const TIMEOUT_MS = 4000;

const fromSnapshot = (tab: Tab) =>
  (snapshot as Project[]).filter((p) => p.tab === tab).sort((a, b) => a.position - b.position);

export async function fetchProjects(tab: Tab): Promise<{ projects: Project[]; source: "api" | "snapshot" }> {
  if (!API_URL) return { projects: fromSnapshot(tab), source: "snapshot" };
  try {
    const res = await fetch(`${API_URL}/api/projects?tab=${tab}`, {
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const body = (await res.json()) as { data: unknown[] };
    // Validate what came over the wire with the SAME schema the server uses.
    return { projects: body.data.map((p) => ProjectSchema.parse(p)), source: "api" };
  } catch (err) {
    console.warn("[portfolio] API unavailable, using bundled snapshot:", err);
    return { projects: fromSnapshot(tab), source: "snapshot" };
  }
}
