-- Migration 030: Writing Practice Feature
-- Description: Tables for writing exercises and user submissions

-- ============================================
-- 1. WRITING_EXERCISES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS writing_exercises (
    exercise_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    language_id INT REFERENCES languages(language_id),
    title VARCHAR(200) NOT NULL,
    prompt TEXT NOT NULL,
    difficulty_level INT CHECK (difficulty_level BETWEEN 1 AND 5),
    min_words INT DEFAULT 50,
    max_words INT DEFAULT 200,
    target_words TEXT[], -- Array of vocabulary words to use
    hints TEXT,
    sample_answer TEXT,
    category VARCHAR(50),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_writing_exercises_language ON writing_exercises(language_id);
CREATE INDEX IF NOT EXISTS idx_writing_exercises_difficulty ON writing_exercises(difficulty_level);
CREATE INDEX IF NOT EXISTS idx_writing_exercises_category ON writing_exercises(category);

-- ============================================
-- 2. USER_WRITING_SUBMISSIONS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS user_writing_submissions (
    submission_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(user_id) ON DELETE CASCADE,
    exercise_id UUID REFERENCES writing_exercises(exercise_id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    word_count INT NOT NULL,
    time_spent_seconds INT,
    status VARCHAR(20) DEFAULT 'submitted', -- submitted, reviewed, revised
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_user_submissions_user ON user_writing_submissions(user_id);
CREATE INDEX IF NOT EXISTS idx_user_submissions_exercise ON user_writing_submissions(exercise_id);
CREATE INDEX IF NOT EXISTS idx_user_submissions_status ON user_writing_submissions(status);

-- ============================================
-- 3. WRITING_FEEDBACK TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS writing_feedback (
    feedback_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    submission_id UUID REFERENCES user_writing_submissions(submission_id) ON DELETE CASCADE,
    reviewer_id UUID REFERENCES users(user_id), -- NULL for AI feedback
    feedback_type VARCHAR(20) DEFAULT 'general', -- general, grammar, vocabulary, structure
    feedback_text TEXT NOT NULL,
    score INT CHECK (score BETWEEN 1 AND 5),
    is_ai_generated BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_writing_feedback_submission ON writing_feedback(submission_id);

-- ============================================
-- 4. WRITING_STATS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS writing_stats (
    stat_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(user_id) ON DELETE CASCADE,
    stat_date DATE NOT NULL,
    exercises_completed INT DEFAULT 0,
    total_words_written INT DEFAULT 0,
    avg_score DECIMAL(3,2),
    time_spent_seconds INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, stat_date)
);

CREATE INDEX IF NOT EXISTS idx_writing_stats_user ON writing_stats(user_id);
CREATE INDEX IF NOT EXISTS idx_writing_stats_date ON writing_stats(stat_date);

-- ============================================
-- SEED DATA: Sample Writing Exercises
-- ============================================
INSERT INTO writing_exercises (
    language_id, 
    title, 
    prompt, 
    difficulty_level, 
    min_words, 
    max_words,
    target_words,
    hints,
    category
) VALUES
(
    1, -- English
    'My Daily Routine',
    'Describe your typical day from morning to evening. What activities do you do? What time do you usually do them?',
    1,
    50,
    150,
    ARRAY['morning', 'breakfast', 'work', 'evening', 'dinner'],
    'Use time expressions like "in the morning", "at noon", "in the evening". Use present simple tense.',
    'daily-life'
),
(
    1, -- English
    'A Memorable Trip',
    'Write about a trip or vacation you remember well. Where did you go? What did you do? Why was it memorable?',
    2,
    100,
    200,
    ARRAY['travel', 'visit', 'experience', 'remember', 'enjoy'],
    'Use past tense. Describe your feelings and experiences.',
    'travel'
),
(
    1, -- English
    'My Favorite Food',
    'Describe your favorite food or dish. What is it? How does it taste? Why do you like it?',
    1,
    50,
    150,
    ARRAY['delicious', 'taste', 'favorite', 'cook', 'eat'],
    'Use descriptive adjectives. Explain your reasons.',
    'food'
),
(
    2, -- Vietnamese
    'Ngày của tôi',
    'Hãy mô tả một ngày thông thường của bạn. Bạn làm gì từ sáng đến tối?',
    1,
    50,
    150,
    ARRAY['buổi sáng', 'ăn sáng', 'làm việc', 'buổi tối', 'ăn tối'],
    'Sử dụng các từ chỉ thời gian. Dùng thì hiện tại.',
    'daily-life'
);

