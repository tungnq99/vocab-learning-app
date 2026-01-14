-- Migration: Create and Add Word to List Function
-- Allows users to create new words and add them to their lists in one transaction

CREATE OR REPLACE FUNCTION create_and_add_word_to_list(
    p_list_id UUID,
    p_word_text TEXT,
    p_language_id INT DEFAULT 1,
    p_definition TEXT DEFAULT NULL,
    p_translation TEXT DEFAULT NULL,
    p_part_of_speech TEXT DEFAULT NULL,
    p_difficulty INT DEFAULT 2,
    p_ipa TEXT DEFAULT NULL
)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER  -- Run with function creator's privileges
AS $$
DECLARE
    v_word_id UUID;
BEGIN
    -- Validate inputs
    IF p_word_text IS NULL OR TRIM(p_word_text) = '' THEN
        RAISE EXCEPTION 'Word text cannot be empty';
    END IF;
    
    -- Insert or get existing word
    INSERT INTO words (
        text, 
        language_id,
        part_of_speech,
        difficulty_level,
        ipa_pronunciation
    )
    VALUES (
        TRIM(LOWER(p_word_text)), 
        p_language_id,
        p_part_of_speech,
        p_difficulty,
        p_ipa
    )
    ON CONFLICT (text, language_id) DO NOTHING
    RETURNING word_id INTO v_word_id;
    
    -- Add definition if provided
    IF p_definition IS NOT NULL AND TRIM(p_definition) != '' THEN
        INSERT INTO definitions (
            word_id, 
            definition_text,
            display_order
        )
        VALUES (v_word_id, p_definition, 1)
        ON CONFLICT DO NOTHING;
    END IF;
    
    -- Add translation if provided  
    IF p_translation IS NOT NULL AND TRIM(p_translation) != '' THEN
        INSERT INTO word_translations (
            source_word_id, 
            translation_text
        )
        VALUES (v_word_id, p_translation)
        ON CONFLICT DO NOTHING;
    END IF;
    
    -- Link to list (main purpose)
    INSERT INTO list_words (list_id, word_id)
    VALUES (p_list_id, v_word_id)
    ON CONFLICT (list_id, word_id) DO NOTHING;
    
    -- Update word count in list
    UPDATE learning_lists 
    SET word_count = (
        SELECT COUNT(*) FROM list_words WHERE list_id = p_list_id
    )
    WHERE list_id = p_list_id;
    
    RETURN v_word_id;
END;
$$;
