-- Migration: Seed 50 Oxford Words (Clean - One Way)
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


    -- Word: abandon
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('abandon', en_id, '/əˈbændən/', 'verb', 3)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'To leave a place, thing, or person, usually for ever.', 'We had to abandon the car.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'To leave a place, thing, or person, usually for ever.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'bỏ rơi, từ bỏ')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: ability
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('ability', en_id, '/əˈbɪləti/', 'noun', 1)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'The physical or mental power or skill needed to do something.', 'She had the ability to explain things clearly.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'The physical or mental power or skill needed to do something.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'khả năng')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: able
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('able', en_id, '/ˈeɪbl/', 'adjective', 1)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'To have the necessary physical strength, mental power, skill, time, money, or opportunity to do something.', 'Will you be able to come?'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'To have the necessary physical strength, mental power, skill, time, money, or opportunity to do something.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'có khả năng')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: abnormal
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('abnormal', en_id, '/æbˈnɔːml/', 'adjective', 3)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'Different from what is usual or average, especially in a way that is bad.', 'Tests revealed some abnormal skin cells.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'Different from what is usual or average, especially in a way that is bad.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'bất thường')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: about
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('about', en_id, '/əˈbaʊt/', 'preposition', 1)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'On the subject of, or connected with.', 'What''s that book about?'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'On the subject of, or connected with.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'về, khoảng')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: above
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('above', en_id, '/əˈbʌv/', 'preposition', 1)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'In or to a higher position than something else.', 'The water rose above the stairs.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'In or to a higher position than something else.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'ở trên')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: abroad
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('abroad', en_id, '/əˈbrɔːd/', 'adverb', 2)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'In or to a foreign country or countries.', 'He''s currently working abroad.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'In or to a foreign country or countries.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'ở nước ngoài')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: absence
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('absence', en_id, '/ˈæbsəns/', 'noun', 3)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'The fact of not being where you are usually expected to be.', 'A new manager was appointed during her absence.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'The fact of not being where you are usually expected to be.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'sự vắng mặt')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: absent
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('absent', en_id, '/ˈæbsənt/', 'adjective', 2)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'Not in the place where you are expected to be, especially at school or work.', 'John has been absent from school for three days now.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'Not in the place where you are expected to be, especially at school or work.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'vắng mặt')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: absolute
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('absolute', en_id, '/ˈæbsəluːt/', 'adjective', 3)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'Very great or to the largest degree possible.', 'I have absolute faith in her judgment.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'Very great or to the largest degree possible.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'tuyệt đối')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: academic
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('academic', en_id, '/ˌækəˈdemɪk/', 'adjective', 3)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'Relating to schools, colleges, and universities, or connected with studying and thinking, not with practical skills.', 'The university has a strong academic reputation.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'Relating to schools, colleges, and universities, or connected with studying and thinking, not with practical skills.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'thuộc về học thuật')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: accept
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('accept', en_id, '/əkˈsept/', 'verb', 1)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'To agree to take something.', 'Do you accept credit cards?'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'To agree to take something.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'chấp nhận')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: access
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('access', en_id, '/ˈækses/', 'noun', 2)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'The method or possibility of getting near to a place or person.', 'The only access to the village is by boat.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'The method or possibility of getting near to a place or person.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'lối vào, quyền truy cập')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: accident
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('accident', en_id, '/ˈæksɪdənt/', 'noun', 1)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'Something bad that happens that is not expected or intended and that often damages something or injures someone.', 'She was injured in a car accident.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'Something bad that happens that is not expected or intended and that often damages something or injures someone.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'tai nạn')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: accompany
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('accompany', en_id, '/əˈkʌmpəni/', 'verb', 3)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'To go with someone or to be provided or exist at the same time as something.', 'Depression is almost always accompanied by insomnia.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'To go with someone or to be provided or exist at the same time as something.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'đi cùng, kèm theo')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: accomplish
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('accomplish', en_id, '/əˈkʌmplɪʃ/', 'verb', 3)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'To finish something successfully or to achieve something.', 'The students accomplished the task in less than ten minutes.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'To finish something successfully or to achieve something.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'hoàn thành, đạt được')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: according to
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('according to', en_id, '/əˈkɔːdɪŋ tuː/', 'preposition', 1)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'As stated by.', 'According to the weather forecast, it will rain tomorrow.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'As stated by.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'theo như')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: account
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('account', en_id, '/əˈkaʊnt/', 'noun', 2)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'An arrangement with a bank to keep your money there.', 'I''ve opened an account with a new bank.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'An arrangement with a bank to keep your money there.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'tài khoản')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: accurate
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('accurate', en_id, '/ˈækjərət/', 'adjective', 2)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'Correct, exact, and without any mistakes.', 'The figures they have used are just not accurate.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'Correct, exact, and without any mistakes.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'chính xác')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: accuse
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('accuse', en_id, '/əˈkjuːz/', 'verb', 3)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'To say that someone has done something morally wrong, illegal, or unkind.', 'He''s been accused of robbery.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'To say that someone has done something morally wrong, illegal, or unkind.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'buộc tội')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: achieve
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('achieve', en_id, '/əˈtʃiːv/', 'verb', 2)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'To succeed in finishing something or reaching an aim, especially after a lot of work or effort.', 'She finally achieved her ambition to visit South America.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'To succeed in finishing something or reaching an aim, especially after a lot of work or effort.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'đạt được')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: achievement
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('achievement', en_id, '/əˈtʃiːvmənt/', 'noun', 2)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'Something very good and difficult that you have succeeded in doing.', 'An Olympic silver medal is a remarkable achievement.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'Something very good and difficult that you have succeeded in doing.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'thành tựu')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: acid
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('acid', en_id, '/ˈæsɪd/', 'noun', 3)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'Any of various usually liquid substances that can react with and sometimes dissolve other materials.', 'Vinegar is a weak acid.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'Any of various usually liquid substances that can react with and sometimes dissolve other materials.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'axit')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: acknowledge
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('acknowledge', en_id, '/əkˈnɒlɪdʒ/', 'verb', 3)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'To accept, admit, or recognize something, or the truth or existence of something.', 'You must acknowledge the truth of her argument.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'To accept, admit, or recognize something, or the truth or existence of something.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'thừa nhận, công nhận')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: acquire
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('acquire', en_id, '/əˈkwaɪə(r)/', 'verb', 3)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'To get or buy something.', 'He has acquired a reputation for being difficult to work with.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'To get or buy something.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'đạt được, thu được')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: across
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('across', en_id, '/əˈkrɒs/', 'preposition', 1)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'From one side to the other of something with clear limits, such as an area of land, a road, or a river.', 'She walked across the field.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'From one side to the other of something with clear limits, such as an area of land, a road, or a river.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'băng qua')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: act
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('act', en_id, '/ækt/', 'verb', 1)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'To behave in the stated way.', 'Don''t be so silly - act your age!'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'To behave in the stated way.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'hành động')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: action
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('action', en_id, '/ˈækʃn/', 'noun', 1)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'The process of doing something, especially when dealing with a problem or difficulty.', 'We must take action before it''s too late.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'The process of doing something, especially when dealing with a problem or difficulty.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'hành động')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: active
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('active', en_id, '/ˈæktɪv/', 'adjective', 1)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'Busy with a particular activity.', 'He takes a very active part in local politics.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'Busy with a particular activity.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'tích cực, năng động')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: activity
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('activity', en_id, '/ækˈtɪvəti/', 'noun', 1)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'The situation in which a lot of things are happening or people are moving around.', 'There was a lot of activity in preparation for the Queen''s visit.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'The situation in which a lot of things are happening or people are moving around.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'hoạt động')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: adapt
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('adapt', en_id, '/əˈdæpt/', 'verb', 3)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'To change, or to change something, to suit different conditions or uses.', 'Many software companies have adapted popular programs to the new operating system.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'To change, or to change something, to suit different conditions or uses.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'thích nghi, làm thích ứng')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: add
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('add', en_id, '/æd/', 'verb', 1)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'To put two or more numbers or amounts together to get a total.', 'If you add three and four you get seven.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'To put two or more numbers or amounts together to get a total.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'thêm vào, cộng')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: addition
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('addition', en_id, '/əˈdɪʃn/', 'noun', 2)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'The process of adding numbers or amounts together.', 'Twice a week the children are tested in addition and subtraction.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'The process of adding numbers or amounts together.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'phép cộng, sự thêm vào')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: additional
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('additional', en_id, '/əˈdɪʃənl/', 'adjective', 2)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'Extra to what already exists.', 'We plan to take on an additional ten employees over the next year.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'Extra to what already exists.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'bổ sung, thêm')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: address
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('address', en_id, '/əˈdres/', 'noun', 1)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'The number of the house, name of the road, and name of the town where a person lives or works, and where letters can be sent.', 'Her new address is 12 Main Street.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'The number of the house, name of the road, and name of the town where a person lives or works, and where letters can be sent.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'địa chỉ')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: adequate
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('adequate', en_id, '/ˈædɪkwət/', 'adjective', 3)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'Enough or satisfactory for a particular purpose.', 'Have we got adequate food for 20 guests?'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'Enough or satisfactory for a particular purpose.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'đầy đủ')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: adjust
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('adjust', en_id, '/əˈdʒʌst/', 'verb', 2)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'To change something slightly, especially to make it more correct, effective, or suitable.', 'If the chair is too high you can adjust it to suit you.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'To change something slightly, especially to make it more correct, effective, or suitable.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'điều chỉnh')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: administration
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('administration', en_id, '/ədˌmɪnɪˈstreɪʃn/', 'noun', 3)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'The arrangements and tasks needed to control the operation of a plan or organization.', 'Teachers complain that more of their time is taken up with administration than with teaching.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'The arrangements and tasks needed to control the operation of a plan or organization.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'sự quản trị, chính quyền')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: admire
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('admire', en_id, '/ədˈmaɪə(r)/', 'verb', 2)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'To find someone or something attractive and pleasant to look at.', 'We stood for a few moments, admiring the view.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'To find someone or something attractive and pleasant to look at.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'ngưỡng mộ, khâm phục')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: admit
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('admit', en_id, '/ədˈmɪt/', 'verb', 2)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'To agree that something is true, especially unwillingly.', 'He admitted his mistake.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'To agree that something is true, especially unwillingly.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'thừa nhận')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: adopt
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('adopt', en_id, '/əˈdɒpt/', 'verb', 3)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'To legally take another person''s child into your own family and take care of him or her as your own child.', 'They have no children of their own, so they''re hoping to adopt.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'To legally take another person''s child into your own family and take care of him or her as your own child.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'nhận nuôi, thông qua (đạo luật)')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: adult
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('adult', en_id, '/ˈædʌlt/', 'noun', 1)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'A person or animal that has grown to full size and strength.', 'Adults pay an admission charge but children get in free.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'A person or animal that has grown to full size and strength.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'người lớn')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: advance
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('advance', en_id, '/ədˈvɑːns/', 'verb', 2)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'To go or move something forward, or to develop or improve something.', 'The fire advanced steadily through the forest.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'To go or move something forward, or to develop or improve something.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'tiến bộ, tiến lên')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: advantage
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('advantage', en_id, '/ədˈvɑːntɪdʒ/', 'noun', 2)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'A condition giving a greater chance of success.', 'The advantage of booking tickets in advance is that you get better seats.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'A condition giving a greater chance of success.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'lợi thế')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: adventure
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('adventure', en_id, '/ədˈventʃə(r)/', 'noun', 2)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'An unusual, exciting, and possibly dangerous activity, such as a trip or experience.', 'She had some exciting adventures in Egypt.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'An unusual, exciting, and possibly dangerous activity, such as a trip or experience.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'cuộc phiêu lưu')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: advertise
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('advertise', en_id, '/ˈædvətaɪz/', 'verb', 2)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'To make something known generally or in public, especially in order to sell it.', 'We advertised our car in the local newspaper.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'To make something known generally or in public, especially in order to sell it.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'quảng cáo')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: advice
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('advice', en_id, '/ədˈvaɪs/', 'noun', 1)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'An opinion that someone offers you about what you should do or how you should act in a particular situation.', 'Steven gave me some good advice.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'An opinion that someone offers you about what you should do or how you should act in a particular situation.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'lời khuyên')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: advise
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('advise', en_id, '/ədˈvaɪz/', 'verb', 2)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'To give someone advice.', 'I think I''d advise him to leave the company.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'To give someone advice.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'khuyên bảo')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: affair
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('affair', en_id, '/əˈfeə(r)/', 'noun', 3)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'A situation or subject that is being dealt with or considered.', 'She organizes her financial affairs very efficiently.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'A situation or subject that is being dealt with or considered.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'công việc, việc')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

    -- Word: affect
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('affect', en_id, '/əˈfekt/', 'verb', 2)
    ON CONFLICT (text, language_id) DO UPDATE SET ipa_pronunciation = EXCLUDED.ipa_pronunciation
    RETURNING word_id INTO w_id;

    -- Definition
    INSERT INTO definitions (word_id, definition_text, example_sentence)
    SELECT w_id, 'To have an influence on someone or something, or to cause a change in someone or something.', 'Both buildings were badly affected by the fire.'
    WHERE NOT EXISTS (
        SELECT 1 FROM definitions WHERE word_id = w_id AND definition_text = 'To have an influence on someone or something, or to cause a change in someone or something.'
    );

    -- Vietnamese Translation (Text only)
    -- Clean old translations if needed (optional but good for idempotency)
    DELETE FROM word_translations WHERE source_word_id = w_id AND target_word_id IS NULL;
    
    INSERT INTO word_translations (source_word_id, translation_text)
    VALUES (w_id, 'ảnh hưởng')
    ON CONFLICT (source_word_id, target_word_id) DO NOTHING;

END $$;
