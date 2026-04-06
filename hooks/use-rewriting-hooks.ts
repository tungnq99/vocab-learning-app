import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { createClient } from '@/lib/supabase/client';
import { RewritingExercise, SubmissionResult, PatternProgress, ExerciseCounts, RewritingSubmissionHistory } from '@/lib/types/rewriting';

/**
 * Hook to fetch rewriting exercises with optional filtering
 * @param patternId - Optional pattern ID to filter exercises
 * @param exerciseType - Optional exercise type filter ('translation' or 'transformation')
 * @param difficultyLevel - Optional difficulty level filter (1-5)
 */
export function useRewritingExercises(
  patternId?: string | null,
  exerciseType?: 'translation' | 'transformation' | null,
  difficultyLevel?: number | null
) {
  const supabase = createClient();

  return useQuery({
    queryKey: ['rewriting-exercises', patternId, exerciseType, difficultyLevel],
    queryFn: async () => {
      const { data, error } = await supabase.rpc('get_rewriting_exercises', {
        p_pattern_id: patternId || null,
        p_exercise_type: exerciseType || null,
        p_difficulty_level: difficultyLevel || null
      });

      if (error) {
        console.error('Error fetching rewriting exercises:', error);
        throw error;
      }

      return data as RewritingExercise[];
    },
    staleTime: 1000 * 60 * 5, // Cache for 5 minutes
    gcTime: 1000 * 60 * 30,   // Keep in cache for 30 minutes
    retry: false
  });
}

/**
 * Hook to submit a rewriting answer
 * Returns mutation function that can be called with exerciseId and userAnswer
 */
export function useSubmitAnswer() {
  const supabase = createClient();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ exerciseId, userAnswer }: { exerciseId: string; userAnswer: string }) => {
      const { data, error } = await supabase.rpc('submit_rewriting_answer', {
        p_rewriting_exercise_id: exerciseId,
        p_user_answer: userAnswer
      });

      if (error) {
        console.error('Error submitting answer:', error);
        throw error;
      }

      return data as SubmissionResult;
    },
    onSuccess: () => {
      // Invalidate exercises and progress queries to refresh data
      queryClient.invalidateQueries({ queryKey: ['rewriting-exercises'] });
      queryClient.invalidateQueries({ queryKey: ['pattern-progress'] });
    }
  });
}

/**
 * Hook to fetch pattern progress for the current user
 */
export function usePatternProgress() {
  const supabase = createClient();

  return useQuery({
    queryKey: ['pattern-progress'],
    queryFn: async () => {
      const { data, error } = await supabase.rpc('get_pattern_progress');

      if (error) {
        console.error('Error fetching pattern progress:', error);
        throw error;
      }

      return data as PatternProgress[];
    },
    staleTime: 1000 * 60 * 5, // Cache for 5 minutes
    gcTime: 1000 * 60 * 30,   // Keep in cache for 30 minutes
    retry: false
  });
}

/**
 * Hook to calculate exercise counts for filter display
 * Derives counts from useRewritingExercises data
 */
export function useExerciseCounts() {
  const { data: exercises = [] } = useRewritingExercises();

  const exerciseCounts: ExerciseCounts = {
    byPattern: {},
    byType: { translation: 0, transformation: 0 },
    byDifficulty: {}
  };

  // Calculate counts from exercises data
  for (const exercise of exercises) {
    // Count by pattern
    if (exercise.pattern_id) {
      exerciseCounts.byPattern[exercise.pattern_id] =
        (exerciseCounts.byPattern[exercise.pattern_id] || 0) + 1;
    }

    // Count by type
    if (exercise.exercise_type === 'translation') {
      exerciseCounts.byType.translation++;
    } else if (exercise.exercise_type === 'transformation') {
      exerciseCounts.byType.transformation++;
    }

    // Count by difficulty
    if (exercise.difficulty_level) {
      exerciseCounts.byDifficulty[exercise.difficulty_level] =
        (exerciseCounts.byDifficulty[exercise.difficulty_level] || 0) + 1;
    }
  }

  return exerciseCounts;
}

/**
 * Hook to fetch user's rewriting submission history
 * @param patternId - Optional pattern ID to filter history
 * @param limit - Maximum number of submissions to return (default: 50)
 */
export function useRewritingHistory(
  patternId?: string | null,
  limit: number = 50
) {
  const supabase = createClient();

  return useQuery({
    queryKey: ['rewriting-history', patternId, limit],
    queryFn: async () => {
      const { data, error } = await supabase.rpc('get_user_rewriting_history', {
        p_pattern_id: patternId || null,
        p_limit: limit
      });

      if (error) {
        console.error('Error fetching rewriting history:', error);
        throw error;
      }

      return data as RewritingSubmissionHistory[];
    },
    staleTime: 1000 * 60 * 5, // Cache for 5 minutes
    gcTime: 1000 * 60 * 30,   // Keep in cache for 30 minutes
    retry: false
  });
}
