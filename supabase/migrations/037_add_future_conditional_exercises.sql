-- Migration 037: Add Future and Conditional exercises
-- Description: Simple Future, Going to Future, and 3 Conditionals (100 exercises)

-- ============================================
-- Simple Future will (Level 2) - 20 exercises
-- ============================================

-- Translation exercises
INSERT INTO sentence_rewriting_exercises (
    pattern_id, exercise_type, source_language_id, source_sentence, target_sentence, hints, difficulty_level, order_index
)
SELECT 
    pattern_id, 'translation', 2, source, target, hint, 2, row_num
FROM (
    VALUES
        ('Tôi sẽ giúp bạn ngày mai.', 'I will help you tomorrow.', 'Use will + base verb', 1),
        ('Cô ấy sẽ trở thành bác sĩ.', 'She will be a doctor someday.', 'Use will + be', 2),
        ('Họ sẽ đến lúc 6 giờ chiều.', 'They will arrive at 6 PM.', 'Use will + base verb', 3),
        ('Trời sẽ mưa chiều nay.', 'It will rain this afternoon.', 'Use will for predictions', 4),
        ('Tôi sẽ gọi cho bạn sau.', 'I will call you later.', 'Use will + base verb', 5),
        ('Cô ấy sẽ học chăm chỉ.', 'She will study hard.', 'Use will + base verb', 6),
        ('Chúng tôi sẽ đi du lịch năm sau.', 'We will travel next year.', 'Use will for future plans', 7),
        ('Anh ấy sẽ mua một chiếc xe mới.', 'He will buy a new car.', 'Use will + base verb', 8),
        ('Tôi sẽ hoàn thành nó sớm.', 'I will finish it soon.', 'Use will + base verb', 9),
        ('Họ sẽ thắng trận đấu.', 'They will win the game.', 'Use will for predictions', 10)
) AS data(source, target, hint, row_num)
CROSS JOIN (SELECT pattern_id FROM sentence_patterns WHERE pattern_code = 'simple_future_will' AND language_id = 1) p;

-- Transformation exercises
INSERT INTO sentence_rewriting_exercises (
    pattern_id, exercise_type, source_language_id, source_sentence, target_sentence, hints, difficulty_level, order_index
)
SELECT 
    pattern_id, 'transformation', NULL, source, target, hint, 2, row_num + 10
FROM (
    VALUES
        ('I help you every day.', 'I will help you tomorrow.', 'Change present to future with will', 11),
        ('She is a student.', 'She will be a doctor someday.', 'Add will + be', 12),
        ('They arrive at 6 PM.', 'They will arrive at 6 PM.', 'Add will before verb', 13),
        ('It rains often.', 'It will rain this afternoon.', 'Change to future', 14),
        ('I call you.', 'I will call you later.', 'Add will', 15),
        ('She studies hard.', 'She will study hard.', 'Change to future', 16),
        ('We travel every year.', 'We will travel next year.', 'Add will', 17),
        ('He buys cars.', 'He will buy a new car.', 'Change to future', 18),
        ('I finish it.', 'I will finish it soon.', 'Add will', 19),
        ('They win games.', 'They will win the game.', 'Change to future', 20)
) AS data(source, target, hint, row_num)
CROSS JOIN (SELECT pattern_id FROM sentence_patterns WHERE pattern_code = 'simple_future_will' AND language_id = 1) p;

-- ============================================
-- Going to Future (Level 2) - 20 exercises
-- ============================================

-- Translation exercises
INSERT INTO sentence_rewriting_exercises (
    pattern_id, exercise_type, source_language_id, source_sentence, target_sentence, hints, difficulty_level, order_index
)
SELECT 
    pattern_id, 'translation', 2, source, target, hint, 2, row_num
FROM (
    VALUES
        ('Tôi sẽ đi du học năm sau.', 'I am going to study abroad next year.', 'Use am/is/are going to + verb', 1),
        ('Cô ấy sẽ mua một chiếc xe mới.', 'She is going to buy a new car.', 'Use is going to for plans', 2),
        ('Họ sẽ đến thăm chúng tôi tháng sau.', 'They are going to visit us next month.', 'Use are going to', 3),
        ('Anh ấy sẽ khởi nghiệp.', 'He is going to start a business.', 'Use is going to', 4),
        ('Tôi sẽ học tiếng Nhật.', 'I am going to learn Japanese.', 'Use am going to', 5),
        ('Cô ấy sẽ chuyển nhà.', 'She is going to move house.', 'Use is going to', 6),
        ('Chúng tôi sẽ tổ chức tiệc.', 'We are going to have a party.', 'Use are going to', 7),
        ('Anh ấy sẽ thay đổi công việc.', 'He is going to change jobs.', 'Use is going to', 8),
        ('Tôi sẽ tập thể dục nhiều hơn.', 'I am going to exercise more.', 'Use am going to', 9),
        ('Họ sẽ kết hôn năm sau.', 'They are going to get married next year.', 'Use are going to', 10)
) AS data(source, target, hint, row_num)
CROSS JOIN (SELECT pattern_id FROM sentence_patterns WHERE pattern_code = 'going_to_future' AND language_id = 1) p;

