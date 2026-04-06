-- Migration 034: Update Writing Functions to Include Sentence Patterns
-- Description: Modify get_writing_exercises to return pattern information

-- ============================================
-- Function: Get Writing Exercises with Patterns
-- ============================================
CREATE OR REPLACE FUNCTION get_writing_exercises(
    p_user_id UUID,
    p_language_id INT,
    p_difficulty_level INT DEFAULT NULL,
    p_category VARCHAR DEFAULT NULL,
    p_pattern_id UUID DEFAULT NULL
)
RETURNS TABLE (
    exercise_id UUID,
    title VARCHAR,
    prompt TEXT,
    difficulty_level INT,
    min_words INT,
    max_words INT,
    target_words TEXT[],
    hints TEXT,
    category VARCHAR,
    pattern_name VARCHAR,
    pattern_code VARCHAR,
    structure_formula VARCHAR,
    pattern_description TEXT,
    pattern_examples TEXT[],
    user_completed BOOLEAN,
    last_submission_date TIMESTAMP
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    RETURN QUERY
    SELECT 
        we.exercise_id,
        we.title,
        we.prompt,
        we.difficulty_level,
        we.min_words,
        we.max_words,
        we.target_words,
        we.hints,
        we.category,
        sp.pattern_name,
        sp.pattern_code,
        sp.structure_formula,
        sp.description as pattern_description,
        sp.examples as pattern_examples,
        EXISTS(
            SELECT 1 FROM user_writing_submissions uws
            WHERE uws.exercise_id = we.exercise_id
            AND uws.user_id = p_user_id
        ) as user_completed,
        (
            SELECT MAX(submitted_at) FROM user_writing_submissions uws
            WHERE uws.exercise_id = we.exercise_id
            AND uws.user_id = p_user_id
        ) as last_submission_date
    FROM writing_exercises we
    LEFT JOIN sentence_patterns sp ON we.pattern_id = sp.pattern_id
    WHERE we.language_id = p_language_id
        AND we.is_active = true
        AND (p_difficulty_level IS NULL OR we.difficulty_level = p_difficulty_level)
        AND (p_category IS NULL OR we.category = p_category)
        AND (p_pattern_id IS NULL OR we.pattern_id = p_pattern_id)
    ORDER BY we.difficulty_level ASC, we.created_at DESC;
END;
$$;

-- ============================================
-- Function: Get All Sentence Patterns
-- ============================================
CREATE OR REPLACE FUNCTION get_sentence_patterns(
    p_language_id INT,
    p_difficulty_level INT DEFAULT NULL
)
RETURNS TABLE (
    pattern_id UUID,
    pattern_name VARCHAR,
    pattern_code VARCHAR,
    description TEXT,
    structure_formula VARCHAR,
    difficulty_level INT,
    examples TEXT[],
    usage_notes TEXT,
    exercise_count BIGINT
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    RETURN QUERY
    SELECT 
        sp.pattern_id,
        sp.pattern_name,
        sp.pattern_code,
        sp.description,
        sp.structure_formula,
        sp.difficulty_level,
        sp.examples,
        sp.usage_notes,
        COUNT(we.exercise_id) as exercise_count
    FROM sentence_patterns sp
    LEFT JOIN writing_exercises we ON sp.pattern_id = we.pattern_id AND we.is_active = true
    WHERE sp.language_id = p_language_id
        AND sp.is_active = true
        AND (p_difficulty_level IS NULL OR sp.difficulty_level = p_difficulty_level)
    GROUP BY sp.pattern_id, sp.pattern_name, sp.pattern_code, sp.description, 
             sp.structure_formula, sp.difficulty_level, sp.examples, sp.usage_notes
    ORDER BY sp.difficulty_level ASC, sp.pattern_name ASC;
END;
$$;

COMMENT ON FUNCTION get_writing_exercises IS 'Get writing exercises with sentence pattern information';
COMMENT ON FUNCTION get_sentence_patterns IS 'Get all sentence patterns with exercise counts';
