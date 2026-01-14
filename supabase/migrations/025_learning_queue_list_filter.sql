-- Migration: Update get_learning_queue to support list filtering
-- Allows learning from specific lists instead of all words

DROP FUNCTION IF EXISTS get_learning_queue(UUID, INT, INT);

CREATE OR REPLACE FUNCTION get_learning_queue(
  p_user_id UUID,
  p_learn_lang_id INT,
  p_limit INT DEFAULT 20,
  p_list_id UUID DEFAULT NULL  -- NEW: Optional list filter
)
RETURNS TABLE (
  word_id UUID,
  text TEXT,
  ipa TEXT,
  audio TEXT,
  image TEXT,
  status TEXT,
  next_review_at TIMESTAMP,
  definition TEXT,
  example TEXT,
  type TEXT,
  user_word_id UUID
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  RETURN QUERY
  SELECT 
    sub.word_id,
    sub.text,
    sub.ipa,
    sub.audio,
    sub.image,
    sub.status,
    sub.next_review_at,
    sub.definition,
    sub.example,
    sub.type,
    sub.user_word_id
  FROM (
      -- Reviews
      SELECT 
        uw.word_id, 
        w.text::text, 
        w.ipa_pronunciation::text as ipa, 
        w.audio_url::text as audio, 
        w.image_url::text as image, 
        uw.status::text, 
        uw.next_review_at,
        def.definition_text::text as definition, 
        def.example_sentence::text as example,
        'review'::text as type,
        1 as sort_priority,
        uw.user_word_id
      FROM user_words uw
      JOIN words w ON uw.word_id = w.word_id
      LEFT JOIN LATERAL (
        SELECT definition_text, example_sentence 
        FROM definitions d
        WHERE d.word_id = w.word_id 
        ORDER BY display_order ASC 
        LIMIT 1
      ) def ON true
      WHERE uw.user_id = p_user_id
        AND w.language_id = p_learn_lang_id
        AND (
            (uw.status IN ('learning', 'review') AND uw.next_review_at <= NOW()) 
            OR
            (uw.status = 'new')
        )
        -- NEW: Filter by list if specified
        AND (
          p_list_id IS NULL 
          OR uw.word_id IN (
            SELECT lw.word_id FROM list_words lw WHERE lw.list_id = p_list_id
          )
        )
      
      UNION ALL
      
      -- New Words
      SELECT 
        w.word_id, 
        w.text::text, 
        w.ipa_pronunciation::text as ipa, 
        w.audio_url::text as audio, 
        w.image_url::text as image, 
        'new'::text as status, 
        NULL::TIMESTAMP as next_review_at,
        def.definition_text::text as definition, 
        def.example_sentence::text as example,
        'new'::text as type,
        2 as sort_priority,
        NULL::UUID as user_word_id
      FROM words w
      LEFT JOIN LATERAL (
        SELECT definition_text, example_sentence 
        FROM definitions d
        WHERE d.word_id = w.word_id 
        ORDER BY display_order ASC 
        LIMIT 1
      ) def ON true
      WHERE w.language_id = p_learn_lang_id
        AND NOT EXISTS (
            SELECT 1 FROM user_words uw 
            WHERE uw.word_id = w.word_id 
            AND uw.user_id = p_user_id
        )
        -- NEW: Filter by list if specified
        AND (
          p_list_id IS NULL 
          OR w.word_id IN (
            SELECT lw.word_id FROM list_words lw WHERE lw.list_id = p_list_id
          )
        )
      ORDER BY sort_priority ASC, next_review_at ASC
      LIMIT p_limit 
  ) sub;
END;
$$;
