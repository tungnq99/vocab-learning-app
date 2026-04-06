-- Migration 040: Create sentence rewriting database functions
-- Description: Create all RPC functions needed for sentence rewriting feature

-- ============================================
-- 1. Enable fuzzystrmatch extension for Levenshtein distance
-- ============================================
CREATE EXTENSION IF NOT EXISTS fuzzystrmatch;

-- ============================================
-- 2. calculate_similarity_score() function
-- ============================================
DROP FUNCTION IF EXISTS calculate_similarity_score(text, text);

CREATE OR REPLACE FUNCTION calculate_similarity_score(
    text1 TEXT,
    text2 TEXT
)
RETURNS DECIMAL(5,2)
LANGUAGE plpgsql
AS $$
DECLARE
    v_text1 TEXT;
    v_text2 TEXT;
    v_len1 INT;
    v_len2 INT;
    v_max_len INT;
    v_distance INT;
    v_similarity DECIMAL(5,2);
BEGIN
    -- Normalize inputs
    v_text1 := LOWER(TRIM(text1));
    v_text2 := LOWER(TRIM(text2));
    
    -- Get lengths
    v_len1 := LENGTH(v_text1);
    v_len2 := LENGTH(v_text2);
    v_max_len := GREATEST(v_len1, v_len2);
    
    -- Handle edge cases
    IF v_max_len = 0 THEN
        RETURN 100.00;
    END IF;
    
    IF v_text1 = v_text2 THEN
        RETURN 100.00;
    END IF;
    
    -- Calculate Levenshtein distance
    v_distance := levenshtein(v_text1, v_text2);
    
    -- Calculate similarity percentage
    v_similarity := (1.0 - (v_distance::DECIMAL / v_max_len::DECIMAL)) * 100.0;
    
    -- Ensure result is between 0 and 100
    v_similarity := GREATEST(0.00, LEAST(100.00, v_similarity));
    
    RETURN ROUND(v_similarity, 2);
END;
$$;

-- ============================================
-- 3. get_rewriting_exercises() function
-- ============================================
DROP FUNCTION IF EXISTS get_rewriting_exercises(UUID, VARCHAR, INT);
DROP FUNCTION IF EXISTS get_rewriting_exercises();
DROP FUNCTION IF EXISTS get_rewriting_exercises(UUID);
DROP FUNCTION IF EXISTS get_rewriting_exercises(UUID, VARCHAR);

CREATE OR REPLACE FUNCTION get_rewriting_exercises(
    p_pattern_id UUID DEFAULT NULL,
    p_exercise_type VARCHAR DEFAULT NULL,
    p_difficulty_level INT DEFAULT NULL
)
RETURNS TABLE (
    rewriting_exercise_id UUID,
    pattern_id UUID,
    pattern_name VARCHAR,
    pattern_code VARCHAR,
    structure_formula VARCHAR,
    exercise_type VARCHAR,
    source_language_id INT,
    source_sentence TEXT,
    target_sentence TEXT,
    hints TEXT,
    difficulty_level INT,
    order_index INT,
    is_completed BOOLEAN,
    user_accuracy DECIMAL
)
LANGUAGE sql
SECURITY DEFINER
AS $$
    SELECT 
        sre.rewriting_exercise_id,
        sre.pattern_id,
        sp.pattern_name,
        sp.pattern_code,
        sp.structure_formula,
        sre.exercise_type,
        sre.source_language_id,
        sre.source_sentence,
        sre.target_sentence,
        sre.hints,
        sre.difficulty_level,
        sre.order_index,
        COALESCE(BOOL_OR(urs.is_correct), FALSE) as is_completed,
        ROUND(AVG(urs.similarity_score), 2) as user_accuracy
    FROM sentence_rewriting_exercises sre
    INNER JOIN sentence_patterns sp ON sre.pattern_id = sp.pattern_id
    LEFT JOIN user_rewriting_submissions urs 
        ON sre.rewriting_exercise_id = urs.rewriting_exercise_id 
        AND urs.user_id = auth.uid()
    WHERE (p_pattern_id IS NULL OR sre.pattern_id = p_pattern_id)
        AND (p_exercise_type IS NULL OR sre.exercise_type = p_exercise_type)
        AND (p_difficulty_level IS NULL OR sre.difficulty_level = p_difficulty_level)
    GROUP BY sre.rewriting_exercise_id, sp.pattern_name, sp.pattern_code, sp.structure_formula
    ORDER BY sre.difficulty_level, sre.order_index;
$$;

-- ============================================
-- 4. submit_rewriting_answer() function
-- ============================================
DROP FUNCTION IF EXISTS submit_rewriting_answer(UUID, TEXT);
DROP FUNCTION IF EXISTS submit_rewriting_answer();
DROP FUNCTION IF EXISTS submit_rewriting_answer(UUID);
DROP FUNCTION IF EXISTS submit_rewriting_answer(UUID, UUID, TEXT);