-- Transformation exercises
INSERT INTO sentence_rewriting_exercises (
    pattern_id, exercise_type, source_language_id, source_sentence, target_sentence, hints, difficulty_level, order_index
)
SELECT 
    pattern_id, 'transformation', NULL, source, target, hint, 2, row_num + 10
FROM (
    VALUES
        ('I will study abroad.', 'I am going to study abroad next year.', 'Change will to going to', 11),
        ('She will buy a new car.', 'She is going to buy a new car.', 'Change will to is going to', 12),
        ('They will visit us.', 'They are going to visit us next month.', 'Change will to are going to', 13),
        ('He will start a business.', 'He is going to start a business.', 'Change will to is going to', 14),
        ('I will learn Japanese.', 'I am going to learn Japanese.', 'Change will to am going to', 15),
        ('She will move house.', 'She is going to move house.', 'Change will to is going to', 16),
        ('We will have a party.', 'We are going to have a party.', 'Change will to are going to', 17),
        ('He will change jobs.', 'He is going to change jobs.', 'Change will to is going to', 18),
        ('I will exercise more.', 'I am going to exercise more.', 'Change will to am going to', 19),
        ('They will get married.', 'They are going to get married next year.', 'Change will to are going to', 20)
) AS data(source, target, hint, row_num)
CROSS JOIN (SELECT pattern_id FROM sentence_patterns WHERE pattern_code = 'going_to_future' AND language_id = 1) p;


-- ============================================
-- First Conditional (Level 3) - 20 exercises
-- ============================================

-- Translation exercises
INSERT INTO sentence_rewriting_exercises (
    pattern_id, exercise_type, source_language_id, source_sentence, target_sentence, hints, difficulty_level, order_index
)
SELECT 
    pattern_id, 'translation', 2, source, target, hint, 3, row_num
FROM (
    VALUES
        ('Nếu trời mưa, tôi sẽ ở nhà.', 'If it rains, I will stay home.', 'Use if + present, will + verb', 1),
        ('Nếu cô ấy học chăm, cô ấy sẽ đậu kỳ thi.', 'If she studies hard, she will pass the exam.', 'Use first conditional', 2),
        ('Nếu họ đến sớm, chúng ta sẽ đi công viên.', 'If they arrive early, we will go to the park.', 'Use if + present, will + verb', 3),
        ('Nếu bạn giúp tôi, tôi sẽ giúp bạn.', 'If you help me, I will help you.', 'Use first conditional', 4),
        ('Nếu tôi có thời gian, tôi sẽ đến.', 'If I have time, I will come.', 'Use if + present, will + verb', 5),
        ('Nếu cô ấy gọi, tôi sẽ trả lời.', 'If she calls, I will answer.', 'Use first conditional', 6),
        ('Nếu chúng tôi thắng, chúng tôi sẽ ăn mừng.', 'If we win, we will celebrate.', 'Use if + present, will + verb', 7),
        ('Nếu anh ấy hỏi, tôi sẽ nói sự thật.', 'If he asks, I will tell the truth.', 'Use first conditional', 8),
        ('Nếu bạn cần giúp đỡ, hãy gọi tôi.', 'If you need help, call me.', 'Use if + present, imperative', 9),
        ('Nếu trời nắng, chúng ta sẽ đi biển.', 'If it is sunny, we will go to the beach.', 'Use first conditional', 10)
) AS data(source, target, hint, row_num)
CROSS JOIN (SELECT pattern_id FROM sentence_patterns WHERE pattern_code = 'first_conditional' AND language_id = 1) p;

-- Transformation exercises
INSERT INTO sentence_rewriting_exercises (
    pattern_id, exercise_type, source_language_id, source_sentence, target_sentence, hints, difficulty_level, order_index
)
SELECT 
    pattern_id, 'transformation', NULL, source, target, hint, 3, row_num + 10
