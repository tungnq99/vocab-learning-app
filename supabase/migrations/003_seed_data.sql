-- Migration: Seed Initial Vocabulary Data
-- Description: Adds sample words, definitions, and translations for testing

-- NOTE: Used DO block to perform lookups for language_ids

DO $$
DECLARE
    en_id INT;
    vi_id INT;
    w_id UUID; -- temporary word id variable
    t_id UUID; -- temporary target word id variable
BEGIN
    -- Get Language IDs
    SELECT language_id INTO en_id FROM languages WHERE iso_code = 'en';
    SELECT language_id INTO vi_id FROM languages WHERE iso_code = 'vi';

    -- Check if languages exist
    IF en_id IS NULL OR vi_id IS NULL THEN
        RAISE NOTICE 'Languages not found. Please run initial schema migration first.';
        RETURN;
    END IF;

    -- =============================================
    -- WORD 1: Serendipity
    -- =============================================
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level, image_url)
    VALUES ('serendipity', en_id, '/ˌserənˈdɪpɪti/', 'noun', 4, 'https://images.unsplash.com/photo-1548625361-1b96a940428d?w=800')
    RETURNING word_id INTO w_id;

    INSERT INTO definitions (word_id, definition_text, example_sentence)
    VALUES (w_id, 'The occurrence and development of events by chance in a happy or beneficial way.', 'It was pure serendipity that we met at the coffee shop right before the rain started.');

    -- Translation (Vietnamse "sự tình cờ may mắn")
    INSERT INTO words (text, language_id, part_of_speech) VALUES ('sự tình cờ may mắn', vi_id, 'noun') RETURNING word_id INTO t_id;
    INSERT INTO word_translations (source_word_id, target_word_id, translation_text) VALUES (w_id, t_id, 'sự tình cờ may mắn');


    -- =============================================
    -- WORD 2: Ephemeral
    -- =============================================
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('ephemeral', en_id, '/əˈfemərəl/', 'adjective', 5)
    RETURNING word_id INTO w_id;

    INSERT INTO definitions (word_id, definition_text, example_sentence)
    VALUES (w_id, 'Lasting for a very short time.', 'Fashions are ephemeral, changing with every season.');

    -- Translation (Vietnamese "phù du/ngắn ngủi")
    INSERT INTO words (text, language_id, part_of_speech) VALUES ('phù du', vi_id, 'adjective') RETURNING word_id INTO t_id;
    INSERT INTO word_translations (source_word_id, target_word_id, translation_text) VALUES (w_id, t_id, 'phù du');


    -- =============================================
    -- WORD 3: Resilience
    -- =============================================
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('resilience', en_id, '/rɪˈzɪliəns/', 'noun', 3)
    RETURNING word_id INTO w_id;

    INSERT INTO definitions (word_id, definition_text, example_sentence)
    VALUES (w_id, 'The capacity to recover quickly from difficulties; toughness.', 'Her resilience helped her overcome the tragedy.');

    -- Translation
    INSERT INTO words (text, language_id, part_of_speech) VALUES ('khả năng phục hồi', vi_id, 'noun') RETURNING word_id INTO t_id;
    INSERT INTO word_translations (source_word_id, target_word_id, translation_text) VALUES (w_id, t_id, 'khả năng phục hồi');


    -- =============================================
    -- WORD 4: Eloquent
    -- =============================================
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('eloquent', en_id, '/ˈeləkwənt/', 'adjective', 4)
    RETURNING word_id INTO w_id;

    INSERT INTO definitions (word_id, definition_text, example_sentence)
    VALUES (w_id, 'Fluent or persuasive in speaking or writing.', 'The president gave an eloquent speech that moved the audience.');


    -- =============================================
    -- WORD 5: Technology
    -- =============================================
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('technology', en_id, '/tekˈnɒlədʒi/', 'noun', 2)
    RETURNING word_id INTO w_id;

    INSERT INTO definitions (word_id, definition_text, example_sentence)
    VALUES (w_id, 'The application of scientific knowledge for practical purposes.', 'Modern technology has changed how we communicate.');

     -- Translation
    INSERT INTO words (text, language_id, part_of_speech) VALUES ('công nghệ', vi_id, 'noun') RETURNING word_id INTO t_id;
    INSERT INTO word_translations (source_word_id, target_word_id, translation_text) VALUES (w_id, t_id, 'công nghệ');


    -- =============================================
    -- WORD 6: Innovation
    -- =============================================
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('innovation', en_id, '/ˌɪnəˈveɪʃn/', 'noun', 3)
    RETURNING word_id INTO w_id;

    INSERT INTO definitions (word_id, definition_text, example_sentence)
    VALUES (w_id, 'A new method, idea, product, or device.', 'Innovation is key to success in the tech industry.');
    
    -- Translation
    INSERT INTO words (text, language_id, part_of_speech) VALUES ('sự đổi mới', vi_id, 'noun') RETURNING word_id INTO t_id;
    INSERT INTO word_translations (source_word_id, target_word_id, translation_text) VALUES (w_id, t_id, 'sự đổi mới');

     -- =============================================
    -- WORD 7: Algorithm
    -- =============================================
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('algorithm', en_id, '/ˈælɡərɪðəm/', 'noun', 3)
    RETURNING word_id INTO w_id;

    INSERT INTO definitions (word_id, definition_text, example_sentence)
    VALUES (w_id, 'A process or set of rules to be followed in calculations.', 'The search engine uses a complex algorithm to rank websites.');
    
    -- Translation
    INSERT INTO words (text, language_id, part_of_speech) VALUES ('thuật toán', vi_id, 'noun') RETURNING word_id INTO t_id;
    INSERT INTO word_translations (source_word_id, target_word_id, translation_text) VALUES (w_id, t_id, 'thuật toán');

    -- =============================================
    -- WORD 8: Database
    -- =============================================
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('database', en_id, '/ˈdeɪtəbeɪs/', 'noun', 2)
    RETURNING word_id INTO w_id;

    INSERT INTO definitions (word_id, definition_text, example_sentence)
    VALUES (w_id, 'A structured set of data held in a computer.', 'We need to update the customer database.');

     -- Translation
    INSERT INTO words (text, language_id, part_of_speech) VALUES ('cơ sở dữ liệu', vi_id, 'noun') RETURNING word_id INTO t_id;
    INSERT INTO word_translations (source_word_id, target_word_id, translation_text) VALUES (w_id, t_id, 'cơ sở dữ liệu');

    -- =============================================
    -- WORD 9: Function
    -- =============================================
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('function', en_id, '/ˈfʌŋkʃn/', 'noun', 2)
    RETURNING word_id INTO w_id;

    INSERT INTO definitions (word_id, definition_text, example_sentence)
    VALUES (w_id, 'An activity or purpose natural to or intended for a person or thing.', 'The main function of this machine is to cut metal.');

    -- =============================================
    -- WORD 10: Variable
    -- =============================================
    INSERT INTO words (text, language_id, ipa_pronunciation, part_of_speech, difficulty_level)
    VALUES ('variable', en_id, '/ˈveəriəbl/', 'noun', 3)
    RETURNING word_id INTO w_id;

    INSERT INTO definitions (word_id, definition_text, example_sentence)
    VALUES (w_id, 'An element, feature, or factor that is liable to vary or change.', 'The weather is a variable we cannot control.');
    
     -- Translation
    INSERT INTO words (text, language_id, part_of_speech) VALUES ('biến số', vi_id, 'noun') RETURNING word_id INTO t_id;
    INSERT INTO word_translations (source_word_id, target_word_id, translation_text) VALUES (w_id, t_id, 'biến số');

EXCEPTION WHEN OTHERS THEN
    RAISE NOTICE 'Error seeding data: %', SQLERRM;
END $$;
