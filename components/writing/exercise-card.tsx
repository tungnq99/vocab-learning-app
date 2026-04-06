'use client';

import { CheckCircle2 } from 'lucide-react';
import { RewritingExercise } from '@/lib/types/rewriting';

interface ExerciseCardProps {
  exercise: RewritingExercise;
  onClick: () => void;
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

const exerciseTypeIcons = {
  translation: '🎯',
  transformation: '🔄',
};

const exerciseTypeLabels = {
  translation: 'Translation',
  transformation: 'Transformation',
};

export function ExerciseCard({ exercise, onClick }: ExerciseCardProps) {
  return (
    <div
      onClick={onClick}
      className="bg-white dark:bg-gray-900 rounded-2xl p-5 shadow-md hover:shadow-xl transition-all cursor-pointer border border-gray-200 dark:border-gray-800 group hover:border-indigo-300 dark:hover:border-indigo-700"
    >
      {/* Header: Pattern Name and Completion Checkmark */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-1">
            {exercise.pattern_name}
          </h3>
        </div>

        {/* Completion Checkmark */}
        {exercise.is_completed && (
          <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
        )}
      </div>

      {/* Source Sentence Preview */}
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
        {exercise.source_sentence}
      </p>

      {/* Pattern Info */}
      <div className="mb-3 p-2 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg border border-indigo-200 dark:border-indigo-800">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-semibold text-indigo-700 dark:text-indigo-300">
            📝 {exercise.pattern_name}
          </span>
        </div>
        {exercise.structure_formula && (
          <p className="text-xs text-indigo-600 dark:text-indigo-400 font-mono">
            {exercise.structure_formula}
          </p>
        )}
      </div>

      {/* Meta Info: Type, Difficulty, Word Count */}
      <div className="flex items-center gap-3 flex-wrap">
        {/* Exercise Type Indicator */}
        <span className="text-xs text-gray-500 flex items-center gap-1">
          {exerciseTypeIcons[exercise.exercise_type]} {exerciseTypeLabels[exercise.exercise_type]}
        </span>

        {/* Difficulty Level */}
        <span className={`text-xs font-medium px-2 py-1 rounded-full ${difficultyColors[exercise.difficulty_level as keyof typeof difficultyColors]}`}>
          {difficultyLabels[exercise.difficulty_level as keyof typeof difficultyLabels]}
        </span>

        {/* Accuracy (if available) */}
        {exercise.user_accuracy !== undefined && (
          <span className="text-xs text-gray-500">
            Accuracy: {exercise.user_accuracy}%
          </span>
        )}
      </div>
    </div>
  );
}
