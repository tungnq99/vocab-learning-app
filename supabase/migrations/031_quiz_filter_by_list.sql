-- Migration: Update quiz function to support list-specific quizzes
-- Description: Adds optional p_list_id parameter to get_quiz_questions

DROP FUNCTION IF EXISTS get_quiz_questions(UUID, INT, INT);

CREATE OR REPLACE FUNCTION get_quiz_questions(
    p_user_id UUID,
    p_learn_lang_id INT,
    p_limit INT DEFAULT 10,
    p_list_id UUID DEFAULT NULL
)
RETURNS TABLE (
    word_id UUID,
    question_word TEXT,
    question_ipa TEXT,
    correct_answer TEXT,
    options JSONB,
    image_url TEXT,
    audio_url TEXT
) 
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    -- Validate input parameters
    IF p_limit <= 0 OR p_limit > 50 THEN
        RAISE EXCEPTION 'Invalid limit: must be between 1 and 50';
    END IF;

    RETURN QUERY
    WITH target_words AS (
        -- Get words that need review or are new
        SELECT 
            w.word_id,
            w.text AS word_text,
            w.ipa_pronunciation AS ipa,
            d.definition_id AS definition_id,
            t.translation_text AS correct_translation,
            w.image_url,
            w.audio_url,
            COALESCE(uw.next_review_at, NOW()) AS review_priority
        FROM words w
        INNER JOIN definitions d ON w.word_id = d.word_id
        INNER JOIN word_translations t ON w.word_id = t.source_word_id
        LEFT JOIN user_words uw ON w.word_id = uw.word_id AND uw.user_id = p_user_id
        -- Join with list_words if p_list_id is provided
        LEFT JOIN list_words lw ON w.word_id = lw.word_id
        WHERE w.language_id = p_learn_lang_id
            AND (uw.status IN ('new', 'learning') OR uw.status IS NULL)
            -- Filter by list if provided
            AND (p_list_id IS NULL OR lw.list_id = p_list_id)
        ORDER BY review_priority, RANDOM()
        LIMIT p_limit
    ),
    detractors AS (
        -- For each target word, get 3 random wrong answers
        SELECT 
            tw.word_id,
            tw.word_text,
            tw.ipa,
            tw.correct_translation,
            tw.image_url,
            tw.audio_url,
            ARRAY_AGG(DISTINCT other_t.translation_text) AS wrong_answers
        FROM target_words tw
        CROSS JOIN LATERAL (
            SELECT t2.translation_text
            FROM word_translations t2
            INNER JOIN words w2 ON t2.source_word_id = w2.word_id
            WHERE w2.language_id = p_learn_lang_id
                AND t2.translation_text != tw.correct_translation
                AND w2.word_id != tw.word_id
            ORDER BY RANDOM()
            LIMIT 3
        ) AS other_t
        GROUP BY tw.word_id, tw.word_text, tw.ipa, tw.correct_translation, tw.image_url, tw.audio_url
    )
    SELECT 
        d.word_id,
        d.word_text::TEXT,
        d.ipa::TEXT,
        d.correct_translation::TEXT,
        (
            SELECT JSONB_AGG(opt ORDER BY RANDOM())
            FROM (
                SELECT d.correct_translation AS opt
                UNION ALL
                SELECT UNNEST(d.wrong_answers)
            ) shuffled
        ) AS options,
        d.image_url::TEXT,
        d.audio_url::TEXT
    FROM detractors d;
END;
$$;
