-- Migration: Bulk Import Words to List (Simple - matches seed script)
-- Reads JSON with same format as generate-seed-sql.js

CREATE OR REPLACE FUNCTION bulk_add_words_to_list(
    p_list_id UUID,
    p_user_id UUID,
    p_words JSONB  -- Array of word objects matching JSON format
)
RETURNS TABLE (
    inserted_count INT,
    updated_count INT,
    total_count INT
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_word JSONB;  -- Must be JSONB to use ->> operators!
    v_word_id UUID;
    v_inserted INT := 0;
    v_updated INT := 0;
    v_language_id INT := 1; -- English
    v_text TEXT;
    v_definition TEXT;
    v_example TEXT;
    v_translation TEXT;
BEGIN
    -- Loop through each word
    FOR v_word IN SELECT * FROM jsonb_array_elements(p_words)
    LOOP
        -- Extract text field
        v_text = TRIM(LOWER(v_word->>'text'));
        
        -- Skip if empty
        IF v_text IS NULL OR v_text = '' THEN
            CONTINUE;
        END IF;
        
        -- Extract other fields
        v_definition = v_word->>'definition';
        v_example = v_word->>'example';
        v_translation = v_word->>'translation';
        
        -- Insert word (matches seed script pattern)
        INSERT INTO words (
            text,
            language_id,
            ipa_pronunciation,
            part_of_speech,
            difficulty_level
        ) VALUES (
            v_text,
            v_language_id,
            v_word->>'ipa',
            v_word->>'pos',
            COALESCE((v_word->>'difficulty')::INT, 1)  -- Extract as text then cast to INT
        )
        ON CONFLICT (text, language_id) DO UPDATE
            SET ipa_pronunciation = COALESCE(EXCLUDED.ipa_pronunciation, words.ipa_pronunciation),
                part_of_speech = COALESCE(EXCLUDED.part_of_speech, words.part_of_speech),
                difficulty_level = COALESCE(EXCLUDED.difficulty_level, words.difficulty_level)
        RETURNING word_id INTO v_word_id;
        
        -- Track counts (simple increment, can't distinguish insert vs update easily)
        v_inserted := v_inserted + 1;
        
        -- Add definition if provided (matches seed script)
        IF v_definition IS NOT NULL AND TRIM(v_definition) != '' THEN
            INSERT INTO definitions (word_id, definition_text, example_sentence)
            SELECT v_word_id, v_definition, v_example
            WHERE NOT EXISTS (
                SELECT 1 FROM definitions 
                WHERE word_id = v_word_id AND definition_text = v_definition
            );
        END IF;
        
        -- Add translation if provided (matches seed script)
        IF v_translation IS NOT NULL AND TRIM(v_translation) != '' THEN
            -- Clean old translations
            DELETE FROM word_translations 
            WHERE source_word_id = v_word_id AND target_word_id IS NULL;
            
            INSERT INTO word_translations (source_word_id, translation_text)
            VALUES (v_word_id, v_translation)
            ON CONFLICT (source_word_id, target_word_id) DO NOTHING;
        END IF;
        
        -- Link to list
        INSERT INTO list_words (list_id, word_id)
        VALUES (p_list_id, v_word_id)
        ON CONFLICT (list_id, word_id) DO NOTHING;
    END LOOP;
    
    -- Update list word count
    UPDATE learning_lists 
    SET word_count = (
        SELECT COUNT(*) FROM list_words WHERE list_id = p_list_id
    )
    WHERE list_id = p_list_id;
    
    -- Return stats
    RETURN QUERY SELECT v_inserted, v_updated, v_inserted + v_updated;
END;
$$;
