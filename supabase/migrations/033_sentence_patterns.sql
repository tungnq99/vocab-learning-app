-- Migration 033: Sentence Patterns for Writing Practice
-- Description: Add sentence patterns/grammar structures for targeted writing practice

-- ============================================
-- 1. SENTENCE_PATTERNS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS sentence_patterns (
    pattern_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    language_id INT REFERENCES languages(language_id),
    pattern_name VARCHAR(100) NOT NULL,
    pattern_code VARCHAR(50) NOT NULL, -- e.g., 'simple_present', 'past_continuous'
    description TEXT NOT NULL,
    structure_formula VARCHAR(200), -- e.g., 'S + V + O', 'S + am/is/are + V-ing'
    difficulty_level INT CHECK (difficulty_level BETWEEN 1 AND 5),
    examples TEXT[], -- Array of example sentences
    usage_notes TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(language_id, pattern_code)
);

CREATE INDEX IF NOT EXISTS idx_sentence_patterns_language ON sentence_patterns(language_id);
CREATE INDEX IF NOT EXISTS idx_sentence_patterns_difficulty ON sentence_patterns(difficulty_level);
CREATE INDEX IF NOT EXISTS idx_sentence_patterns_code ON sentence_patterns(pattern_code);

-- ============================================
-- 2. Add pattern_id to writing_exercises
-- ============================================
ALTER TABLE writing_exercises 
ADD COLUMN IF NOT EXISTS pattern_id UUID REFERENCES sentence_patterns(pattern_id);

CREATE INDEX IF NOT EXISTS idx_writing_exercises_pattern ON writing_exercises(pattern_id);

-- ============================================
-- SEED DATA: English Sentence Patterns
-- ============================================

-- Level 1: Basic Patterns
INSERT INTO sentence_patterns (
    language_id, pattern_name, pattern_code, description, structure_formula, 
    difficulty_level, examples, usage_notes
) VALUES
(
    1, -- English
    'Simple Present',
    'simple_present',
    'Used for habits, routines, facts, and general truths',
    'S + V(s/es) + O',
    1,
    ARRAY[
        'I eat breakfast every morning.',
        'She works at a hospital.',
        'They play soccer on weekends.',
        'The sun rises in the east.'
    ],
    'Add -s/-es for third person singular (he, she, it). Use for daily routines and facts.'
),
(
    1,
    'Present Continuous',
    'present_continuous',
    'Used for actions happening now or temporary situations',
    'S + am/is/are + V-ing',
    1,
    ARRAY[
        'I am studying English now.',
        'She is cooking dinner.',
        'They are watching TV.',
        'He is working on a project this week.'
    ],
    'Use for actions in progress right now or temporary situations.'
),
(
    1,
    'Simple Past',
    'simple_past',
    'Used for completed actions in the past',
    'S + V-ed/V2 + O',
    2,
    ARRAY[
        'I visited Paris last year.',
        'She finished her homework yesterday.',
        'They went to the beach last weekend.',
        'He studied hard for the exam.'
    ],
    'Regular verbs add -ed. Irregular verbs have special forms (go-went, eat-ate).'
),
(
    1,
    'Past Continuous',
    'past_continuous',
    'Used for actions in progress at a specific time in the past',
    'S + was/were + V-ing',
    2,
    ARRAY[
        'I was sleeping when you called.',
        'She was reading a book at 8 PM.',
        'They were playing games all afternoon.',
        'He was working while I was cooking.'
    ],
    'Often used with "when" or "while" to show interrupted actions.'
);

-- Level 2: Intermediate Patterns
INSERT INTO sentence_patterns (
    language_id, pattern_name, pattern_code, description, structure_formula,
    difficulty_level, examples, usage_notes
) VALUES
(
    1,
    'Present Perfect',
    'present_perfect',
    'Used for past actions with present relevance or unspecified time',
    'S + have/has + V3/V-ed',
    3,
    ARRAY[
        'I have lived here for 5 years.',
        'She has visited Japan twice.',
        'They have finished their work.',
        'He has never eaten sushi.'
    ],
    'Use with "for", "since", "already", "yet", "never", "ever". Connects past to present.'
),
(
    1,
    'Simple Future (will)',
    'simple_future_will',
    'Used for predictions, promises, and spontaneous decisions',
    'S + will + V + O',
    2,
    ARRAY[
        'I will help you tomorrow.',
        'She will be a doctor someday.',
        'They will arrive at 6 PM.',
        'It will rain this afternoon.'
    ],
    'Use for predictions, promises, offers, and decisions made at the moment of speaking.'
),
(
    1,
    'Going to Future',
    'going_to_future',
    'Used for plans and intentions',
    'S + am/is/are + going to + V',
    2,
    ARRAY[
        'I am going to study abroad next year.',
        'She is going to buy a new car.',
        'They are going to visit us next month.',
        'He is going to start a business.'
    ],
    'Use for planned actions and intentions. Often shows evidence of future events.'
);

