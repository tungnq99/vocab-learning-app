-- Migration: Word Search Function
-- Full-text search với filters và pagination

CREATE OR REPLACE FUNCTION search_words(
    p_query TEXT,
    p_user_id UUID,
    p_language_id INT,
    p_difficulty INT[] DEFAULT NULL,
    p_part_of_speech TEXT[] DEFAULT NULL,
    p_limit INT DEFAULT 20,
    p_offset INT DEFAULT 0
)
RETURNS TABLE (
    word_id UUID,
    text TEXT,
    ipa_pronunciation TEXT,
    part_of_speech TEXT,
    difficulty_level INT,
    image_url TEXT,
    audio_url TEXT,
    definition_text TEXT,
    translation_text TEXT,
    is_learning BOOLEAN,
    relevance_rank REAL
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    -- Validate parameters
    IF p_limit <= 0 OR p_limit > 100 THEN
        RAISE EXCEPTION 'Invalid limit: must be between 1 and 100';
    END IF;

    RETURN QUERY
    WITH search_results AS (
        SELECT 
            w.word_id,
            w.text,
            w.ipa_pronunciation,
            w.part_of_speech,
            w.difficulty_level,
            w.image_url,
            w.audio_url,
            d.definition_text,
            wt.translation_text,
            EXISTS(
                SELECT 1 FROM user_words uw 
                WHERE uw.user_id = p_user_id 
                AND uw.word_id = w.word_id
            ) AS is_learning,
            -- Full-text search ranking
            ts_rank(
                to_tsvector('english', w.text),
                plainto_tsquery('english', p_query)
            ) AS rank
        FROM words w
        LEFT JOIN definitions d ON w.word_id = d.word_id AND d.display_order = 1
        LEFT JOIN word_translations wt ON w.word_id = wt.source_word_id
        WHERE w.language_id = p_language_id
            -- Full-text search condition
            AND (
                p_query IS NULL 
                OR p_query = '' 
                OR to_tsvector('english', w.text) @@ plainto_tsquery('english', p_query)
                OR w.text ILIKE '%' || p_query || '%'
            )
            -- Difficulty filter
            AND (
                p_difficulty IS NULL 
                OR w.difficulty_level = ANY(p_difficulty)
            )
            -- Part of speech filter
            AND (
                p_part_of_speech IS NULL 
                OR w.part_of_speech = ANY(p_part_of_speech)
            )
    )
    SELECT 
        sr.word_id,
        sr.text::TEXT,
        sr.ipa_pronunciation::TEXT,
        sr.part_of_speech::TEXT,
        sr.difficulty_level::INT,
        sr.image_url::TEXT,
        sr.audio_url::TEXT,
        sr.definition_text::TEXT,
        sr.translation_text::TEXT,
        sr.is_learning,
        sr.rank::REAL
    FROM search_results sr
    ORDER BY 
        -- Exact match first
        CASE WHEN LOWER(sr.text) = LOWER(p_query) THEN 0 ELSE 1 END,
        -- Then by rank
        sr.rank DESC,
        -- Then alphabetically
        sr.text ASC
    LIMIT p_limit
    OFFSET p_offset;
END;
$$;

-- Create index for full-text search performance
CREATE INDEX IF NOT EXISTS idx_words_fulltext ON words USING GIN (to_tsvector('english', text));
