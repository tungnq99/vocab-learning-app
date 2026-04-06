'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { createClient } from '@/lib/supabase/client';
import { ExerciseList } from './exercise-list';
import { WritingEditor } from './writing-editor';
import { WritingHistory } from './writing-history';
import { RewritingContainer } from './rewriting-container';
import { RewritingHistory } from './rewriting-history';
import { Loader2, PenTool, History, BookOpen } from 'lucide-react';

type Tab = 'exercises' | 'editor' | 'history' | 'rewriting' | 'rewriting-history';

interface WritingContainerProps {
    userId: string;
    languageId: number;
}

export function WritingContainer({ userId, languageId }: WritingContainerProps) {
    const [activeTab, setActiveTab] = useState<Tab>('exercises');
    const [selectedExercise, setSelectedExercise] = useState<any>(null);
    const supabase = createClient();

    // Fetch exercises
    const { data: exercises, isLoading } = useQuery({
        queryKey: ['writing-exercises', languageId],
        queryFn: async () => {
            const { data, error } = await supabase.rpc('get_writing_exercises', {
                p_user_id: userId,
                p_language_id: languageId
            });
            if (error) throw error;
            return data;
        }
    });

    const handleSelectExercise = (exercise: any) => {
        setSelectedExercise(exercise);
        setActiveTab('editor');
    };

    const handleBackToList = () => {
        setSelectedExercise(null);
        setActiveTab('exercises');
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto p-4 md:p-8">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-3">
                    <PenTool className="w-8 h-8 text-indigo-600" />
                    Luyện Viết
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                    Improve your writing skills with guided exercises
                </p>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 mb-6 border-b border-gray-200 dark:border-gray-800 overflow-x-auto">
                <button
                    onClick={() => setActiveTab('exercises')}
                    className={`px-4 py-2 font-medium transition-colors flex items-center gap-2 whitespace-nowrap ${
                        activeTab === 'exercises'
                            ? 'text-indigo-600 border-b-2 border-indigo-600'
                            : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                    }`}
                >
                    <BookOpen className="w-4 h-4" />
                    Exercises
                </button>
                <button
                    onClick={() => setActiveTab('history')}
                    className={`px-4 py-2 font-medium transition-colors flex items-center gap-2 whitespace-nowrap ${
                        activeTab === 'history'
                            ? 'text-indigo-600 border-b-2 border-indigo-600'
                            : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                    }`}
                >
                    <History className="w-4 h-4" />
                    History
                </button>
                <button
                    onClick={() => setActiveTab('rewriting')}
                    className={`px-4 py-2 font-medium transition-colors flex items-center gap-2 whitespace-nowrap ${
                        activeTab === 'rewriting'
                            ? 'text-indigo-600 border-b-2 border-indigo-600'
                            : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                    }`}
                >
                    <BookOpen className="w-4 h-4" />
                    Sentence Rewriting
                </button>
                <button
                    onClick={() => setActiveTab('rewriting-history')}
                    className={`px-4 py-2 font-medium transition-colors flex items-center gap-2 whitespace-nowrap ${
                        activeTab === 'rewriting-history'
                            ? 'text-indigo-600 border-b-2 border-indigo-600'
                            : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                    }`}
                >
                    <History className="w-4 h-4" />
                    Rewriting History
                </button>
            </div>

            {/* Content */}
            {activeTab === 'exercises' && !selectedExercise && (
                <ExerciseList
                    exercises={exercises || []}
                    onSelectExercise={handleSelectExercise}
                />
            )}

            {activeTab === 'editor' && selectedExercise && (
                <WritingEditor
                    exercise={selectedExercise}
                    userId={userId}
                    onBack={handleBackToList}
                />
            )}

            {activeTab === 'history' && (
                <WritingHistory userId={userId} />
            )}

            {activeTab === 'rewriting' && (
                <RewritingContainer userId={userId} languageId={languageId} />
            )}

            {activeTab === 'rewriting-history' && (
                <RewritingHistory userId={userId} />
            )}
        </div>
    );
}
