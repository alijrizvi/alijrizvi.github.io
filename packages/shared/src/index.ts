/**
 * The CONTRACT between backend and frontend.
 * Both sides import these schemas, so if a field changes here,
 * TypeScript flags every place that needs updating.
 */
import { z } from "zod";

export const TABS = ["ai", "stats", "de"] as const;
export const TabSchema = z.enum(TABS);
export type Tab = z.infer<typeof TabSchema>;

export const TAB_LABELS: Record<Tab, string> = {
  ai: "AI & Machine Learning",
  stats: "Statistics & Analytics",
  de: "Data Engineering",
};

export const ProjectSchema = z.object({
  slug: z.string().regex(/^[a-zA-Z0-9-]+$/, "letters, numbers and dashes only"),
  tab: TabSchema,
  position: z.number().int().positive(),
  title: z.string().min(5),
  url: z.string().url(),
  /** Optional GitHub source-code link, shown as a "View Code" button. */
  repoUrl: z.string().url().optional(),
  domain: z.string(),
  badge: z.string(),
  badgeStyle: z.string(),
  description: z.string().min(20),
  skills: z.array(z.string()).min(1),
  highlightIcon: z.string(),
  highlightText: z.string(),
  highlightStyle: z.string(),
});
export type Project = z.infer<typeof ProjectSchema>;

/** For PATCH requests: every field optional except the slug (taken from the URL). */
export const ProjectUpdateSchema = ProjectSchema.omit({ slug: true }).partial();
export type ProjectUpdate = z.infer<typeof ProjectUpdateSchema>;

/** Standard response envelope so the frontend always knows the shape. */
export type ApiResponse<T> = { data: T } | { error: string; details?: unknown };
