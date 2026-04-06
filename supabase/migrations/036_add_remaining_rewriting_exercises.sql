-- Migration 036: Add remaining sentence rewriting exercises
-- Description: Add exercises for 14 remaining patterns (280 exercises total)

-- ============================================
-- Present Continuous (Level 1) - 20 exercises
-- ============================================

-- Translation exercises
INSERT INTO sentence_rewriting_exercises (
    pattern_id, exercise_type, source_language_id, source_sentence, target_sentence, hints, difficulty_level, order_index
)
SELECT 
    pattern_id, 'translation', 2, source, target, hint, 1, row_num
FROM (
    VALUES
        ('Tôi đang học bài.', 'I am studying.', 'Use am/is/are + verb-ing', 1),
        ('Cô ấy đang nấu ăn.', 'She is cooking.', 'Use "is" for third person singular', 2),
        ('Họ đang xem TV.', 'They are watching TV.', 'Use "are" for plural', 3),
        ('Anh ấy đang làm việc.', 'He is working.', 'Use present continuous', 4),
        ('Tôi đang đọc sách.', 'I am reading a book.', 'Use am + verb-ing', 5),
        ('Cô ấy đang viết thư.', 'She is writing a letter.', 'Use is + verb-ing', 6),
        ('Chúng tôi đang ăn tối.', 'We are having dinner.', 'Use are + verb-ing', 7),
        ('Anh ấy đang nghe nhạc.', 'He is listening to music.', 'Use is + verb-ing', 8),
        ('Tôi đang chờ bạn.', 'I am waiting for you.', 'Use am + verb-ing', 9),
        ('Họ đang chơi game.', 'They are playing games.', 'Use are + verb-ing', 10)
) AS data(source, target, hint, row_num)
CROSS JOIN (SELECT pattern_id FROM sentence_patterns WHERE pattern_code = 'present_continuous' AND language_id = 1) p;

-- Transformation exercises
INSERT INTO sentence_rewriting_exercises (
    pattern_id, exercise_type, source_language_id, source_sentence, target_sentence, hints, difficulty_level, order_index
)
SELECT 
    pattern_id, 'transformation', NULL, source, target, hint, 1, row_num + 10
FROM (
    VALUES
        ('I study every day.', 'I am studying now.', 'Add am + verb-ing for current action', 11),
        ('She cooks dinner.', 'She is cooking dinner.', 'Change to present continuous', 12),
        ('They watch TV.', 'They are watching TV.', 'Add are + verb-ing', 13),
        ('He works hard.', 'He is working hard.', 'Change to present continuous', 14),
        ('I read books.', 'I am reading a book.', 'Change to present continuous', 15),
        ('She writes letters.', 'She is writing a letter.', 'Add is + verb-ing', 16),
        ('We eat dinner.', 'We are eating dinner.', 'Change to present continuous', 17),
        ('He listens to music.', 'He is listening to music.', 'Add is + verb-ing', 18),
        ('I wait for the bus.', 'I am waiting for the bus.', 'Change to present continuous', 19),
        ('They play games.', 'They are playing games.', 'Add are + verb-ing', 20)
) AS data(source, target, hint, row_num)
CROSS JOIN (SELECT pattern_id FROM sentence_patterns WHERE pattern_code = 'present_continuous' AND language_id = 1) p;

-- ============================================
-- Simple Past (Level 2) - 20 exercises
-- ============================================

-- Translation exercises
INSERT INTO sentence_rewriting_exercises (
    pattern_id, exercise_type, source_language_id, source_sentence, target_sentence, hints, difficulty_level, order_index
)
SELECT 
    pattern_id, 'translation', 2, source, target, hint, 2, row_num
FROM (
    VALUES
        ('Tôi đã đi Paris năm ngoái.', 'I visited Paris last year.', 'Use past simple for completed actions', 1),
        ('Cô ấy đã học bài tối qua.', 'She studied last night.', 'Add -ed for regular verbs', 2),
        ('Họ đã xem phim hôm qua.', 'They watched a movie yesterday.', 'Use past simple', 3),
        ('Anh ấy đã ăn sáng lúc 7 giờ.', 'He ate breakfast at 7 AM.', 'Irregular verb: eat -> ate', 4),
        ('Tôi đã mua một cuốn sách.', 'I bought a book.', 'Irregular verb: buy -> bought', 5),
        ('Cô ấy đã viết một bức thư.', 'She wrote a letter.', 'Irregular verb: write -> wrote', 6),
        ('Chúng tôi đã đi du lịch tuần trước.', 'We traveled last week.', 'Add -ed for regular verbs', 7),
        ('Anh ấy đã chơi bóng đá.', 'He played soccer.', 'Use past simple', 8),
        ('Tôi đã gặp bạn tôi.', 'I met my friend.', 'Irregular verb: meet -> met', 9),
        ('Họ đã làm bài tập.', 'They did their homework.', 'Irregular verb: do -> did', 10)
) AS data(source, target, hint, row_num)
CROSS JOIN (SELECT pattern_id FROM sentence_patterns WHERE pattern_code = 'simple_past' AND language_id = 1) p;

