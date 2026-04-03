-- Migration 032: Writing Practice Functions
-- Description: Helper functions for writing practice feature

-- ============================================
-- Function: Get Writing Exercises for User
-- ============================================
CREATE OR REPLACE FUNCTION get_writing_exercises(
    p_user_id UUID,
    p_language_id INT,
    p_difficulty_level INT DEFAULT NULL,
    p_category VARCHAR DEFAULT NULL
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
    WHERE we.language_id = p_language_id
        AND we.is_active = true
        AND (p_difficulty_level IS NULL OR we.difficulty_level = p_difficulty_level)
        AND (p_category IS NULL OR we.category = p_category)
    ORDER BY we.difficulty_level ASC, we.created_at DESC;
END;
$$;

-- ============================================
-- Function: Submit Writing Exercise
-- ============================================
CREATE OR REPLACE FUNCTION submit_writing_exercise(
    p_user_id UUID,
    p_exercise_id UUID,
    p_content TEXT,
    p_time_spent_seconds INT
)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_submission_id UUID;
    v_word_count INT;
    v_today DATE;
BEGIN
    -- Calculate word count
    v_word_count := array_length(regexp_split_to_array(trim(p_content), '\s+'), 1);
    v_today := CURRENT_DATE;
    
    -- Insert submission
    INSERT INTO user_writing_submissions (
        user_id,
        exercise_id,
        content,
        word_count,
        time_spent_seconds,
        status
    ) VALUES (
        p_user_id,
        p_exercise_id,
        p_content,
        v_word_count,
        p_time_spent_seconds,
        'submitted'
    )
    RETURNING submission_id INTO v_submission_id;
    
    -- Update writing stats
    INSERT INTO writing_stats (
        user_id,
        stat_date,
        exercises_completed,
        total_words_written,
        time_spent_seconds
    ) VALUES (
        p_user_id,
        v_today,
        1,
        v_word_count,
        p_time_spent_seconds
    )
    ON CONFLICT (user_id, stat_date)
    DO UPDATE SET
        exercises_completed = writing_stats.exercises_completed + 1,
        total_words_written = writing_stats.total_words_written + v_word_count,
        time_spent_seconds = writing_stats.time_spent_seconds + p_time_spent_seconds;
    
    -- Award XP (10 XP per exercise completed)
    UPDATE users
    SET total_xp = total_xp + 10
    WHERE user_id = p_user_id;
    
    -- Update daily stats XP
    INSERT INTO daily_stats (
        user_id,
        stat_date,
        xp_earned
    ) VALUES (
        p_user_id,
        v_today,
        10
    )
    ON CONFLICT (user_id, stat_date)
    DO UPDATE SET
        xp_earned = daily_stats.xp_earned + 10;
    
    RETURN v_submission_id;
END;
$$;

-- ============================================
-- Function: Get User Writing History
-- ============================================
CREATE OR REPLACE FUNCTION get_user_writing_history(
    p_user_id UUID,
    p_limit INT DEFAULT 20
)
RETURNS TABLE (
    submission_id UUID,
    exercise_title VARCHAR,
    content TEXT,
    word_count INT,
    status VARCHAR,
    submitted_at TIMESTAMP,
    feedback_count INT,
    avg_score DECIMAL
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    RETURN QUERY
    SELECT 
        uws.submission_id,
        we.title as exercise_title,
        uws.content,
        uws.word_count,
        uws.status,
        uws.submitted_at,
        COUNT(wf.feedback_id)::INT as feedback_count,
        AVG(wf.score) as avg_score
    FROM user_writing_submissions uws
    JOIN writing_exercises we ON uws.exercise_id = we.exercise_id
    LEFT JOIN writing_feedback wf ON uws.submission_id = wf.submission_id
    WHERE uws.user_id = p_user_id
    GROUP BY uws.submission_id, we.title, uws.content, uws.word_count, uws.status, uws.submitted_at
    ORDER BY uws.submitted_at DESC
    LIMIT p_limit;
END;
$$;

