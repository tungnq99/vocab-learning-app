-- Migration 042: Add RLS policies for sentence_patterns
-- Description: Enable RLS and allow public read access to sentence_patterns

-- Enable RLS on sentence_patterns if not already enabled
ALTER TABLE sentence_patterns ENABLE ROW LEVEL SECURITY;

-- Drop existing policy if it exists
DROP POLICY IF EXISTS "Anyone can view sentence patterns" ON sentence_patterns;

-- Create policy to allow anyone to read sentence patterns
CREATE POLICY "Anyone can view sentence patterns"
    ON sentence_patterns
    FOR SELECT
    USING (true);

-- Grant SELECT permission to authenticated users
GRANT SELECT ON sentence_patterns TO authenticated;
GRANT SELECT ON sentence_patterns TO anon;
