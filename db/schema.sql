-- Postgres schema for portfolio projects (run once on Supabase/Neon).
CREATE TABLE IF NOT EXISTS projects (
  slug            TEXT PRIMARY KEY,
  tab             TEXT NOT NULL CHECK (tab IN ('ai', 'stats', 'de')),
  position        INTEGER NOT NULL CHECK (position > 0),
  title           TEXT NOT NULL,
  url             TEXT NOT NULL,
  repo_url        TEXT,
  domain          TEXT NOT NULL,
  badge           TEXT NOT NULL,
  badge_style     TEXT NOT NULL,
  description     TEXT NOT NULL,
  skills          TEXT[] NOT NULL,
  highlight_icon  TEXT NOT NULL,
  highlight_text  TEXT NOT NULL,
  highlight_style TEXT NOT NULL,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS projects_tab_position ON projects (tab, position);
