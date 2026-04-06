'use client';

import { RewritingExercise } from '@/lib/types/rewriting';
import { ExerciseCard } from './exercise-card';
import { SkeletonCard } from '@/components/ui/skeleton';

interface ExerciseListViewProps {
  exercises: RewritingExercise[];
  isLoading: boolean;
  error: Error | null;
  onRetry: () => void;
  onExerciseClick: (exercise: RewritingExercise) => void;
}

export function ExerciseListView({
  exercises,
  isLoading,
  error,
  onRetry,
  onExerciseClick,
}: ExerciseListViewProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[...Array(6)].map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-500 mb-4">Error loading exercises: {error.message}</p>
        <button
          onClick={onRetry}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Retry
        </button>
      </div>
    );
  }

  if (exercises.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 dark:text-gray-400">No exercises found.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {exercises.map((exercise) => (
        <ExerciseCard
          key={exercise.rewriting_exercise_id}
          exercise={exercise}
          onClick={() => onExerciseClick(exercise)}
        />
      ))}
    </div>
  );
}