-- Level 3: Advanced Patterns
INSERT INTO sentence_patterns (
    language_id, pattern_name, pattern_code, description, structure_formula,
    difficulty_level, examples, usage_notes
) VALUES
(
    1,
    'First Conditional',
    'first_conditional',
    'Used for real possibilities in the future',
    'If + S + V(present), S + will + V',
    3,
    ARRAY[
        'If it rains, I will stay home.',
        'If she studies hard, she will pass the exam.',
        'If they arrive early, we will go to the park.',
        'If you help me, I will help you.'
    ],
    'Use for real and possible situations in the future. Condition is likely to happen.'
),
(
    1,
    'Second Conditional',
    'second_conditional',
    'Used for unreal or unlikely situations in present/future',
    'If + S + V-ed/V2, S + would + V',
    4,
    ARRAY[
        'If I had a million dollars, I would travel the world.',
        'If she were taller, she would play basketball.',
        'If they lived closer, we would visit them often.',
        'If I were you, I would accept the offer.'
    ],
    'Use for hypothetical or unlikely situations. Use "were" for all persons with "be".'
),
(
    1,
    'Passive Voice (Present)',
    'passive_present',
    'Used when the action is more important than who does it',
    'S + am/is/are + V3/V-ed',
    3,
    ARRAY[
        'English is spoken all over the world.',
        'The letters are delivered every day.',
        'This book is written by a famous author.',
        'The office is cleaned every morning.'
    ],
    'Use when the doer is unknown, unimportant, or obvious. Focus on the action/object.'
),
(
    1,
    'Passive Voice (Past)',
    'passive_past',
    'Used for past actions when focus is on the action, not the doer',
    'S + was/were + V3/V-ed',
    3,
    ARRAY[
        'The house was built in 1990.',
        'The letter was sent yesterday.',
        'The students were taught by a great teacher.',
        'The car was repaired last week.'
    ],
    'Use for completed past actions. Focus on what happened, not who did it.'
);

-- Level 4-5: Complex Patterns
INSERT INTO sentence_patterns (
    language_id, pattern_name, pattern_code, description, structure_formula,
    difficulty_level, examples, usage_notes
) VALUES
(
    1,
    'Present Perfect Continuous',
    'present_perfect_continuous',
    'Used for actions that started in the past and continue to now',
    'S + have/has + been + V-ing',
    4,
    ARRAY[
        'I have been studying English for 3 years.',
        'She has been working here since 2020.',
        'They have been waiting for an hour.',
        'He has been playing tennis all morning.'
    ],
    'Emphasizes duration and continuity. Use with "for" and "since".'
),
(
    1,
    'Third Conditional',
    'third_conditional',
    'Used for unreal situations in the past (regrets, criticism)',
    'If + S + had + V3, S + would have + V3',
    5,
    ARRAY[
        'If I had studied harder, I would have passed the exam.',
        'If she had left earlier, she would have caught the train.',
        'If they had known, they would have come.',
        'If he had listened to me, he would have avoided the problem.'
    ],
    'Use for imagining different past outcomes. Expresses regret or criticism.'
),
(
    1,
    'Reported Speech (Statements)',
    'reported_speech',
    'Used to report what someone said',
    'S + said (that) + S + V (past form)',
    4,
    ARRAY[
        'She said that she was tired.',
        'He told me that he had finished the work.',
        'They said they would come tomorrow.',
        'She mentioned that she had seen the movie.'
    ],
    'Verb tenses shift back: present→past, past→past perfect, will→would.'
),
(
    1,
    'Relative Clauses (Defining)',
    'relative_clauses_defining',
    'Used to give essential information about a noun',
    'S + who/which/that + V + ...',
    4,
    ARRAY[
        'The man who lives next door is a doctor.',
        'The book that I bought yesterday is interesting.',
        'People who exercise regularly are healthier.',
        'The car which he drives is very expensive.'
    ],
    'Use "who" for people, "which" for things, "that" for both. No commas needed.'
);

