-- Migration: Update get_user_lists to include completion status
-- Description: Adds is_completed column (derived from progress_percentage)

DROP FUNCTION IF EXISTS get_user_lists(UUID, INT);

CREATE OR REPLACE FUNCTION get_user_lists(
    p_user_id UUID,
    p_language_id INT DEFAULT NULL
)
RETURNS TABLE (
    list_id UUID,
    list_name TEXT,
    description TEXT,
    category TEXT,
    is_public BOOLEAN,
    created_by_user_id UUID,
    created_by_username TEXT,
    word_count INT,
    subscriber_count INT,
    is_subscribed BOOLEAN,
    is_owner BOOLEAN,
    created_at TIMESTAMP,
    is_completed BOOLEAN -- Return boolean instead of percentage
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    RETURN QUERY
    SELECT
        ll.list_id,
        ll.list_name::TEXT,
        ll.description::TEXT,
        ll.category::TEXT,
        ll.is_public,
        ll.created_by_user_id,
        u.username::TEXT AS created_by_username,
        ll.word_count::INT,
        ll.subscriber_count::INT,
        EXISTS(
            SELECT 1 FROM user_lists ul 
            WHERE ul.user_id = p_user_id 
            AND ul.list_id = ll.list_id
        ) AS is_subscribed,
        (ll.created_by_user_id = p_user_id) AS is_owner,
        ll.created_at,
        -- Calculate completion status based on progress magnitude
        (COALESCE(ul.progress_percentage, 0) >= 100) AS is_completed
    FROM learning_lists ll
    LEFT JOIN users u ON ll.created_by_user_id = u.user_id
    LEFT JOIN user_lists ul ON ll.list_id = ul.list_id AND ul.user_id = p_user_id
    WHERE (
        -- Own lists
        ll.created_by_user_id = p_user_id
        OR
        -- Subscribed lists
        ul.list_id IS NOT NULL
    )
    AND (p_language_id IS NULL OR ll.language_id = p_language_id)
    ORDER BY 
        CASE 
            WHEN ll.list_name ~ '^Unit [0-9]+' 
            THEN (regexp_match(ll.list_name, '[0-9]+'))[1]::INT
            ELSE 999999
        END ASC,
        ll.list_name ASC;
END;
$$;
