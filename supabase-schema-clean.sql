-- 5 Min Case Database Schema (Clean Version)
-- Safe to run multiple times

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Cases are viewable by everyone" ON cases;
DROP POLICY IF EXISTS "News are viewable by everyone" ON news;
DROP POLICY IF EXISTS "Cache is viewable by everyone" ON api_cache;

-- Cursor: Cases table for judgment summaries
CREATE TABLE IF NOT EXISTS cases (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(512) NOT NULL,
  court VARCHAR(64) NOT NULL,
  jurisdiction VARCHAR(64) NOT NULL,
  date_of_judgment DATE NOT NULL,
  source_url VARCHAR(1024) NOT NULL,
  tldr_60 VARCHAR(800) NOT NULL,
  brief_5min TEXT NOT NULL,
  tags TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Cursor: News table for legal news articles
CREATE TABLE IF NOT EXISTS news (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  headline VARCHAR(512) NOT NULL,
  source VARCHAR(128) NOT NULL,
  source_url VARCHAR(1024) NOT NULL,
  published_date DATE NOT NULL,
  summary_100 VARCHAR(1000) NOT NULL,
  full_content TEXT NOT NULL,
  key_takeaways TEXT[] NOT NULL,
  topics TEXT[],
  scraped_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Cursor: Cache table for external API calls
CREATE TABLE IF NOT EXISTS api_cache (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cache_key VARCHAR(512) UNIQUE NOT NULL,
  payload JSONB NOT NULL,
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Cursor: Enable RLS and create policies
ALTER TABLE cases ENABLE ROW LEVEL SECURITY;
ALTER TABLE news ENABLE ROW LEVEL SECURITY;
ALTER TABLE api_cache ENABLE ROW LEVEL SECURITY;

-- Public read access for all tables
CREATE POLICY "Cases are viewable by everyone" ON cases FOR SELECT USING (true);
CREATE POLICY "News are viewable by everyone" ON news FOR SELECT USING (true);
CREATE POLICY "Cache is viewable by everyone" ON api_cache FOR SELECT USING (true);

-- Cursor: Indexes for performance (only create if they don't exist)
CREATE INDEX IF NOT EXISTS idx_cases_court ON cases(court);
CREATE INDEX IF NOT EXISTS idx_cases_date ON cases(date_of_judgment DESC);
CREATE INDEX IF NOT EXISTS idx_cases_tags ON cases USING GIN(tags);
CREATE INDEX IF NOT EXISTS idx_cases_fts ON cases USING GIN(to_tsvector('english', title || ' ' || brief_5min));

CREATE INDEX IF NOT EXISTS idx_news_source ON news(source);
CREATE INDEX IF NOT EXISTS idx_news_date ON news(published_date DESC);
CREATE INDEX IF NOT EXISTS idx_news_topics ON news USING GIN(topics);
CREATE INDEX IF NOT EXISTS idx_news_fts ON news USING GIN(to_tsvector('english', headline || ' ' || summary_100));

CREATE INDEX IF NOT EXISTS idx_cache_key ON api_cache(cache_key);
CREATE INDEX IF NOT EXISTS idx_cache_expires ON api_cache(expires_at);
