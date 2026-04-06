-- Migration 038: Add Advanced Pattern exercises
-- Description: Passive Voice, Present Perfect Continuous, Reported Speech, Relative Clauses (80 exercises)

-- ============================================
-- Passive Voice Present (Level 3) - 20 exercises
-- ============================================

-- Translation exercises
INSERT INTO sentence_rewriting_exercises (
    pattern_id, exercise_type, source_language_id, source_sentence, target_sentence, hints, difficulty_level, order_index
)
SELECT 
    pattern_id, 'translation', 2, source, target, hint, 3, row_num
FROM (
    VALUES
        ('Tiếng Anh được nói trên toàn thế giới.', 'English is spoken all over the world.', 'Use is/are + past participle', 1),
        ('Thư được giao mỗi ngày.', 'The letters are delivered every day.', 'Use are + past participle', 2),
        ('Cuốn sách này được viết bởi một tác giả nổi tiếng.', 'This book is written by a famous author.', 'Use is + past participle + by', 3),
        ('Văn phòng được dọn dẹp mỗi sáng.', 'The office is cleaned every morning.', 'Use is + past participle', 4),
        ('Xe được sửa ở đây.', 'Cars are repaired here.', 'Use are + past participle', 5),
        ('Bữa ăn được nấu bởi đầu bếp.', 'The meals are cooked by the chef.', 'Use are + past participle + by', 6),
        ('Cửa được khóa vào ban đêm.', 'The door is locked at night.', 'Use is + past participle', 7),
        ('Học sinh được dạy bởi giáo viên giỏi.', 'Students are taught by good teachers.', 'Use are + past participle + by', 8),
        ('Sản phẩm được làm ở Việt Nam.', 'The products are made in Vietnam.', 'Use are + past participle', 9),
        ('Phòng được dọn dẹp hàng tuần.', 'The room is cleaned weekly.', 'Use is + past participle', 10)
) AS data(source, target, hint, row_num)
CROSS JOIN (SELECT pattern_id FROM sentence_patterns WHERE pattern_code = 'passive_present' AND language_id = 1) p;

-- Transformation exercises
INSERT INTO sentence_rewriting_exercises (
    pattern_id, exercise_type, source_language_id, source_sentence, target_sentence, hints, difficulty_level, order_index
)
SELECT 
    pattern_id, 'transformation', NULL, source, target, hint, 3, row_num + 10
FROM (
    VALUES
        ('People speak English everywhere.', 'English is spoken all over the world.', 'Change to passive voice', 11),
        ('They deliver the letters every day.', 'The letters are delivered every day.', 'Use are + past participle', 12),
        ('A famous author writes this book.', 'This book is written by a famous author.', 'Change to passive with by', 13),
        ('Someone cleans the office every morning.', 'The office is cleaned every morning.', 'Change to passive', 14),
        ('They repair cars here.', 'Cars are repaired here.', 'Use are + past participle', 15),
        ('The chef cooks the meals.', 'The meals are cooked by the chef.', 'Change to passive with by', 16),
        ('Someone locks the door at night.', 'The door is locked at night.', 'Change to passive', 17),
        ('Good teachers teach students.', 'Students are taught by good teachers.', 'Use are + past participle + by', 18),
        ('They make the products in Vietnam.', 'The products are made in Vietnam.', 'Change to passive', 19),
        ('Someone cleans the room weekly.', 'The room is cleaned weekly.', 'Use is + past participle', 20)
) AS data(source, target, hint, row_num)
CROSS JOIN (SELECT pattern_id FROM sentence_patterns WHERE pattern_code = 'passive_present' AND language_id = 1) p;

-- ============================================
-- Passive Voice Past (Level 3) - 20 exercises
-- ============================================

-- Translation exercises
INSERT INTO sentence_rewriting_exercises (
    pattern_id, exercise_type, source_language_id, source_sentence, target_sentence, hints, difficulty_level, order_index
)
SELECT 
    pattern_id, 'translation', 2, source, target, hint, 3, row_num
