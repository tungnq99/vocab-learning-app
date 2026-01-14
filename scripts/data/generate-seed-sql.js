
const fs = require('fs');
const path = require('path');

const jsonPath = path.join(__dirname, 'data', 'initial_words.json');
const outputPath = path.join(__dirname, '..', 'supabase', 'migrations', '007_seed_50_words_clean.sql');

const words = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));

let sql = `-- Migration: Seed 50 Oxford Words (Clean - One Way)
-- Generated automatically from initial_words.json
-- Only inserts English words into 'words' table.
-- Vietnamese meanings are stored as text in 'word_translations'.

DO $$
DECLARE
    en_id INT;
    w_id UUID;
BEGIN
    -- Get English Language ID
    SELECT language_id INTO en_id FROM languages WHERE iso_code = 'en';
    
    IF en_id IS NULL THEN
        RAISE EXCEPTION 'English language not found';
    END IF;

`;

words.forEach(word => {
    // Escape single quotes
    const text = word.text.replace(/'/g, "''");
    const def = word.definition.replace(/'/g, "''");
    const example = word.example.replace(/'/g, "''");
    const trans = word.translation.replace(/'/g, "''");

    sql += `
    -- Word: ${word.text}
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('${text}', en_id, '${word.ipa}', '${word.pos}', ${word.difficulty})
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, '${def}', '${example}'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = '${def}'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, '${trans}')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;
`;
});

sql += `
END $$;
`;

fs.writeFileSync(outputPath, sql);
console.log(`✅ Generated SQL file at ${outputPath}`);