CREATE OR REPLACE FUNCTION submit_rewriting_answer(
    p_rewriting_exercise_id UUID,
    p_user_answer TEXT
)
RETURNS TABLE (
    submission_id UUID,
    is_correct BOOLEAN,
    similarity_score DECIMAL,
    user_answer TEXT,
    correct_answer TEXT,
    xp_earned INT,
    feedback_message TEXT
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_target_sentence TEXT;
    v_is_correct BOOLEAN;
    v_similarity_score DECIMAL;
    v_xp_earned INT;
    v_feedback_message TEXT;
    v_submission_id UUID;
    v_user_id UUID;
BEGIN
    -- Get current user ID
    v_user_id := auth.uid();
    
    IF v_user_id IS NULL THEN
        RAISE EXCEPTION 'User not authenticated';
    END IF;
    
    -- Get correct answer
    SELECT target_sentence INTO v_target_sentence
    FROM sentence_rewriting_exercises
    WHERE rewriting_exercise_id = p_rewriting_exercise_id;
    
    IF v_target_sentence IS NULL THEN
        RAISE EXCEPTION 'Exercise not found';
    END IF;
    
    -- Normalize and check exact match
    v_is_correct := (LOWER(TRIM(p_user_answer)) = LOWER(TRIM(v_target_sentence)));
    
    -- Calculate similarity score
    v_similarity_score := calculate_similarity_score(p_user_answer, v_target_sentence);
    
    -- Determine XP
    v_xp_earned := CASE WHEN v_is_correct THEN 10 ELSE 0 END;
    
    -- Generate feedback
    v_feedback_message := CASE
        WHEN v_similarity_score = 100 THEN 'Excellent match! Perfect answer.'
        WHEN v_similarity_score >= 90 THEN 'Close match! Minor differences detected.'
        WHEN v_similarity_score >= 70 THEN 'Good attempt, but review the pattern structure.'
        ELSE 'Needs improvement. Review the grammar pattern.'
    END;
    
    -- Insert submission
    INSERT INTO user_rewriting_submissions (
        user_id, rewriting_exercise_id, user_answer, 
        is_correct, similarity_score, xp_earned
    )
    VALUES (
        v_user_id, p_rewriting_exercise_id, p_user_answer,
        v_is_correct, v_similarity_score, v_xp_earned
    )
    RETURNING user_rewriting_submissions.submission_id INTO v_submission_id;
    
    -- Award XP if correct
    IF v_is_correct THEN
        UPDATE users SET xp = xp + v_xp_earned WHERE user_id = v_user_id;
    END IF;
    
    -- Return result
    RETURN QUERY SELECT 
        v_submission_id,
        v_is_correct,
        v_similarity_score,
        p_user_answer,
        v_target_sentence,
        v_xp_earned,
        v_feedback_message;
END;
$$;

-- ============================================
-- 5. get_pattern_progress() function
-- ============================================
DROP FUNCTION IF EXISTS get_pattern_progress();

CREATE OR REPLACE FUNCTION get_pattern_progress()
RETURNS TABLE (
    pattern_id UUID,
    pattern_name VARCHAR,
    pattern_code VARCHAR,
    structure_formula VARCHAR,
    difficulty_level INT,
    total_exercises BIGINT,
    completed_exercises BIGINT,
    completion_percentage DECIMAL,
    accuracy_rate DECIMAL,
    is_mastered BOOLEAN,
    xp_earned BIGINT,
    last_practiced_at TIMESTAMP
)
LANGUAGE sql
SECURITY DEFINER
AS $$
    SELECT 
        sp.pattern_id,
        sp.pattern_name,
        sp.pattern_code,
        sp.structure_formula,
        sp.difficulty_level,
        COUNT(DISTINCT sre.rewriting_exercise_id) as total_exercises,
        COUNT(DISTINCT CASE WHEN urs.is_correct THEN sre.rewriting_exercise_id END) as completed_exercises,
        ROUND(
            (COUNT(DISTINCT CASE WHEN urs.is_correct THEN sre.rewriting_exercise_id END)::DECIMAL / 
             NULLIF(COUNT(DISTINCT sre.rewriting_exercise_id), 0)::DECIMAL) * 100, 
            2
        ) as completion_percentage,
        ROUND(AVG(urs.similarity_score), 2) as accuracy_rate,
        (COUNT(DISTINCT CASE WHEN urs.is_correct THEN sre.rewriting_exercise_id END) = 
         COUNT(DISTINCT sre.rewriting_exercise_id) AND 
         COUNT(DISTINCT sre.rewriting_exercise_id) > 0) as is_mastered,
        COALESCE(SUM(urs.xp_earned), 0) as xp_earned,
        MAX(urs.submitted_at) as last_practiced_at
    FROM sentence_patterns sp
    INNER JOIN sentence_rewriting_exercises sre ON sp.pattern_id = sre.pattern_id
    LEFT JOIN user_rewriting_submissions urs 
        ON sre.rewriting_exercise_id = urs.rewriting_exercise_id 
        AND urs.user_id = auth.uid()
    WHERE sp.is_active = TRUE
    GROUP BY sp.pattern_id, sp.pattern_name, sp.pattern_code, sp.structure_formula, sp.difficulty_level
    ORDER BY sp.difficulty_level, sp.pattern_name;
$$;

-- ============================================
-- Grant permissions
-- ============================================
GRANT EXECUTE ON FUNCTION calculate_similarity_score(TEXT, TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION get_rewriting_exercises(UUID, VARCHAR, INT) TO authenticated;
GRANT EXECUTE ON FUNCTION submit_rewriting_answer(UUID, TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION get_pattern_progress() TO authenticated;

-- ============================================
-- Comments
-- ============================================
COMMENT ON FUNCTION calculate_similarity_score IS 'Calculate percentage similarity between two strings using Levenshtein distance';
COMMENT ON FUNCTION get_rewriting_exercises IS 'Retrieve sentence rewriting exercises with optional filtering and user completion status';
COMMENT ON FUNCTION submit_rewriting_answer IS 'Submit user answer, calculate score, award XP, and return feedback';
COMMENT ON FUNCTION get_pattern_progress IS 'Retrieve per-pattern progress statistics for the current user';