-- ============================================
-- SEED DATA: Vietnamese Sentence Patterns
-- ============================================
INSERT INTO sentence_patterns (
    language_id, pattern_name, pattern_code, description, structure_formula,
    difficulty_level, examples, usage_notes
) VALUES
(
    2, -- Vietnamese
    'Câu đơn cơ bản',
    'simple_sentence_vn',
    'Câu đơn với chủ ngữ, động từ, và tân ngữ',
    'S + V + O',
    1,
    ARRAY[
        'Tôi ăn cơm.',
        'Cô ấy học tiếng Anh.',
        'Họ chơi bóng đá.',
        'Anh ấy đọc sách.'
    ],
    'Cấu trúc câu cơ bản nhất trong tiếng Việt.'
),
(
    2,
    'Câu với "đang"',
    'present_continuous_vn',
    'Diễn tả hành động đang diễn ra',
    'S + đang + V',
    1,
    ARRAY[
        'Tôi đang học bài.',
        'Cô ấy đang nấu ăn.',
        'Họ đang xem TV.',
        'Anh ấy đang làm việc.'
    ],
    'Dùng "đang" để chỉ hành động đang xảy ra tại thời điểm nói.'
),
(
    2,
    'Câu với "đã"',
    'past_tense_vn',
    'Diễn tả hành động đã hoàn thành trong quá khứ',
    'S + đã + V',
    2,
    ARRAY[
        'Tôi đã ăn sáng rồi.',
        'Cô ấy đã đi Hà Nội.',
        'Họ đã xem phim đó.',
        'Anh ấy đã học xong.'
    ],
    'Dùng "đã" để chỉ hành động đã hoàn thành.'
),
(
    2,
    'Câu với "sẽ"',
    'future_tense_vn',
    'Diễn tả hành động sẽ xảy ra trong tương lai',
    'S + sẽ + V',
    2,
    ARRAY[
        'Tôi sẽ đi du lịch tuần sau.',
        'Cô ấy sẽ tốt nghiệp năm sau.',
        'Họ sẽ đến vào 6 giờ.',
        'Anh ấy sẽ giúp bạn.'
    ],
    'Dùng "sẽ" để chỉ hành động trong tương lai.'
);

-- ============================================
-- UPDATE EXISTING EXERCISES with patterns
-- ============================================

-- Update "My Daily Routine" to use Simple Present
UPDATE writing_exercises 
SET pattern_id = (
    SELECT pattern_id FROM sentence_patterns 
    WHERE pattern_code = 'simple_present' AND language_id = 1
)
WHERE title = 'My Daily Routine';

-- Update "A Memorable Trip" to use Simple Past
UPDATE writing_exercises 
SET pattern_id = (
    SELECT pattern_id FROM sentence_patterns 
    WHERE pattern_code = 'simple_past' AND language_id = 1
)
WHERE title = 'A Memorable Trip';

-- Update "My Favorite Food" to use Simple Present
UPDATE writing_exercises 
SET pattern_id = (
    SELECT pattern_id FROM sentence_patterns 
    WHERE pattern_code = 'simple_present' AND language_id = 1
)
WHERE title = 'My Favorite Food';

-- Update Vietnamese exercise
UPDATE writing_exercises 
SET pattern_id = (
    SELECT pattern_id FROM sentence_patterns 
    WHERE pattern_code = 'simple_sentence_vn' AND language_id = 2
)
WHERE title = 'Ngày của tôi';

-- ============================================
-- ADD MORE EXERCISES for different patterns
-- ============================================

-- Present Continuous exercises
INSERT INTO writing_exercises (
    language_id, title, prompt, difficulty_level, min_words, max_words,
    target_words, hints, category, pattern_id
) VALUES
(
    1,
    'What Are You Doing Now?',
    'Describe what you and your family members are doing right now. Use present continuous tense.',
    1,
    50,
    100,
    ARRAY['watching', 'cooking', 'studying', 'playing', 'working'],
    'Use am/is/are + verb-ing. Describe actions happening at this moment.',
    'daily-life',
    (SELECT pattern_id FROM sentence_patterns WHERE pattern_code = 'simple_present' AND language_id = 1)
);

-- Future tense exercises
INSERT INTO writing_exercises (
    language_id, title, prompt, difficulty_level, min_words, max_words,
    target_words, hints, category, pattern_id
) VALUES
(
    1,
    'My Future Plans',
    'Write about your plans for next year. What will you do? What are you going to achieve?',
    2,
    100,
    150,
    ARRAY['will', 'going to', 'plan', 'future', 'achieve'],
    'Use "will" for predictions and "going to" for plans. Talk about your goals.',
    'future',
    (SELECT pattern_id FROM sentence_patterns WHERE pattern_code = 'simple_future_will' AND language_id = 1)
);