FROM (
    VALUES
        ('It rains. I stay home.', 'If it rains, I will stay home.', 'Combine with if + will', 11),
        ('She studies hard. She passes.', 'If she studies hard, she will pass the exam.', 'Use first conditional', 12),
        ('They arrive early. We go to the park.', 'If they arrive early, we will go to the park.', 'Add if and will', 13),
        ('You help me. I help you.', 'If you help me, I will help you.', 'Use first conditional', 14),
        ('I have time. I come.', 'If I have time, I will come.', 'Add if and will', 15),
        ('She calls. I answer.', 'If she calls, I will answer.', 'Use first conditional', 16),
        ('We win. We celebrate.', 'If we win, we will celebrate.', 'Add if and will', 17),
        ('He asks. I tell the truth.', 'If he asks, I will tell the truth.', 'Use first conditional', 18),
        ('You need help. Call me.', 'If you need help, call me.', 'Add if clause', 19),
        ('It is sunny. We go to the beach.', 'If it is sunny, we will go to the beach.', 'Use first conditional', 20)
) AS data(source, target, hint, row_num)
CROSS JOIN (SELECT pattern_id FROM sentence_patterns WHERE pattern_code = 'first_conditional' AND language_id = 1) p;

-- ============================================
-- Second Conditional (Level 4) - 20 exercises
-- ============================================

-- Translation exercises
INSERT INTO sentence_rewriting_exercises (
    pattern_id, exercise_type, source_language_id, source_sentence, target_sentence, hints, difficulty_level, order_index
)
SELECT 
    pattern_id, 'translation', 2, source, target, hint, 4, row_num
FROM (
    VALUES
        ('Nếu tôi có một triệu đô, tôi sẽ đi du lịch thế giới.', 'If I had a million dollars, I would travel the world.', 'Use if + past, would + verb', 1),
        ('Nếu cô ấy cao hơn, cô ấy sẽ chơi bóng rổ.', 'If she were taller, she would play basketball.', 'Use were for all persons', 2),
        ('Nếu họ sống gần hơn, chúng tôi sẽ thăm họ thường xuyên.', 'If they lived closer, we would visit them often.', 'Use second conditional', 3),
        ('Nếu tôi là bạn, tôi sẽ chấp nhận lời đề nghị.', 'If I were you, I would accept the offer.', 'Use if I were you', 4),
        ('Nếu anh ấy có thời gian, anh ấy sẽ giúp chúng ta.', 'If he had time, he would help us.', 'Use if + past, would + verb', 5),
        ('Nếu tôi biết câu trả lời, tôi sẽ nói cho bạn.', 'If I knew the answer, I would tell you.', 'Use second conditional', 6),
        ('Nếu cô ấy học chăm hơn, cô ấy sẽ đậu.', 'If she studied harder, she would pass.', 'Use if + past, would + verb', 7),
        ('Nếu chúng tôi giàu, chúng tôi sẽ mua một ngôi nhà lớn.', 'If we were rich, we would buy a big house.', 'Use were for plural', 8),
        ('Nếu anh ấy nói tiếng Anh, anh ấy sẽ có công việc tốt hơn.', 'If he spoke English, he would get a better job.', 'Use second conditional', 9),
        ('Nếu tôi có xe, tôi sẽ đến thăm bạn.', 'If I had a car, I would visit you.', 'Use if + past, would + verb', 10)
) AS data(source, target, hint, row_num)
CROSS JOIN (SELECT pattern_id FROM sentence_patterns WHERE pattern_code = 'second_conditional' AND language_id = 1) p;

-- Transformation exercises
INSERT INTO sentence_rewriting_exercises (
    pattern_id, exercise_type, source_language_id, source_sentence, target_sentence, hints, difficulty_level, order_index
)
SELECT 
    pattern_id, 'transformation', NULL, source, target, hint, 4, row_num + 10
FROM (
    VALUES
        ('If I have money, I will travel.', 'If I had a million dollars, I would travel the world.', 'Change to second conditional', 11),
        ('If she is tall, she will play basketball.', 'If she were taller, she would play basketball.', 'Use were + would', 12),
        ('If they live close, we will visit them.', 'If they lived closer, we would visit them often.', 'Change to second conditional', 13),
        ('If I am you, I will accept.', 'If I were you, I would accept the offer.', 'Use if I were you', 14),
        ('If he has time, he will help us.', 'If he had time, he would help us.', 'Change to second conditional', 15),
        ('If I know the answer, I will tell you.', 'If I knew the answer, I would tell you.', 'Use past + would', 16),
        ('If she studies hard, she will pass.', 'If she studied harder, she would pass.', 'Change to second conditional', 17),
        ('If we are rich, we will buy a house.', 'If we were rich, we would buy a big house.', 'Use were + would', 18),
        ('If he speaks English, he will get a job.', 'If he spoke English, he would get a better job.', 'Change to second conditional', 19),
        ('If I have a car, I will visit you.', 'If I had a car, I would visit you.', 'Use past + would', 20)
) AS data(source, target, hint, row_num)
CROSS JOIN (SELECT pattern_id FROM sentence_patterns WHERE pattern_code = 'second_conditional' AND language_id = 1) p;