-- Transformation exercises
INSERT INTO sentence_rewriting_exercises (
    pattern_id, exercise_type, source_language_id, source_sentence, target_sentence, hints, difficulty_level, order_index
)
SELECT 
    pattern_id, 'transformation', NULL, source, target, hint, 2, row_num + 10
FROM (
    VALUES
        ('I visit Paris every year.', 'I visited Paris last year.', 'Change present to past', 11),
        ('She studies every night.', 'She studied last night.', 'Add -ed for past', 12),
        ('They watch movies.', 'They watched a movie.', 'Change to past simple', 13),
        ('He eats breakfast.', 'He ate breakfast.', 'Irregular: eat -> ate', 14),
        ('I buy books.', 'I bought a book.', 'Irregular: buy -> bought', 15),
        ('She writes letters.', 'She wrote a letter.', 'Irregular: write -> wrote', 16),
        ('We travel often.', 'We traveled last week.', 'Change to past', 17),
        ('He plays soccer.', 'He played soccer.', 'Add -ed for past', 18),
        ('I meet friends.', 'I met my friend.', 'Irregular: meet -> met', 19),
        ('They do homework.', 'They did their homework.', 'Irregular: do -> did', 20)
) AS data(source, target, hint, row_num)
CROSS JOIN (SELECT pattern_id FROM sentence_patterns WHERE pattern_code = 'simple_past' AND language_id = 1) p;


-- ============================================
-- Past Continuous (Level 2) - 20 exercises
-- ============================================

-- Translation exercises
INSERT INTO sentence_rewriting_exercises (
    pattern_id, exercise_type, source_language_id, source_sentence, target_sentence, hints, difficulty_level, order_index
)
SELECT 
    pattern_id, 'translation', 2, source, target, hint, 2, row_num
FROM (
    VALUES
        ('Tôi đang ngủ khi bạn gọi.', 'I was sleeping when you called.', 'Use was/were + verb-ing', 1),
        ('Cô ấy đang đọc sách lúc 8 giờ tối.', 'She was reading a book at 8 PM.', 'Use was for singular', 2),
        ('Họ đang chơi game cả buổi chiều.', 'They were playing games all afternoon.', 'Use were for plural', 3),
        ('Anh ấy đang làm việc khi tôi đến.', 'He was working when I arrived.', 'Use past continuous', 4),
        ('Tôi đang học bài lúc đó.', 'I was studying at that time.', 'Use was + verb-ing', 5),
        ('Cô ấy đang nấu ăn khi điện thoại reo.', 'She was cooking when the phone rang.', 'Use was + verb-ing', 6),
        ('Chúng tôi đang xem TV lúc 9 giờ.', 'We were watching TV at 9 PM.', 'Use were + verb-ing', 7),
        ('Anh ấy đang lái xe khi trời mưa.', 'He was driving when it started raining.', 'Use was + verb-ing', 8),
        ('Tôi đang chờ xe buýt lúc đó.', 'I was waiting for the bus then.', 'Use was + verb-ing', 9),
        ('Họ đang ăn tối khi tôi gọi.', 'They were having dinner when I called.', 'Use were + verb-ing', 10)
) AS data(source, target, hint, row_num)
CROSS JOIN (SELECT pattern_id FROM sentence_patterns WHERE pattern_code = 'past_continuous' AND language_id = 1) p;

-- Transformation exercises
INSERT INTO sentence_rewriting_exercises (
    pattern_id, exercise_type, source_language_id, source_sentence, target_sentence, hints, difficulty_level, order_index
)
SELECT 
    pattern_id, 'transformation', NULL, source, target, hint, 2, row_num + 10
