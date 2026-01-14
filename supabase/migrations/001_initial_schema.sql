-- Migration: Create Initial Database Schema for Vocab Learning App
-- Created: 2026-01-08
-- Description: Creates all core tables for vocabulary learning application

-- ============================================
-- 1. LANGUAGES TABLE (Create first - no dependencies)
-- ============================================
CREATE TABLE IF NOT EXISTS languages (
    language_id SERIAL PRIMARY KEY,
    language_name VARCHAR(50) NOT NULL,
    iso_code VARCHAR(5) NOT NULL UNIQUE,
    flag_emoji VARCHAR(10),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert initial languages
INSERT INTO languages (language_name, iso_code, flag_emoji) VALUES
('English', 'en', '🇬🇧'),
('Vietnamese', 'vi', '🇻🇳'),
('Spanish', 'es', '🇪🇸'),
('French', 'fr', '🇫🇷'),
('German', 'de', '🇩🇪'),
('Japanese', 'ja', '🇯🇵'),
('Korean', 'ko', '🇰🇷'),
('Chinese', 'zh', '🇨🇳')
ON CONFLICT (iso_code) DO NOTHING;

-- ============================================
-- 2. USERS TABLE (Extends Supabase auth.users)
-- ============================================
CREATE TABLE IF NOT EXISTS users (
    user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    username VARCHAR(50) UNIQUE NOT NULL,
    full_name VARCHAR(100),
    avatar_url TEXT,
    native_language_id INT REFERENCES languages(language_id),
    learning_language_id INT REFERENCES languages(language_id),
    current_level INT DEFAULT 1,
    total_xp INT DEFAULT 0,
    current_streak INT DEFAULT 0,
    longest_streak INT DEFAULT 0,
    daily_goal INT DEFAULT 50,
    last_login_date TIMESTAMP,
    is_premium BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);
CREATE INDEX IF NOT EXISTS idx_users_level ON users(current_level);

-- ============================================
-- 3. WORDS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS words (
    word_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    text VARCHAR(100) NOT NULL,
    language_id INT REFERENCES languages(language_id),
    ipa_pronunciation VARCHAR(100),
    audio_url TEXT,
    part_of_speech VARCHAR(20),
    difficulty_level INT CHECK (difficulty_level BETWEEN 1 AND 5),
    frequency_rank INT,
    image_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(text, language_id)
);

CREATE INDEX IF NOT EXISTS idx_words_text ON words(text);
CREATE INDEX IF NOT EXISTS idx_words_language ON words(language_id);
CREATE INDEX IF NOT EXISTS idx_words_difficulty ON words(difficulty_level);

-- ============================================
-- 4. DEFINITIONS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS definitions (
    definition_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    word_id UUID REFERENCES words(word_id) ON DELETE CASCADE,
    definition_text TEXT NOT NULL,
    example_sentence TEXT,
    usage_note TEXT,
    source VARCHAR(100),
    display_order INT DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_definitions_word ON definitions(word_id);

-- ============================================
-- 5. WORD TRANSLATIONS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS word_translations (
    translation_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    source_word_id UUID REFERENCES words(word_id) ON DELETE CASCADE,
    target_word_id UUID REFERENCES words(word_id) ON DELETE CASCADE,
    translation_text VARCHAR(200),
    context VARCHAR(100),
    confidence_score DECIMAL(3,2) DEFAULT 1.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(source_word_id, target_word_id)
);

CREATE INDEX IF NOT EXISTS idx_translations_source ON word_translations(source_word_id);
CREATE INDEX IF NOT EXISTS idx_translations_target ON word_translations(target_word_id);

-- ============================================
-- 6. USER_WORDS TABLE (Critical for SRS)
-- ============================================
CREATE TABLE IF NOT EXISTS user_words (
    user_word_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(user_id) ON DELETE CASCADE,
    word_id UUID REFERENCES words(word_id) ON DELETE CASCADE,
    mastery_level INT DEFAULT 0 CHECK (mastery_level BETWEEN 0 AND 5),
    status VARCHAR(20) DEFAULT 'new',
    repetition_count INT DEFAULT 0,
    ease_factor DECIMAL(3,2) DEFAULT 2.50,
    interval_days INT DEFAULT 0,
    last_reviewed_at TIMESTAMP,
    next_review_at TIMESTAMP,
    correct_count INT DEFAULT 0,
    incorrect_count INT DEFAULT 0,
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, word_id)
);

CREATE INDEX IF NOT EXISTS idx_user_words_user ON user_words(user_id);
CREATE INDEX IF NOT EXISTS idx_user_words_next_review ON user_words(next_review_at);
CREATE INDEX IF NOT EXISTS idx_user_words_status ON user_words(status);
CREATE INDEX IF NOT EXISTS idx_user_words_mastery ON user_words(mastery_level);

-- ============================================
-- 7. LEARNING_LISTS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS learning_lists (
    list_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    list_name VARCHAR(200) NOT NULL,
    description TEXT,
    created_by_user_id UUID REFERENCES users(user_id),
    language_id INT REFERENCES languages(language_id),
    is_public BOOLEAN DEFAULT FALSE,
    is_official BOOLEAN DEFAULT FALSE,
    category VARCHAR(50),
    difficulty_level INT CHECK (difficulty_level BETWEEN 1 AND 5),
    thumbnail_url TEXT,
    word_count INT DEFAULT 0,
    subscriber_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_lists_creator ON learning_lists(created_by_user_id);
CREATE INDEX IF NOT EXISTS idx_lists_public ON learning_lists(is_public);
CREATE INDEX IF NOT EXISTS idx_lists_category ON learning_lists(category);

-- ============================================
-- 8. LIST_WORDS TABLE (Join table)
-- ============================================
CREATE TABLE IF NOT EXISTS list_words (
    list_word_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    list_id UUID REFERENCES learning_lists(list_id) ON DELETE CASCADE,
    word_id UUID REFERENCES words(word_id) ON DELETE CASCADE,
    order_in_list INT,
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(list_id, word_id)
);

CREATE INDEX IF NOT EXISTS idx_list_words_list ON list_words(list_id);
CREATE INDEX IF NOT EXISTS idx_list_words_word ON list_words(word_id);

-- ============================================
-- 9. USER_LISTS TABLE (User subscriptions)
-- ============================================
CREATE TABLE IF NOT EXISTS user_lists (
    user_list_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(user_id) ON DELETE CASCADE,
    list_id UUID REFERENCES learning_lists(list_id) ON DELETE CASCADE,
    progress_percentage DECIMAL(5,2) DEFAULT 0.00,
    words_mastered INT DEFAULT 0,
    subscribed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_studied_at TIMESTAMP,
    UNIQUE(user_id, list_id)
);

CREATE INDEX IF NOT EXISTS idx_user_lists_user ON user_lists(user_id);
CREATE INDEX IF NOT EXISTS idx_user_lists_list ON user_lists(list_id);

-- ============================================
-- 10. QUIZ_SESSIONS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS quiz_sessions (
    session_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(user_id) ON DELETE CASCADE,
    list_id UUID REFERENCES learning_lists(list_id),
    quiz_type VARCHAR(30) NOT NULL,
    total_questions INT NOT NULL,
    correct_answers INT DEFAULT 0,
    score DECIMAL(5,2),
    xp_earned INT DEFAULT 0,
    time_spent_seconds INT,
    started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP,
    is_completed BOOLEAN DEFAULT FALSE
);

CREATE INDEX IF NOT EXISTS idx_quiz_sessions_user ON quiz_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_quiz_sessions_completed ON quiz_sessions(is_completed);
CREATE INDEX IF NOT EXISTS idx_quiz_sessions_date ON quiz_sessions(started_at);

-- ============================================
-- 11. QUIZ_ANSWERS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS quiz_answers (
    answer_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id UUID REFERENCES quiz_sessions(session_id) ON DELETE CASCADE,
    word_id UUID REFERENCES words(word_id),
    question_text TEXT,
    user_answer TEXT,
    correct_answer TEXT,
    is_correct BOOLEAN NOT NULL,
    time_spent_seconds INT,
    answered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_quiz_answers_session ON quiz_answers(session_id);
CREATE INDEX IF NOT EXISTS idx_quiz_answers_word ON quiz_answers(word_id);

-- ============================================
-- 12. ACHIEVEMENT_TYPES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS achievement_types (
    achievement_type_id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    icon_url TEXT,
    badge_color VARCHAR(20),
    xp_reward INT DEFAULT 0,
    requirement_type VARCHAR(50),
    requirement_value INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample achievements
INSERT INTO achievement_types (name, description, icon_url, xp_reward, requirement_type, requirement_value) VALUES
('First Steps', 'Complete your first lesson', '🎉', 50, 'quiz_completed', 1),
('Week Warrior', '7-day streak', '🔥', 200, 'streak_days', 7),
('Month Master', '30-day streak', '🏆', 1000, 'streak_days', 30),
('Vocabulary Builder', 'Learn 100 words', '📚', 500, 'words_learned', 100),
('Perfect Score', 'Get 100% in a quiz', '⭐', 100, 'perfect_score', 1),
('Speed Learner', 'Complete 10 quizzes in a day', '⚡', 300, 'daily_quizzes', 10)
ON CONFLICT DO NOTHING;

-- ============================================
-- 13. USER_ACHIEVEMENTS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS user_achievements (
    user_achievement_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(user_id) ON DELETE CASCADE,
    achievement_type_id INT REFERENCES achievement_types(achievement_type_id),
    earned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, achievement_type_id)
);

CREATE INDEX IF NOT EXISTS idx_user_achievements_user ON user_achievements(user_id);

-- ============================================
-- 14. FRIENDSHIPS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS friendships (
    friendship_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(user_id) ON DELETE CASCADE,
    friend_id UUID REFERENCES users(user_id) ON DELETE CASCADE,
    status VARCHAR(20) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    accepted_at TIMESTAMP,
    CHECK (user_id != friend_id),
    UNIQUE(user_id, friend_id)
);

CREATE INDEX IF NOT EXISTS idx_friendships_user ON friendships(user_id);
CREATE INDEX IF NOT EXISTS idx_friendships_friend ON friendships(friend_id);
CREATE INDEX IF NOT EXISTS idx_friendships_status ON friendships(status);

-- ============================================
-- 15. DAILY_STATS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS daily_stats (
    stat_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(user_id) ON DELETE CASCADE,
    stat_date DATE NOT NULL,
    words_learned INT DEFAULT 0,
    words_reviewed INT DEFAULT 0,
    quizzes_completed INT DEFAULT 0,
    xp_earned INT DEFAULT 0,
    time_spent_seconds INT DEFAULT 0,
    accuracy_rate DECIMAL(5,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, stat_date)
);

CREATE INDEX IF NOT EXISTS idx_daily_stats_user ON daily_stats(user_id);
CREATE INDEX IF NOT EXISTS idx_daily_stats_date ON daily_stats(stat_date);

-- ============================================
-- MIGRATION COMPLETE
-- ============================================
-- Total tables created: 15
-- - 1 languages (with 8 initial languages)
-- - 2 users
-- - 3 words
-- - 4 definitions
-- - 5 word_translations
-- - 6 user_words (SRS core table)
-- - 7 learning_lists
-- - 8 list_words
-- - 9 user_lists
-- - 10 quiz_sessions
-- - 11 quiz_answers
-- - 12 achievement_types (with 6 sample achievements)
-- - 13 user_achievements
-- - 14 friendships
-- - 15 daily_stats
