-- Cloudflare D1 schema for Spaces for Muse community submissions
CREATE TABLE IF NOT EXISTS submissions (
  id TEXT PRIMARY KEY,
  received_at TEXT NOT NULL,
  title TEXT NOT NULL,
  source_url TEXT NOT NULL,
  creator TEXT NOT NULL,
  type TEXT NOT NULL,
  categories TEXT NOT NULL,
  difficulty TEXT NOT NULL,
  language TEXT NOT NULL,
  summary TEXT NOT NULL,
  starter_prompt TEXT NOT NULL,
  permissions TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending'
);

CREATE INDEX IF NOT EXISTS idx_submissions_received ON submissions(received_at DESC);
