'use client';

import { CheckCircle2, Trophy, Clock } from 'lucide-react';
import { PatternProgress } from '@/lib/types/rewriting';

interface PatternProgressCardProps {
  progress: PatternProgress;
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

export function PatternProgressCard({ progress }: PatternProgressCardProps) {
  const {
    pattern_name,
    pattern_code,
    difficulty_level,
    total_exercises,
    completed_exercises,
    completion_percentage,
    accuracy_rate,
    is_mastered,
    xp_earned,
    last_practiced_at,
  } = progress;

  const formatLastPracticed = (dateString: string | null) => {
    if (!dateString) return 'Never';
    
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    
    return date.toLocaleDateString();
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl p-5 shadow-md border border-gray-200 dark:border-gray-800">
      {/* Header: Pattern Name and Difficulty */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white line-clamp-1">
            {pattern_name}
          </h3>
          <p className="text-xs text-gray-500 font-mono mt-1">
            {pattern_code}
          </p>
        </div>
        
        {/* Difficulty Badge */}
        <span className={`text-xs font-medium px-2 py-1 rounded-full ${difficultyColors[difficulty_level as keyof typeof difficultyColors]}`}>
          {difficultyLabels[difficulty_level as keyof typeof difficultyLabels]}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
            Progress
          </span>
          <span className="text-xs font-bold text-gray-900 dark:text-white">
            {Math.round(completion_percentage)}%
          </span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden">
          <div
            className={`h-2.5 rounded-full transition-all duration-500 ${
              is_mastered
                ? 'bg-green-500'
                : completion_percentage > 50
                  ? 'bg-indigo-500'
                  : 'bg-blue-500'
            }`}
            style={{ width: `${completion_percentage}%` }}
          />
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        {/* Completed/Total */}
        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-2">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
            Completed
          </p>
          <p className="text-sm font-semibold text-gray-900 dark:text-white">
            {completed_exercises}/{total_exercises}
          </p>
        </div>

        {/* Accuracy */}
        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-2">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
            Accuracy
          </p>
          <p className="text-sm font-semibold text-gray-900 dark:text-white">
            {accuracy_rate}%
          </p>
        </div>
      </div>

      {/* XP and Mastery */}
      <div className="flex items-center justify-between mb-3">
        {/* XP Earned */}
        <div className="flex items-center gap-1.5 text-sm">
          <Trophy className="w-4 h-4 text-yellow-500" />
          <span className="text-gray-700 dark:text-gray-300 font-medium">
            {xp_earned} XP
          </span>
        </div>

        {/* Mastery Badge */}
        {is_mastered && (
          <span className="flex items-center gap-1 text-xs font-bold text-green-600 dark:text-green-400">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Mastered
          </span>
        )}
      </div>

      {/* Last Practiced */}
      {last_practiced_at && (
        <div className="flex items-center gap-1.5 text-xs text-gray-400">
          <Clock className="w-3 h-3" />
          <span>Last practiced: {formatLastPracticed(last_practiced_at)}</span>
        </div>
      )}
    </div>
  );
}
