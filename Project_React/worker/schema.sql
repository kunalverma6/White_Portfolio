-- Cloudflare D1 Schema
-- Run: wrangler d1 execute portfolio-db --file=./schema.sql

CREATE TABLE IF NOT EXISTS visits (
  id       INTEGER PRIMARY KEY AUTOINCREMENT,
  ip       TEXT,
  city     TEXT,
  region   TEXT,
  country  TEXT,
  device   TEXT,
  browser  TEXT,
  referrer TEXT,
  page     TEXT,
  ts       TEXT
);

CREATE TABLE IF NOT EXISTS contacts (
  id      INTEGER PRIMARY KEY AUTOINCREMENT,
  name    TEXT NOT NULL,
  email   TEXT NOT NULL,
  message TEXT,
  type    TEXT DEFAULT 'touch',   -- 'hire' | 'touch'
  ts      TEXT
);

CREATE INDEX IF NOT EXISTS idx_visits_ts      ON visits(ts);
CREATE INDEX IF NOT EXISTS idx_visits_country ON visits(country);
CREATE INDEX IF NOT EXISTS idx_contacts_ts    ON contacts(ts);
CREATE INDEX IF NOT EXISTS idx_contacts_type  ON contacts(type);