FROM (
    VALUES
        ('Ngôi nhà được xây năm 1990.', 'The house was built in 1990.', 'Use was/were + past participle', 1),
        ('Bức thư được gửi hôm qua.', 'The letter was sent yesterday.', 'Use was + past participle', 2),
        ('Học sinh được dạy bởi một giáo viên giỏi.', 'The students were taught by a great teacher.', 'Use were + past participle + by', 3),
        ('Chiếc xe được sửa tuần trước.', 'The car was repaired last week.', 'Use was + past participle', 4),
        ('Cuốn sách được viết năm 2020.', 'The book was written in 2020.', 'Use was + past participle', 5),
        ('Cửa sổ được đóng lại.', 'The windows were closed.', 'Use were + past participle', 6),
        ('Bữa tối được nấu bởi mẹ tôi.', 'Dinner was cooked by my mother.', 'Use was + past participle + by', 7),
        ('Các câu hỏi được trả lời.', 'The questions were answered.', 'Use were + past participle', 8),
        ('Bức tranh được vẽ bởi Picasso.', 'The painting was painted by Picasso.', 'Use was + past participle + by', 9),
        ('Công việc được hoàn thành đúng hạn.', 'The work was completed on time.', 'Use was + past participle', 10)
) AS data(source, target, hint, row_num)
CROSS JOIN (SELECT pattern_id FROM sentence_patterns WHERE pattern_code = 'passive_past' AND language_id = 1) p;

-- Transformation exercises
INSERT INTO sentence_rewriting_exercises (
    pattern_id, exercise_type, source_language_id, source_sentence, target_sentence, hints, difficulty_level, order_index
)
SELECT 
    pattern_id, 'transformation', NULL, source, target, hint, 3, row_num + 10
FROM (
    VALUES
        ('They built the house in 1990.', 'The house was built in 1990.', 'Change to passive past', 11),
        ('Someone sent the letter yesterday.', 'The letter was sent yesterday.', 'Use was + past participle', 12),
        ('A great teacher taught the students.', 'The students were taught by a great teacher.', 'Change to passive with by', 13),
        ('They repaired the car last week.', 'The car was repaired last week.', 'Use was + past participle', 14),
        ('Someone wrote the book in 2020.', 'The book was written in 2020.', 'Change to passive', 15),
        ('They closed the windows.', 'The windows were closed.', 'Use were + past participle', 16),
        ('My mother cooked dinner.', 'Dinner was cooked by my mother.', 'Change to passive with by', 17),
        ('Someone answered the questions.', 'The questions were answered.', 'Use were + past participle', 18),
        ('Picasso painted the painting.', 'The painting was painted by Picasso.', 'Change to passive with by', 19),
        ('They completed the work on time.', 'The work was completed on time.', 'Use was + past participle', 20)
) AS data(source, target, hint, row_num)
CROSS JOIN (SELECT pattern_id FROM sentence_patterns WHERE pattern_code = 'passive_past' AND language_id = 1) p;


-- ============================================
-- Present Perfect Continuous (Level 4) - 20 exercises
-- ============================================

-- Translation exercises
INSERT INTO sentence_rewriting_exercises (
    pattern_id, exercise_type, source_language_id, source_sentence, target_sentence, hints, difficulty_level, order_index
)
SELECT 
    pattern_id, 'translation', 2, source, target, hint, 4, row_num
FROM (
    VALUES
        ('Tôi đã học tiếng Anh được 3 năm.', 'I have been studying English for 3 years.', 'Use have/has been + verb-ing', 1),
        ('Cô ấy đã làm việc ở đây từ năm 2020.', 'She has been working here since 2020.', 'Use has been + verb-ing with since', 2),
        ('Họ đã chờ được một giờ.', 'They have been waiting for an hour.', 'Use have been + verb-ing with for', 3),
        ('Anh ấy đã chơi tennis cả buổi sáng.', 'He has been playing tennis all morning.', 'Use has been + verb-ing', 4),
        ('Tôi đã sống ở đây từ tháng 1.', 'I have been living here since January.', 'Use have been + verb-ing with since', 5),
        ('Cô ấy đã đọc sách được 2 giờ.', 'She has been reading for 2 hours.', 'Use has been + verb-ing with for', 6),
        ('Chúng tôi đã luyện tập cả tuần.', 'We have been practicing all week.', 'Use have been + verb-ing', 7),
        ('Anh ấy đã chạy được 30 phút.', 'He has been running for 30 minutes.', 'Use has been + verb-ing with for', 8),
        ('Tôi đã học từ sáng.', 'I have been studying since morning.', 'Use have been + verb-ing with since', 9),
        ('Họ đã xây nhà được 6 tháng.', 'They have been building the house for 6 months.', 'Use have been + verb-ing with for', 10)
) AS data(source, target, hint, row_num)
CROSS JOIN (SELECT pattern_id FROM sentence_patterns WHERE pattern_code = 'present_perfect_continuous' AND language_id = 1) p;

