-- Migration 039: Add function to get user rewriting history
-- Description: Create RPC function to retrieve user's submission history for sentence rewriting exercises

-- ============================================
-- Function: get_user_rewriting_history
-- ============================================
CREATE OR REPLACE FUNCTION get_user_rewriting_history(
    p_user_id UUID,
    p_pattern_id UUID DEFAULT NULL,
    p_limit INT DEFAULT 50
)
RETURNS TABLE (
    submission_id UUID,
    rewriting_exercise_id UUID,
    pattern_id UUID,
    pattern_name VARCHAR(255),
    pattern_code VARCHAR(50),
    exercise_type VARCHAR(20),
    source_sentence TEXT,
    target_sentence TEXT,
    user_answer TEXT,
    is_correct BOOLEAN,
    similarity_score DECIMAL(5,2),
    xp_earned INT,
    submitted_at TIMESTAMP
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        s.submission_id,
        s.rewriting_exercise_id,
        e.pattern_id,
        sp.pattern_name,
        sp.pattern_code,
        e.exercise_type,
        e.source_sentence,
        e.target_sentence,
        s.user_answer,
        s.is_correct,
        s.similarity_score,
        s.xp_earned,
        s.submitted_at
    FROM user_rewriting_submissions s
    JOIN sentence_rewriting_exercises e ON s.rewriting_exercise_id = e.rewriting_exercise_id
    JOIN sentence_patterns sp ON e.pattern_id = sp.pattern_id
    WHERE s.user_id = p_user_id
    AND (p_pattern_id IS NULL OR e.pattern_id = p_pattern_id)
    ORDER BY s.submitted_at DESC
    LIMIT p_limit;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Grant execute permission
GRANT EXECUTE ON FUNCTION get_user_rewriting_history(UUID, UUID, INT) TO authenticated;