-- ============================================
-- Third Conditional (Level 5) - 20 exercises
-- ============================================

-- Translation exercises
INSERT INTO sentence_rewriting_exercises (
    pattern_id, exercise_type, source_language_id, source_sentence, target_sentence, hints, difficulty_level, order_index
)
SELECT 
    pattern_id, 'translation', 2, source, target, hint, 5, row_num
FROM (
    VALUES
        ('Nếu tôi học chăm hơn, tôi đã đậu kỳ thi.', 'If I had studied harder, I would have passed the exam.', 'Use if + had + V3, would have + V3', 1),
        ('Nếu cô ấy đi sớm hơn, cô ấy đã bắt kịp tàu.', 'If she had left earlier, she would have caught the train.', 'Use third conditional', 2),
        ('Nếu họ biết, họ đã đến.', 'If they had known, they would have come.', 'Use if + had + V3, would have + V3', 3),
        ('Nếu anh ấy nghe tôi, anh ấy đã tránh được vấn đề.', 'If he had listened to me, he would have avoided the problem.', 'Use third conditional', 4),
        ('Nếu tôi có tiền, tôi đã mua nó.', 'If I had had money, I would have bought it.', 'Use if + had had', 5),
        ('Nếu cô ấy gọi, tôi đã trả lời.', 'If she had called, I would have answered.', 'Use third conditional', 6),
        ('Nếu chúng tôi biết sự thật, chúng tôi đã nói cho bạn.', 'If we had known the truth, we would have told you.', 'Use if + had + V3, would have + V3', 7),
        ('Nếu anh ấy cố gắng hơn, anh ấy đã thành công.', 'If he had tried harder, he would have succeeded.', 'Use third conditional', 8),
        ('Nếu tôi thấy bạn, tôi đã chào bạn.', 'If I had seen you, I would have said hello.', 'Use if + had + V3, would have + V3', 9),
        ('Nếu họ đến sớm, họ đã gặp cô ấy.', 'If they had arrived early, they would have met her.', 'Use third conditional', 10)
) AS data(source, target, hint, row_num)
CROSS JOIN (SELECT pattern_id FROM sentence_patterns WHERE pattern_code = 'third_conditional' AND language_id = 1) p;

-- Transformation exercises
INSERT INTO sentence_rewriting_exercises (
    pattern_id, exercise_type, source_language_id, source_sentence, target_sentence, hints, difficulty_level, order_index
)
SELECT 
    pattern_id, 'transformation', NULL, source, target, hint, 5, row_num + 10
FROM (
    VALUES
        ('I did not study. I did not pass.', 'If I had studied harder, I would have passed the exam.', 'Use third conditional', 11),
        ('She did not leave early. She missed the train.', 'If she had left earlier, she would have caught the train.', 'Use if + had + V3, would have + V3', 12),
        ('They did not know. They did not come.', 'If they had known, they would have come.', 'Use third conditional', 13),
        ('He did not listen. He had problems.', 'If he had listened to me, he would have avoided the problem.', 'Use if + had + V3, would have + V3', 14),
        ('I did not have money. I did not buy it.', 'If I had had money, I would have bought it.', 'Use third conditional', 15),
        ('She did not call. I did not answer.', 'If she had called, I would have answered.', 'Use if + had + V3, would have + V3', 16),
        ('We did not know. We did not tell you.', 'If we had known the truth, we would have told you.', 'Use third conditional', 17),
        ('He did not try. He did not succeed.', 'If he had tried harder, he would have succeeded.', 'Use if + had + V3, would have + V3', 18),
        ('I did not see you. I did not say hello.', 'If I had seen you, I would have said hello.', 'Use third conditional', 19),
        ('They did not arrive early. They did not meet her.', 'If they had arrived early, they would have met her.', 'Use if + had + V3, would have + V3', 20)
) AS data(source, target, hint, row_num)
CROSS JOIN (SELECT pattern_id FROM sentence_patterns WHERE pattern_code = 'third_conditional' AND language_id = 1) p;
