-- Migration: Learning Lists Management Functions
-- Functions for CRUD operations on learning lists

-- ============================================
-- 1. Get user's lists (own + subscribed)
-- ============================================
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
    created_at TIMESTAMP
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
        ll.created_at
    FROM learning_lists ll
    LEFT JOIN users u ON ll.created_by_user_id = u.user_id
    WHERE (
        -- Own lists
        ll.created_by_user_id = p_user_id
        OR
        -- Subscribed lists
        EXISTS(
            SELECT 1 FROM user_lists ul 
            WHERE ul.user_id = p_user_id 
            AND ul.list_id = ll.list_id
        )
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

-- ============================================
-- 2. Get public lists for discovery
-- ============================================
CREATE OR REPLACE FUNCTION get_public_lists(
    p_user_id UUID,
    p_language_id INT,
    p_limit INT DEFAULT 20,
    p_offset INT DEFAULT 0
)
RETURNS TABLE (
    list_id UUID,
    list_name TEXT,
    description TEXT,
    category TEXT,
    created_by_user_id UUID,
    created_by_username TEXT,
    word_count INT,
    subscriber_count INT,
    is_subscribed BOOLEAN,
    created_at TIMESTAMP
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    -- Validate limit
    IF p_limit <= 0 OR p_limit > 100 THEN
        RAISE EXCEPTION 'Invalid limit: must be between 1 and 100';
    END IF;

    RETURN QUERY
    SELECT 
        ll.list_id,
        ll.list_name::TEXT,
        ll.description::TEXT,
        ll.category::TEXT,
        ll.created_by_user_id,
        u.username::TEXT AS created_by_username,
        ll.word_count::INT,
        ll.subscriber_count::INT,
        EXISTS(
            SELECT 1 FROM user_lists ul 
            WHERE ul.user_id = p_user_id 
            AND ul.list_id = ll.list_id
        ) AS is_subscribed,
        ll.created_at
    FROM learning_lists ll
    LEFT JOIN users u ON ll.created_by_user_id = u.user_id
    WHERE ll.is_public = TRUE
    AND ll.language_id = p_language_id
    AND ll.created_by_user_id != p_user_id -- Exclude own lists
    ORDER BY ll.subscriber_count DESC, ll.created_at DESC
    LIMIT p_limit
    OFFSET p_offset;
END;
$$;

-- ============================================
-- 3. Get words in a list
-- ============================================
CREATE OR REPLACE FUNCTION get_list_words(
    p_list_id UUID,
    p_user_id UUID
)
RETURNS TABLE (
    list_word_id UUID,
    word_id UUID,
    word_text TEXT,
    ipa_pronunciation TEXT,
    definition_text TEXT,
    translation_text TEXT,
    image_url TEXT,
    added_at TIMESTAMP
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    -- Check access (owner or subscriber)
    IF NOT EXISTS(
        SELECT 1 FROM learning_lists ll
        WHERE ll.list_id = p_list_id
        AND (
            ll.created_by_user_id = p_user_id
            OR ll.is_public = TRUE
            OR EXISTS(
                SELECT 1 FROM user_lists ul 
                WHERE ul.user_id = p_user_id 
                AND ul.list_id = p_list_id
            )
        )
    ) THEN
        RAISE EXCEPTION 'Access denied to this list';
    END IF;

    RETURN QUERY
    SELECT 
        lw.list_word_id,
        w.word_id,
        w.text::TEXT AS word_text,
        w.ipa_pronunciation::TEXT,
        d.definition_text::TEXT,
        wt.translation_text::TEXT,
        w.image_url::TEXT,
        lw.added_at
    FROM list_words lw
    JOIN words w ON lw.word_id = w.word_id
    LEFT JOIN definitions d ON w.word_id = d.word_id AND d.display_order = 1
    LEFT JOIN word_translations wt ON w.word_id = wt.source_word_id
    WHERE lw.list_id = p_list_id
    ORDER BY lw.added_at DESC;
END;
$$;

-- ============================================
-- 4. Add word to list
-- ============================================
CREATE OR REPLACE FUNCTION add_word_to_list(
    p_list_id UUID,
    p_word_id UUID,
    p_user_id UUID
)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    -- Check if user is owner
    IF NOT EXISTS(
        SELECT 1 FROM learning_lists 
        WHERE list_id = p_list_id 
        AND created_by_user_id = p_user_id
    ) THEN
        RAISE EXCEPTION 'Only list owner can add words';
    END IF;

    -- Check if word already in list
    IF EXISTS(
        SELECT 1 FROM list_words 
        WHERE list_id = p_list_id 
        AND word_id = p_word_id
    ) THEN
        RETURN FALSE; -- Already exists
    END IF;

    -- Add word
    INSERT INTO list_words (list_id, word_id)
    VALUES (p_list_id, p_word_id);

    -- Update word count
    UPDATE learning_lists 
    SET word_count = word_count + 1
    WHERE list_id = p_list_id;

    RETURN TRUE;
END;
$$;

-- ============================================
-- 5. Remove word from list
-- ============================================
CREATE OR REPLACE FUNCTION remove_word_from_list(
    p_list_word_id UUID,
    p_user_id UUID
)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_list_id UUID;
BEGIN
    -- Get list_id and check ownership
    SELECT lw.list_id INTO v_list_id
    FROM list_words lw
    JOIN learning_lists ll ON lw.list_id = ll.list_id
    WHERE lw.list_word_id = p_list_word_id
    AND ll.created_by_user_id = p_user_id;

    IF v_list_id IS NULL THEN
        RAISE EXCEPTION 'Word not found or access denied';
    END IF;

    -- Remove word
    DELETE FROM list_words WHERE list_word_id = p_list_word_id;

    -- Update word count
    UPDATE learning_lists 
    SET word_count = word_count - 1
    WHERE list_id = v_list_id;

    RETURN TRUE;
END;
$$;

-- ============================================
-- 6. Subscribe to a list
-- ============================================
CREATE OR REPLACE FUNCTION subscribe_to_list(
    p_list_id UUID,
    p_user_id UUID
)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    -- Check if list is public
    IF NOT EXISTS(
        SELECT 1 FROM learning_lists 
        WHERE list_id = p_list_id 
        AND is_public = TRUE
    ) THEN
        RAISE EXCEPTION 'Cannot subscribe to private list';
    END IF;

    -- Check if already subscribed
    IF EXISTS(
        SELECT 1 FROM user_lists 
        WHERE user_id = p_user_id 
        AND list_id = p_list_id
    ) THEN
        RETURN FALSE; -- Already subscribed
    END IF;

    -- Subscribe
    INSERT INTO user_lists (user_id, list_id)
    VALUES (p_user_id, p_list_id);

    -- Update subscriber count
    UPDATE learning_lists 
    SET subscriber_count = subscriber_count + 1
    WHERE list_id = p_list_id;

    RETURN TRUE;
END;
$$;

-- ============================================
-- 7. Unsubscribe from a list
-- ============================================
CREATE OR REPLACE FUNCTION unsubscribe_from_list(
    p_list_id UUID,
    p_user_id UUID
)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    -- Check if subscribed
    IF NOT EXISTS(
        SELECT 1 FROM user_lists 
        WHERE user_id = p_user_id 
        AND list_id = p_list_id
    ) THEN
        RETURN FALSE; -- Not subscribed
    END IF;

    -- Unsubscribe
    DELETE FROM user_lists 
    WHERE user_id = p_user_id 
    AND list_id = p_list_id;

    -- Update subscriber count
    UPDATE learning_lists 
    SET subscriber_count = subscriber_count - 1
    WHERE list_id = p_list_id;

    RETURN TRUE;
END;
$$;
