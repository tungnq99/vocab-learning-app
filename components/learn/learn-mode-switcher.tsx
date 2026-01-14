'use client';

import { useState } from 'react';
import { SessionManager } from '@/components/learn/session-manager';
import { BookOpen, Brain } from 'lucide-react';
import { QuizManager } from './quiz-manager';

export function LearnModeSwitcher({ userId, languageId, listId, mode, handleBack }: {
    userId: string;
    languageId: number;
    listId?: string;  // Optional list filter
    mode?: 'learn' | 'review'; // Optional mode filter
    handleBack?: () => void;
}) {
    const [viewMode, setViewMode] = useState<'flashcard' | 'quiz'>('flashcard');

    return (
        <div className="w-full">
            {/* Mode Switcher */}
            <div className="flex justify-center mb-8">
                <div className="inline-flex rounded-2xl bg-gray-100 dark:bg-gray-800 p-1">
                    <button
                        onClick={() => setViewMode('flashcard')}
                        className={`
                            flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all
                            ${viewMode === 'flashcard'
                                ? 'bg-white dark:bg-gray-900 text-indigo-600 dark:text-indigo-400 shadow-md'
                                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                            }
                        `}
                    >
                        <BookOpen className="w-5 h-5" />
                        <span className="hidden sm:inline">Flashcards</span>
                    </button>
                    <button
                        onClick={() => setViewMode('quiz')}
                        className={`
                            flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all
                            ${viewMode === 'quiz'
                                ? 'bg-white dark:bg-gray-900 text-indigo-600 dark:text-indigo-400 shadow-md'
                                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                            }
                        `}
                    >
                        <Brain className="w-5 h-5" />
                        <span className="hidden sm:inline">Quiz</span>
                    </button>
                </div>
            </div>

            {/* Mode Content */}
            <div className="w-full">
                {viewMode === 'flashcard' && (
                    <SessionManager userId={userId} languageId={languageId} listId={listId} mode={mode} handleBack={handleBack} />
                )}
                {viewMode === 'quiz' && (
                    <QuizManager userId={userId} languageId={languageId} listId={listId} />
                )}
            </div>
        </div>
    );
}
