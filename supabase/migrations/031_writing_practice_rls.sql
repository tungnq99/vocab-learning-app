-- Migration 031: Writing Practice RLS Policies
-- Description: Row Level Security for writing practice tables

-- ============================================
-- WRITING_EXERCISES RLS
-- ============================================
ALTER TABLE writing_exercises ENABLE ROW LEVEL SECURITY;

-- Everyone can read active exercises
CREATE POLICY "Anyone can view active writing exercises"
ON writing_exercises FOR SELECT
USING (is_active = true);

-- ============================================
-- USER_WRITING_SUBMISSIONS RLS
-- ============================================
ALTER TABLE user_writing_submissions ENABLE ROW LEVEL SECURITY;

-- Users can view their own submissions
CREATE POLICY "Users can view own submissions"
ON user_writing_submissions FOR SELECT
USING (auth.uid() = user_id);

-- Users can insert their own submissions
CREATE POLICY "Users can create own submissions"
ON user_writing_submissions FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Users can update their own submissions
CREATE POLICY "Users can update own submissions"
ON user_writing_submissions FOR UPDATE
USING (auth.uid() = user_id);

-- ============================================
-- WRITING_FEEDBACK RLS
-- ============================================
ALTER TABLE writing_feedback ENABLE ROW LEVEL SECURITY;

-- Users can view feedback on their submissions
CREATE POLICY "Users can view feedback on own submissions"
ON writing_feedback FOR SELECT
USING (
    EXISTS (
        SELECT 1 FROM user_writing_submissions
        WHERE submission_id = writing_feedback.submission_id
        AND user_id = auth.uid()
    )
);

-- ============================================
-- WRITING_STATS RLS
-- ============================================
ALTER TABLE writing_stats ENABLE ROW LEVEL SECURITY;

-- Users can view their own stats
CREATE POLICY "Users can view own writing stats"
ON writing_stats FOR SELECT
USING (auth.uid() = user_id);

-- Users can insert their own stats
CREATE POLICY "Users can insert own writing stats"
ON writing_stats FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Users can update their own stats
CREATE POLICY "Users can update own writing stats"
ON writing_stats FOR UPDATE
USING (auth.uid() = user_id);