-- Transformation exercises
INSERT INTO sentence_rewriting_exercises (
    pattern_id, exercise_type, source_language_id, source_sentence, target_sentence, hints, difficulty_level, order_index
)
SELECT 
    pattern_id, 'transformation', NULL, source, target, hint, 4, row_num + 10
FROM (
    VALUES
        ('I study English for 3 years.', 'I have been studying English for 3 years.', 'Change to present perfect continuous', 11),
        ('She works here since 2020.', 'She has been working here since 2020.', 'Use has been + verb-ing', 12),
        ('They wait for an hour.', 'They have been waiting for an hour.', 'Change to present perfect continuous', 13),
        ('He plays tennis all morning.', 'He has been playing tennis all morning.', 'Use has been + verb-ing', 14),
        ('I live here since January.', 'I have been living here since January.', 'Change to present perfect continuous', 15),
        ('She reads for 2 hours.', 'She has been reading for 2 hours.', 'Use has been + verb-ing', 16),
        ('We practice all week.', 'We have been practicing all week.', 'Change to present perfect continuous', 17),
        ('He runs for 30 minutes.', 'He has been running for 30 minutes.', 'Use has been + verb-ing', 18),
        ('I study since morning.', 'I have been studying since morning.', 'Change to present perfect continuous', 19),
        ('They build the house for 6 months.', 'They have been building the house for 6 months.', 'Use have been + verb-ing', 20)
) AS data(source, target, hint, row_num)
CROSS JOIN (SELECT pattern_id FROM sentence_patterns WHERE pattern_code = 'present_perfect_continuous' AND language_id = 1) p;

-- ============================================
-- Reported Speech (Level 4) - 20 exercises
-- ============================================

-- Translation exercises
INSERT INTO sentence_rewriting_exercises (
    pattern_id, exercise_type, source_language_id, source_sentence, target_sentence, hints, difficulty_level, order_index
)
SELECT 
    pattern_id, 'translation', 2, source, target, hint, 4, row_num
FROM (
    VALUES
        ('Cô ấy nói rằng cô ấy mệt.', 'She said that she was tired.', 'Use said + past tense', 1),
        ('Anh ấy nói với tôi rằng anh ấy đã hoàn thành công việc.', 'He told me that he had finished the work.', 'Use told + past perfect', 2),
        ('Họ nói họ sẽ đến ngày mai.', 'They said they would come tomorrow.', 'Change will to would', 3),
        ('Cô ấy đề cập rằng cô ấy đã xem bộ phim.', 'She mentioned that she had seen the movie.', 'Use mentioned + past perfect', 4),
        ('Anh ấy nói anh ấy đang học.', 'He said he was studying.', 'Change present continuous to past continuous', 5),
        ('Cô ấy nói cô ấy sống ở Hà Nội.', 'She said she lived in Hanoi.', 'Change present to past', 6),
        ('Họ nói họ có thể giúp.', 'They said they could help.', 'Change can to could', 7),
        ('Anh ấy nói với tôi anh ấy sẽ gọi.', 'He told me he would call.', 'Change will to would', 8),
        ('Cô ấy nói cô ấy thích cà phê.', 'She said she liked coffee.', 'Change present to past', 9),
        ('Họ nói họ đã đi Paris.', 'They said they had been to Paris.', 'Use past perfect', 10)
) AS data(source, target, hint, row_num)
CROSS JOIN (SELECT pattern_id FROM sentence_patterns WHERE pattern_code = 'reported_speech' AND language_id = 1) p;

-- Transformation exercises
INSERT INTO sentence_rewriting_exercises (
    pattern_id, exercise_type, source_language_id, source_sentence, target_sentence, hints, difficulty_level, order_index
)
SELECT 
    pattern_id, 'transformation', NULL, source, target, hint, 4, row_num + 10
FROM (
    VALUES
        ('I am tired, she said.', 'She said that she was tired.', 'Change to reported speech', 11),
        ('I have finished the work, he told me.', 'He told me that he had finished the work.', 'Change present perfect to past perfect', 12),
        ('We will come tomorrow, they said.', 'They said they would come tomorrow.', 'Change will to would', 13),
        ('I have seen the movie, she mentioned.', 'She mentioned that she had seen the movie.', 'Change to reported speech', 14),
        ('I am studying, he said.', 'He said he was studying.', 'Change present continuous to past continuous', 15),
        ('I live in Hanoi, she said.', 'She said she lived in Hanoi.', 'Change present to past', 16),
        ('We can help, they said.', 'They said they could help.', 'Change can to could', 17),
        ('I will call, he told me.', 'He told me he would call.', 'Change will to would', 18),
        ('I like coffee, she said.', 'She said she liked coffee.', 'Change present to past', 19),
        ('We have been to Paris, they said.', 'They said they had been to Paris.', 'Change to past perfect', 20)
) AS data(source, target, hint, row_num)
CROSS JOIN (SELECT pattern_id FROM sentence_patterns WHERE pattern_code = 'reported_speech' AND language_id = 1) p;

