-- Migration 035: Create sentence rewriting tables
-- Description: Create tables for sentence rewriting exercises and user submissions

-- ============================================
-- 1. sentence_rewriting_exercises table
-- ============================================
CREATE TABLE IF NOT EXISTS sentence_rewriting_exercises (
    rewriting_exercise_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    pattern_id UUID REFERENCES sentence_patterns(pattern_id) ON DELETE CASCADE,
    exercise_type VARCHAR(20) CHECK (exercise_type IN ('translation', 'transformation')),
    source_language_id INT REFERENCES languages(language_id), -- NULL for transformation
    source_sentence TEXT NOT NULL,
    target_sentence TEXT NOT NULL,
    hints TEXT,
    difficulty_level INT CHECK (difficulty_level BETWEEN 1 AND 5),
    order_index INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_rewriting_pattern ON sentence_rewriting_exercises(pattern_id);
CREATE INDEX IF NOT EXISTS idx_rewriting_type ON sentence_rewriting_exercises(exercise_type);
CREATE INDEX IF NOT EXISTS idx_rewriting_difficulty ON sentence_rewriting_exercises(difficulty_level);

-- ============================================
-- 2. user_rewriting_submissions table
-- ============================================
CREATE TABLE IF NOT EXISTS user_rewriting_submissions (
    submission_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(user_id) ON DELETE CASCADE,
    rewriting_exercise_id UUID REFERENCES sentence_rewriting_exercises(rewriting_exercise_id) ON DELETE CASCADE,
    user_answer TEXT NOT NULL,
    is_correct BOOLEAN,
    similarity_score DECIMAL(5,2), -- 0.00 to 100.00
    xp_earned INT DEFAULT 0,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_submissions_user ON user_rewriting_submissions(user_id);
CREATE INDEX IF NOT EXISTS idx_submissions_exercise ON user_rewriting_submissions(rewriting_exercise_id);
CREATE INDEX IF NOT EXISTS idx_submissions_correct ON user_rewriting_submissions(is_correct);
CREATE INDEX IF NOT EXISTS idx_submissions_user_exercise ON user_rewriting_submissions(user_id, rewriting_exercise_id);

-- ============================================
-- 3. Row Level Security (RLS) Policies
-- ============================================

-- Enable RLS
ALTER TABLE sentence_rewriting_exercises ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_rewriting_submissions ENABLE ROW LEVEL SECURITY;

-- sentence_rewriting_exercises policies (public read)
CREATE POLICY "Anyone can view exercises"
    ON sentence_rewriting_exercises
    FOR SELECT
    USING (true);

-- user_rewriting_submissions policies (users can only see their own)
CREATE POLICY "Users can view own submissions"
    ON user_rewriting_submissions
    FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own submissions"
    ON user_rewriting_submissions
    FOR INSERT
    WITH CHECK (auth.uid() = user_id);

-- ============================================
-- Comments
-- ============================================
COMMENT ON TABLE sentence_rewriting_exercises IS 'Sentence rewriting exercises for grammar pattern practice';
COMMENT ON TABLE user_rewriting_submissions IS 'User submissions for sentence rewriting exercises with scoring';
COMMENT ON COLUMN sentence_rewriting_exercises.exercise_type IS 'Type: translation (VN→EN) or transformation (EN→EN)';
COMMENT ON COLUMN user_rewriting_submissions.similarity_score IS 'Percentage similarity (0-100) calculated using Levenshtein distance';
