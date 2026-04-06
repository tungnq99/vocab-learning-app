'use client';

import { PatternProgress } from '@/lib/types/rewriting';
import { PatternProgressCard } from './pattern-progress-card';
import { SkeletonCard } from '@/components/ui/skeleton';
import { Trophy, CheckCircle2 } from 'lucide-react';

interface ProgressDashboardProps {
  progressData: PatternProgress[];
  isLoading: boolean;
  error: Error | null;
  onRetry: () => void;
}

export function ProgressDashboard({
  progressData,
  isLoading,
  error,
  onRetry,
}: ProgressDashboardProps) {
  // Calculate overall statistics
  const overallStats = progressData.reduce(
    (acc, pattern) => ({
      totalExercises: acc.totalExercises + pattern.total_exercises,
      completedExercises: acc.completedExercises + pattern.completed_exercises,
      totalXP: acc.totalXP + pattern.xp_earned,
    }),
    { totalExercises: 0, completedExercises: 0, totalXP: 0 }
  );

  const overallCompletionPercentage =
    overallStats.totalExercises > 0
      ? (overallStats.completedExercises / overallStats.totalExercises) * 100
      : 0;

  if (isLoading) {
    return (
      <div className="space-y-6">
        {/* Overall Stats Skeleton */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-md border border-gray-200 dark:border-gray-800">
          <div className="flex items-center justify-between mb-4">
            <div className="space-y-2">
              <div className="h-4 w-32 bg-gray-200 dark:bg-gray-700 rounded"></div>
              <div className="h-8 w-48 bg-gray-200 dark:bg-gray-700 rounded"></div>
            </div>
            <div className="h-12 w-12 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="h-20 bg-gray-200 dark:bg-gray-700 rounded-xl"></div>
            <div className="h-20 bg-gray-200 dark:bg-gray-700 rounded-xl"></div>
            <div className="h-20 bg-gray-200 dark:bg-gray-700 rounded-xl"></div>
          </div>
        </div>

        {/* Pattern Cards Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-500 mb-4">Error loading progress: {error.message}</p>
        <button
          onClick={onRetry}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Retry
        </button>
      </div>
    );
  }

  if (progressData.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-50 dark:bg-indigo-900/20 rounded-full mb-4">
          <Trophy className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          No progress yet
        </h3>
        <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
          Start practicing sentence rewriting exercises to track your progress and see your pattern mastery here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Overall Statistics Card */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-md border border-gray-200 dark:border-gray-800">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-indigo-600" />
          Overall Progress
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Total Exercises */}
          <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">
              Total Exercises
            </p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {overallStats.totalExercises}
            </p>
          </div>

          {/* Completed Exercises */}
          <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">
              Completed
            </p>
            <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
              {overallStats.completedExercises}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {Math.round(overallCompletionPercentage)}% complete
            </p>
          </div>

          {/* Total XP */}
          <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">
              Total XP
            </p>
            <p className="text-2xl font-bold text-yellow-500">
              {overallStats.totalXP}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              from sentence rewriting
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
              Overall Completion
            </span>
            <span className="text-xs font-bold text-gray-900 dark:text-white">
              {Math.round(overallCompletionPercentage)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden">
            <div
              className="h-2.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-500"
              style={{ width: `${overallCompletionPercentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Pattern Progress Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {progressData.map((progress) => (
          <PatternProgressCard key={progress.pattern_id} progress={progress} />
        ))}
      </div>
    </div>
  );
}
