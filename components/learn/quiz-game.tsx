'use client';

import { useState, useMemo } from 'react';
import { QuizQuestion } from '@/types/learn';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, Check, X } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

interface QuizGameProps {
    questions: QuizQuestion[];
    onComplete: (score: number) => void;
    userId: string; // For XP rewards
}

export function QuizGame({ questions, onComplete, userId }: QuizGameProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [isAnswered, setIsAnswered] = useState(false);

    const currentQuestion = questions[currentIndex];

    // Memoize to prevent unnecessary re-calculations
    const isCorrect = useMemo(
        () => selectedAnswer === currentQuestion?.correct_answer,
        [selectedAnswer, currentQuestion]
    );

    const handleAnswer = (answer: string) => {
        if (isAnswered) return;

        setSelectedAnswer(answer);
        setIsAnswered(true);

        const isCorrectAnswer = answer === currentQuestion.correct_answer;
        const newScore = isCorrectAnswer ? score + 1 : score;

        if (isCorrectAnswer) {
            setScore(newScore);

            // Award XP for correct answer (fire and forget)
            (async () => {
                try {
                    const supabase = createClient();
                    await supabase.rpc('add_xp', {
                        p_user_id: userId,
                        p_amount: 20,
                        p_activity_type: 'quiz'
                    });
                } catch (err) {
                    console.warn('Failed to add XP:', err);
                }
            })();
        }

        // Auto-advance after 1.5s
        setTimeout(() => {
            if (currentIndex < questions.length - 1) {
                setCurrentIndex(prev => prev + 1);
                setSelectedAnswer(null);
                setIsAnswered(false);
            } else {
                // Quiz complete - use computed score
                onComplete(newScore);
            }
        }, 1500);
    };

    const playAudio = () => {
        if (currentQuestion.audio_url) {
            new Audio(currentQuestion.audio_url).play().catch(() => {
                const u = new SpeechSynthesisUtterance(currentQuestion.question_word);
                u.lang = 'en-US';
                window.speechSynthesis.speak(u);
            });
        } else {
            const u = new SpeechSynthesisUtterance(currentQuestion.question_word);
            u.lang = 'en-US';
            window.speechSynthesis.speak(u);
        }
    };

    if (!currentQuestion) {
        return <div>Loading...</div>;
    }

    return (
        <div className="max-w-2xl mx-auto px-3 sm:px-4 pb-24">
            {/* Progress */}
            <div className="mb-4 sm:mb-6">
                <div className="flex justify-between text-xs sm:text-sm text-gray-500 mb-2">
                    <span>Question {currentIndex + 1} of {questions.length}</span>
                    <span>Score: {score}/{questions.length}</span>
                </div>
                <div className="w-full h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-indigo-500"
                        initial={{ width: 0 }}
                        animate={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
                        transition={{ duration: 0.3 }}
                    />
                </div>
            </div>

            {/* Question Card */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white dark:bg-gray-900 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-xl mb-4 sm:mb-6"
                >
                    {/* Image (if available) */}
                    {currentQuestion.image_url && (
                        <div className="mb-4 sm:mb-6 flex justify-center">
                            <img
                                src={currentQuestion.image_url}
                                alt="Visual hint"
                                className="w-24 h-24 sm:w-32 sm:h-32 object-cover rounded-xl sm:rounded-2xl"
                            />
                        </div>
                    )}

                    {/* Word */}
                    <div className="text-center mb-4 sm:mb-6">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-1 sm:mb-2">
                            {currentQuestion.question_word}
                        </h2>
                        {currentQuestion.question_ipa && (
                            <p className="text-base sm:text-lg md:text-xl text-gray-400 font-serif">
                                /{currentQuestion.question_ipa}/
                            </p>
                        )}
                    </div>

                    {/* Audio Button */}
                    <div className="flex justify-center mb-4 sm:mb-6">
                        <button
                            onClick={playAudio}
                            className="p-3 sm:p-4 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded-xl sm:rounded-2xl hover:bg-indigo-100 dark:hover:bg-indigo-900/40 transition-all hover:scale-105 active:scale-95"
                            aria-label="Play audio"
                        >
                            <Volume2 className="w-5 h-5 sm:w-6 sm:h-6" />
                        </button>
                    </div>

                    {/* Options Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-3 md:gap-4">
                        {currentQuestion.options.map((option, idx) => {
                            const isSelected = selectedAnswer === option;
                            const isCorrectOption = option === currentQuestion.correct_answer;
                            const showCorrect = isAnswered && isCorrectOption;
                            const showWrong = isAnswered && isSelected && !isCorrect;

                            return (
                                <motion.button
                                    key={idx}
                                    onClick={() => handleAnswer(option)}
                                    disabled={isAnswered}
                                    whileHover={!isAnswered ? { scale: 1.01 } : {}}
                                    whileTap={!isAnswered ? { scale: 0.99 } : {}}
                                    className={`
                                        relative p-3.5 sm:p-4 md:p-5 rounded-xl sm:rounded-2xl font-semibold text-sm sm:text-base md:text-lg transition-all text-left
                                        ${!isAnswered ? 'bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 border-2 border-gray-200 dark:border-gray-700' : ''}
                                        ${showCorrect ? 'bg-green-100 dark:bg-green-900/30 border-2 border-green-500 text-green-700 dark:text-green-400' : ''}
                                        ${showWrong ? 'bg-red-100 dark:bg-red-900/30 border-2 border-red-500 text-red-700 dark:text-red-400' : ''}
                                        ${!isAnswered ? 'cursor-pointer' : 'cursor-not-allowed'}
                                    `}
                                >
                                    <span className="block mb-0.5 text-xs sm:text-sm text-gray-400 font-normal">
                                        {String.fromCharCode(65 + idx)}
                                    </span>
                                    {option}

                                    {/* Checkmark or X */}
                                    {showCorrect && (
                                        <Check className="absolute top-2.5 sm:top-3 right-2.5 sm:right-3 w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
                                    )}
                                    {showWrong && (
                                        <X className="absolute top-2.5 sm:top-3 right-2.5 sm:right-3 w-5 h-5 sm:w-6 sm:h-6 text-red-600" />
                                    )}
                                </motion.button>
                            );
                        })}
                    </div>
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
