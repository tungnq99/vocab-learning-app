-- Migration: Review Stats Function
-- Returns count of words that need review

CREATE OR REPLACE FUNCTION get_review_stats(
  p_user_id UUID,
  p_language_id INT
)
RETURNS TABLE (
  total_due INT,
  learning_due INT,
  review_due INT
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  RETURN QUERY
  SELECT 
    COUNT(*)::INT as total_due,
    COUNT(*) FILTER (WHERE uw.status = 'learning')::INT as learning_due,
    COUNT(*) FILTER (WHERE uw.status = 'review')::INT as review_due
  FROM user_words uw
  JOIN words w ON uw.word_id = w.word_id
  WHERE uw.user_id = p_user_id
    AND w.language_id = p_language_id
    AND uw.status IN ('learning', 'review')
    AND uw.next_review_at <= NOW();
END;
$$;
