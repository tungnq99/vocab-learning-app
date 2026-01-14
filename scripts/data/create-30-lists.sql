-- Script to create 30 learning lists (Unit 11-30)
-- Replace <user_id> with your actual user UUID before running
-- Replace <language_id> with 1 for English

DO $$
DECLARE
    v_user_id UUID := '<user_id>'; -- Replace with your user ID
    v_language_id INT := 1; -- English
    v_unit_num INT;
BEGIN
    FOR v_unit_num IN 14..40 LOOP
        INSERT INTO learning_lists (
            created_by_user_id,
            language_id,
            list_name,
            description,
            category,
            is_public
        ) VALUES (
            v_user_id,
            v_language_id,
            'Unit ' || v_unit_num || ' - 4000 Essential English Words',
            '20 từ vựng tiếng Anh thiết yếu',
            'TOEIC',
            true
        );
    END LOOP;
    
    RAISE NOTICE 'Successfully created 30 learning lists (Unit 14-40)';
END $$;