-- Present Perfect exercises
INSERT INTO writing_exercises (
    language_id, title, prompt, difficulty_level, min_words, max_words,
    target_words, hints, category, pattern_id
) VALUES
(
    1,
    'My Life Experiences',
    'Write about interesting things you have done in your life. Have you traveled? Have you learned new skills?',
    3,
    100,
    200,
    ARRAY['have been', 'have visited', 'have learned', 'have tried', 'experience'],
    'Use present perfect (have/has + past participle). Focus on experiences without specific time.',
    'experience',
    (SELECT pattern_id FROM sentence_patterns WHERE pattern_code = 'present_perfect' AND language_id = 1)
);

-- Conditional exercises
INSERT INTO writing_exercises (
    language_id, title, prompt, difficulty_level, min_words, max_words,
    target_words, hints, category, pattern_id
) VALUES
(
    1,
    'If I Win the Lottery',
    'Imagine you won the lottery. What would you do with the money? How would your life change?',
    4,
    150,
    250,
    ARRAY['would', 'could', 'if', 'imagine', 'change'],
    'Use second conditional (If + past, would + verb). This is an imaginary situation.',
    'imagination',
    (SELECT pattern_id FROM sentence_patterns WHERE pattern_code = 'second_conditional' AND language_id = 1)
);

-- Passive voice exercises
INSERT INTO writing_exercises (
    language_id, title, prompt, difficulty_level, min_words, max_words,
    target_words, hints, category, pattern_id
) VALUES
(
    1,
    'How Things Are Made',
    'Choose a product (like bread, cars, or phones) and describe how it is made. Use passive voice.',
    3,
    100,
    200,
    ARRAY['is made', 'is produced', 'is created', 'is used', 'process'],
    'Use passive voice (is/are + past participle). Focus on the process, not who does it.',
    'process',
    (SELECT pattern_id FROM sentence_patterns WHERE pattern_code = 'passive_present' AND language_id = 1)
);

-- Vietnamese exercises with patterns
INSERT INTO writing_exercises (
    language_id, title, prompt, difficulty_level, min_words, max_words,
    target_words, hints, category, pattern_id
) VALUES
(
    2,
    'Tôi đang làm gì?',
    'Mô tả những gì bạn và gia đình đang làm lúc này. Sử dụng "đang" trong câu.',
    1,
    50,
    100,
    ARRAY['đang', 'xem', 'nấu', 'học', 'chơi'],
    'Dùng "đang" trước động từ để chỉ hành động đang diễn ra.',
    'daily-life',
    (SELECT pattern_id FROM sentence_patterns WHERE pattern_code = 'present_continuous_vn' AND language_id = 2)
),
(
    2,
    'Kỳ nghỉ của tôi',
    'Kể về một kỳ nghỉ mà bạn đã trải qua. Bạn đã đi đâu? Đã làm gì?',
    2,
    100,
    150,
    ARRAY['đã', 'đi', 'thăm', 'ăn', 'vui'],
    'Sử dụng "đã" để kể về những việc đã xảy ra trong quá khứ.',
    'travel',
    (SELECT pattern_id FROM sentence_patterns WHERE pattern_code = 'past_tense_vn' AND language_id = 2)
),
(
    2,
    'Kế hoạch tương lai',
    'Viết về kế hoạch của bạn cho năm tới. Bạn sẽ làm gì?',
    2,
    100,
    150,
    ARRAY['sẽ', 'muốn', 'dự định', 'hy vọng', 'mục tiêu'],
    'Dùng "sẽ" để nói về tương lai. Chia sẻ mục tiêu và kế hoạch của bạn.',
    'future',
    (SELECT pattern_id FROM sentence_patterns WHERE pattern_code = 'future_tense_vn' AND language_id = 2)
);

-- ============================================
-- COMMENTS
-- ============================================
COMMENT ON TABLE sentence_patterns IS 'Grammar structures and sentence patterns for targeted writing practice';
COMMENT ON TABLE writing_exercises IS 'Writing exercises linked to specific sentence patterns for structured learning';
COMMENT ON COLUMN writing_exercises.pattern_id IS 'Links exercise to a specific grammar pattern/structure';