-- ============================================
-- Relative Clauses (Level 4) - 20 exercises
-- ============================================

-- Translation exercises
INSERT INTO sentence_rewriting_exercises (
    pattern_id, exercise_type, source_language_id, source_sentence, target_sentence, hints, difficulty_level, order_index
)
SELECT 
    pattern_id, 'translation', 2, source, target, hint, 4, row_num
FROM (
    VALUES
        ('Người đàn ông sống bên cạnh là bác sĩ.', 'The man who lives next door is a doctor.', 'Use who for people', 1),
        ('Cuốn sách tôi mua hôm qua rất thú vị.', 'The book that I bought yesterday is interesting.', 'Use that for things', 2),
        ('Những người tập thể dục thường xuyên khỏe mạnh hơn.', 'People who exercise regularly are healthier.', 'Use who for people', 3),
        ('Chiếc xe anh ấy lái rất đắt.', 'The car which he drives is very expensive.', 'Use which for things', 4),
        ('Cô gái đang nói chuyện với Tom là em gái tôi.', 'The girl who is talking to Tom is my sister.', 'Use who for people', 5),
        ('Bộ phim chúng tôi xem rất hay.', 'The movie that we watched was great.', 'Use that for things', 6),
        ('Nhà hàng phục vụ đồ ăn Ý rất ngon.', 'The restaurant which serves Italian food is delicious.', 'Use which for things', 7),
        ('Học sinh học chăm chỉ sẽ thành công.', 'Students who study hard will succeed.', 'Use who for people', 8),
        ('Chiếc điện thoại tôi mất rất đắt.', 'The phone that I lost was expensive.', 'Use that for things', 9),
        ('Người phụ nữ làm việc ở đây là giáo viên.', 'The woman who works here is a teacher.', 'Use who for people', 10)
) AS data(source, target, hint, row_num)
CROSS JOIN (SELECT pattern_id FROM sentence_patterns WHERE pattern_code = 'relative_clauses_defining' AND language_id = 1) p;

-- Transformation exercises
INSERT INTO sentence_rewriting_exercises (
    pattern_id, exercise_type, source_language_id, source_sentence, target_sentence, hints, difficulty_level, order_index
)
SELECT 
    pattern_id, 'transformation', NULL, source, target, hint, 4, row_num + 10
FROM (
    VALUES
        ('The man lives next door. He is a doctor.', 'The man who lives next door is a doctor.', 'Combine with who', 11),
        ('I bought a book yesterday. It is interesting.', 'The book that I bought yesterday is interesting.', 'Combine with that', 12),
        ('People exercise regularly. They are healthier.', 'People who exercise regularly are healthier.', 'Use who to combine', 13),
        ('He drives a car. It is very expensive.', 'The car which he drives is very expensive.', 'Combine with which', 14),
        ('The girl is talking to Tom. She is my sister.', 'The girl who is talking to Tom is my sister.', 'Use who to combine', 15),
        ('We watched a movie. It was great.', 'The movie that we watched was great.', 'Combine with that', 16),
        ('The restaurant serves Italian food. It is delicious.', 'The restaurant which serves Italian food is delicious.', 'Use which to combine', 17),
        ('Students study hard. They will succeed.', 'Students who study hard will succeed.', 'Combine with who', 18),
        ('I lost my phone. It was expensive.', 'The phone that I lost was expensive.', 'Combine with that', 19),
        ('The woman works here. She is a teacher.', 'The woman who works here is a teacher.', 'Use who to combine', 20)
) AS data(source, target, hint, row_num)
CROSS JOIN (SELECT pattern_id FROM sentence_patterns WHERE pattern_code = 'relative_clauses_defining' AND language_id = 1) p;

-- ============================================
-- Final Summary
-- ============================================
COMMENT ON TABLE sentence_rewriting_exercises IS 'Complete set of 300 sentence rewriting exercises for 15 English grammar patterns';
