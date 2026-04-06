'use client';

import { CheckCircle2, Clock, Target } from 'lucide-react';

interface Exercise {
    exercise_id: string;
    title: string;
    prompt: string;
    difficulty_level: number;
    min_words: number;
    max_words: number;
    category: string;
    user_completed: boolean;
    pattern_name?: string;
    pattern_code?: string;
    structure_formula?: string;
}

interface ExerciseListProps {
    exercises: Exercise[];
    onSelectExercise: (exercise: Exercise) => void;
}

const difficultyColors = {
    1: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    2: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    3: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    4: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
    5: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
};

const difficultyLabels = {
    1: 'Beginner',
    2: 'Elementary',
    3: 'Intermediate',
    4: 'Advanced',
    5: 'Expert',
};

export function ExerciseList({ exercises, onSelectExercise }: ExerciseListProps) {
    if (exercises.length === 0) {
        return (
            <div className="text-center py-12">
                <p className="text-gray-500">No exercises available yet.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {exercises.map((exercise) => (
                <div
                    key={exercise.exercise_id}
                    className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-800 hover:border-indigo-300 dark:hover:border-indigo-700 transition-all cursor-pointer group"
                    onClick={() => onSelectExercise(exercise)}
                >
                    {/* Header */}
                    <div className="flex items-start justify-between mb-3">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                            {exercise.title}
                        </h3>
                        {exercise.user_completed && (
                            <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                        )}
                    </div>

                    {/* Prompt Preview */}
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                        {exercise.prompt}
                    </p>

                    {/* Pattern Info */}
                    {exercise.pattern_name && (
                        <div className="mb-3 p-2 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg border border-indigo-200 dark:border-indigo-800">
                            <div className="flex items-center gap-2">
                                <span className="text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                                    📝 {exercise.pattern_name}
                                </span>
                            </div>
                            {exercise.structure_formula && (
                                <p className="text-xs text-indigo-600 dark:text-indigo-400 mt-1 font-mono">
                                    {exercise.structure_formula}
                                </p>
                            )}
                        </div>
                    )}

                    {/* Meta Info */}
                    <div className="flex items-center gap-3 flex-wrap">
                        <span className={`text-xs font-medium px-2 py-1 rounded-full ${difficultyColors[exercise.difficulty_level as keyof typeof difficultyColors]}`}>
                            {difficultyLabels[exercise.difficulty_level as keyof typeof difficultyLabels]}
                        </span>
                        <span className="text-xs text-gray-500 flex items-center gap-1">
                            <Target className="w-3 h-3" />
                            {exercise.min_words}-{exercise.max_words} words
                        </span>
                        {exercise.category && (
                            <span className="text-xs text-gray-500 capitalize">
                                #{exercise.category}
                            </span>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
}
