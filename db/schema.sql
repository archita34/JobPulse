-- Run this if you set up PostgreSQL later
-- For now we use SQLite via better-sqlite3

CREATE TABLE IF NOT EXISTS jobs (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  title       TEXT NOT NULL,
  company     TEXT,
  location    TEXT,
  city        TEXT,
  is_remote   INTEGER DEFAULT 0,
  salary_min  INTEGER,
  salary_max  INTEGER,
  salary_mid  INTEGER,
  currency    TEXT DEFAULT 'USD',
  source      TEXT,
  url         TEXT,
  description TEXT,
  posted_at   TEXT,
  scraped_at  TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS job_skills (
  id      INTEGER PRIMARY KEY AUTOINCREMENT,
  job_id  INTEGER REFERENCES jobs(id),
  skill   TEXT
);

CREATE TABLE IF NOT EXISTS weekly_snapshots (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  snapshot_date TEXT,
  role_category TEXT,
  city          TEXT,
  avg_salary    INTEGER,
  job_count     INTEGER,
  top_skills    TEXT
);