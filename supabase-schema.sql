-- 5 Min Case Database Schema
-- Run this in your Supabase SQL Editor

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

-- Cursor: Indexes for performance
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

-- Function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger for cases table
CREATE TRIGGER update_cases_updated_at 
    BEFORE UPDATE ON cases 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Insert sample data to test the schema
INSERT INTO cases (title, court, jurisdiction, date_of_judgment, source_url, tldr_60, brief_5min, tags) VALUES
(
  'Kesavananda Bharati v. State of Kerala — Basic Structure Doctrine',
  'SC',
  'India',
  '1973-04-24',
  'https://indiankanoon.org/doc/257876/',
  'Supreme Court established that Parliament cannot amend the Constitution to destroy its basic structure, preserving judicial review and fundamental rights against unlimited legislative power.',
  '{"issues":["Whether Parliament has unlimited power to amend the Constitution under Article 368","Can fundamental rights be completely abrogated through constitutional amendments","What constitutes the basic structure of the Constitution"],"holding":"Parliament cannot amend the Constitution to alter its basic structure, even through Article 368.","reasoning":["The Constitution has certain fundamental features that form its basic structure","Article 368 does not confer unlimited power to amend the Constitution","Judicial review is an essential feature that cannot be destroyed","The rule of law and separation of powers are inviolable principles"],"ratio":"Constitutional amendments that destroy or damage the basic structure of the Constitution are invalid.","relief":"The Kerala Land Reforms Act was upheld but the principle of basic structure was established for future cases."}',
  ARRAY['Constitutional Law', 'Basic Structure', 'Fundamental Rights', 'Article 368']
),
(
  'Maneka Gandhi v. Union of India — Article 21 Expansion',
  'SC', 
  'India',
  '1978-01-25',
  'https://indiankanoon.org/doc/1766147/',
  'Supreme Court expanded Article 21 to include right to live with dignity, establishing that procedure established by law must be just, fair and reasonable.',
  '{"issues":["Whether Article 21 protection extends beyond mere physical existence","What constitutes procedure established by law under Article 21","Relationship between Articles 14, 19 and 21"],"holding":"Article 21 encompasses the right to live with human dignity and procedure established by law must be just, fair and reasonable.","reasoning":["Right to life includes right to live with human dignity","Procedure established by law cannot be arbitrary or unfair","Articles 14, 19 and 21 form a golden triangle of rights","Due process of law is implicit in Article 21"],"ratio":"Any procedure that deprives a person of life or liberty must satisfy the test of reasonableness and fairness.","relief":"The passport impoundment was held valid but procedural safeguards were mandated for future cases."}',
  ARRAY['Fundamental Rights', 'Article 21', 'Due Process', 'Human Dignity']
);

INSERT INTO news (headline, source, source_url, published_date, summary_100, full_content, key_takeaways, topics) VALUES
(
  'Supreme Court Introduces New E-Filing System for Appeals',
  'Bar & Bench',
  'https://example.com/news/1',
  '2024-01-15',
  'The Supreme Court launched a comprehensive digital filing system allowing lawyers to submit appeals electronically. The system aims to reduce paper usage and expedite case processing times across all benches.',
  'The Supreme Court of India has revolutionized its case management system with the introduction of a new electronic filing platform. This digital transformation initiative allows legal practitioners to submit appeals, applications, and other documents through a secure online portal.',
  ARRAY['All appeals can now be filed electronically through the new portal', 'Expected to reduce case processing time by 30%', 'Mandatory training sessions for lawyers starting next month'],
  ARRAY['Supreme Court', 'Technology', 'Legal Process']
),
(
  'Data Protection Bill 2024 Passed by Parliament',
  'LiveLaw',
  'https://example.com/news/2', 
  '2024-01-14',
  'Parliament approved the comprehensive Data Protection Bill 2024, establishing a new regulatory framework for digital privacy. The legislation creates a Data Protection Board with enforcement powers.',
  'The Indian Parliament has unanimously passed the Data Protection Bill 2024, marking a significant milestone in the countrys digital governance framework. The legislation establishes comprehensive guidelines for data processing, storage, and transfer.',
  ARRAY['New Data Protection Board will regulate privacy compliance', 'Companies have 18 months to implement new requirements', 'Penalties up to 4% of global turnover for violations'],
  ARRAY['Data Protection', 'Parliament', 'Privacy Law']
);
