-- Migration 041: Add missing columns to user_rewriting_submissions
-- Description: Add similarity_score and xp_earned columns if they don't exist

-- Add similarity_score column if it doesn't exist
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 
        FROM information_schema.columns 
        WHERE table_name = 'user_rewriting_submissions' 
        AND column_name = 'similarity_score'
    ) THEN
        ALTER TABLE user_rewriting_submissions 
        ADD COLUMN similarity_score DECIMAL(5,2);
        
        COMMENT ON COLUMN user_rewriting_submissions.similarity_score IS 'Percentage similarity (0-100) calculated using Levenshtein distance';
    END IF;
END $$;

-- Add xp_earned column if it doesn't exist
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 
        FROM information_schema.columns 
        WHERE table_name = 'user_rewriting_submissions' 
        AND column_name = 'xp_earned'
    ) THEN
        ALTER TABLE user_rewriting_submissions 
        ADD COLUMN xp_earned INT DEFAULT 0;
        
        COMMENT ON COLUMN user_rewriting_submissions.xp_earned IS 'XP earned for this submission (10 for correct, 0 for incorrect)';
    END IF;
END $$;