FROM (
    VALUES
        ('I slept when you called.', 'I was sleeping when you called.', 'Change to past continuous', 11),
        ('She read a book at 8 PM.', 'She was reading a book at 8 PM.', 'Add was + verb-ing', 12),
        ('They played games all afternoon.', 'They were playing games all afternoon.', 'Change to past continuous', 13),
        ('He worked when I arrived.', 'He was working when I arrived.', 'Add was + verb-ing', 14),
        ('I studied at that time.', 'I was studying at that time.', 'Change to past continuous', 15),
        ('She cooked when the phone rang.', 'She was cooking when the phone rang.', 'Add was + verb-ing', 16),
        ('We watched TV at 9 PM.', 'We were watching TV at 9 PM.', 'Change to past continuous', 17),
        ('He drove when it rained.', 'He was driving when it started raining.', 'Add was + verb-ing', 18),
        ('I waited for the bus.', 'I was waiting for the bus.', 'Change to past continuous', 19),
        ('They had dinner when I called.', 'They were having dinner when I called.', 'Add were + verb-ing', 20)
) AS data(source, target, hint, row_num)
CROSS JOIN (SELECT pattern_id FROM sentence_patterns WHERE pattern_code = 'past_continuous' AND language_id = 1) p;

-- ============================================
-- Present Perfect (Level 3) - 20 exercises
-- ============================================

-- Translation exercises
INSERT INTO sentence_rewriting_exercises (
    pattern_id, exercise_type, source_language_id, source_sentence, target_sentence, hints, difficulty_level, order_index
)
SELECT 
    pattern_id, 'translation', 2, source, target, hint, 3, row_num
FROM (
    VALUES
        ('Tôi đã sống ở đây 5 năm.', 'I have lived here for 5 years.', 'Use have/has + past participle', 1),
        ('Cô ấy đã đi Nhật 2 lần.', 'She has visited Japan twice.', 'Use has for third person', 2),
        ('Họ đã hoàn thành công việc.', 'They have finished their work.', 'Use have + past participle', 3),
        ('Anh ấy chưa bao giờ ăn sushi.', 'He has never eaten sushi.', 'Use has never + past participle', 4),
        ('Tôi đã học tiếng Anh từ năm 2020.', 'I have studied English since 2020.', 'Use have + past participle with since', 5),
        ('Cô ấy đã đọc cuốn sách này rồi.', 'She has already read this book.', 'Use has already + past participle', 6),
        ('Chúng tôi đã gặp nhau nhiều lần.', 'We have met many times.', 'Use have + past participle', 7),
        ('Anh ấy đã làm việc ở đây 3 năm.', 'He has worked here for 3 years.', 'Use has + past participle with for', 8),
        ('Tôi đã xem bộ phim đó rồi.', 'I have seen that movie.', 'Use have + past participle', 9),
        ('Họ chưa đến.', 'They have not arrived yet.', 'Use have not + past participle with yet', 10)
) AS data(source, target, hint, row_num)
CROSS JOIN (SELECT pattern_id FROM sentence_patterns WHERE pattern_code = 'present_perfect' AND language_id = 1) p;

-- Transformation exercises
INSERT INTO sentence_rewriting_exercises (
    pattern_id, exercise_type, source_language_id, source_sentence, target_sentence, hints, difficulty_level, order_index
)
SELECT 
    pattern_id, 'transformation', NULL, source, target, hint, 3, row_num + 10
FROM (
    VALUES
        ('I lived here for 5 years.', 'I have lived here for 5 years.', 'Change past to present perfect', 11),
        ('She visited Japan twice.', 'She has visited Japan twice.', 'Add has + past participle', 12),
        ('They finished their work.', 'They have finished their work.', 'Change to present perfect', 13),
        ('He never ate sushi.', 'He has never eaten sushi.', 'Add has never + past participle', 14),
        ('I studied English since 2020.', 'I have studied English since 2020.', 'Change to present perfect', 15),
        ('She read this book.', 'She has already read this book.', 'Add has already', 16),
        ('We met many times.', 'We have met many times.', 'Change to present perfect', 17),
        ('He worked here for 3 years.', 'He has worked here for 3 years.', 'Add has + past participle', 18),
        ('I saw that movie.', 'I have seen that movie.', 'Change to present perfect', 19),
        ('They did not arrive.', 'They have not arrived yet.', 'Change to present perfect negative', 20)
) AS data(source, target, hint, row_num)
CROSS JOIN (SELECT pattern_id FROM sentence_patterns WHERE pattern_code = 'present_perfect' AND language_id = 1) p;
