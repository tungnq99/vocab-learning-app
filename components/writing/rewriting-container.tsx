'use client';

import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { FilterBar } from './filter-bar';
import { ExerciseListView } from './exercise-list-view';
import { ExerciseDetailView } from './exercise-detail-view';
import { FeedbackView } from './feedback-view';
import { ProgressDashboard } from './progress-dashboard';
import { useQuery } from '@tanstack/react-query';
import { useRewritingExercises, usePatternProgress } from '@/hooks/use-rewriting-hooks';
import { useExerciseCounts } from '@/hooks/use-rewriting-hooks';
import { createClient } from '@/lib/supabase/client';
import { RewritingExercise, SubmissionResult } from '@/lib/types/rewriting';
import { BookOpen, BarChart3, ArrowLeft } from 'lucide-react';

type View = 'list' | 'detail' | 'feedback' | 'progress';

interface RewritingContainerProps {
  userId: string;
  languageId: number;
}

export function RewritingContainer({ userId, languageId }: RewritingContainerProps) {
  const [view, setView] = useState<View>('list');
  const [selectedPattern, setSelectedPattern] = useState<string | null>(null);
  const [selectedType, setSelectedType] = useState<'translation' | 'transformation' | null>(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState<number | null>(null);
  const [currentExercise, setCurrentExercise] = useState<RewritingExercise | null>(null);
  const [submissionResult, setSubmissionResult] = useState<SubmissionResult | null>(null);

  const queryClient = useQueryClient();

  // Fetch exercises with current filters
  const { data: exercises, isLoading: isExercisesLoading, error: exercisesError, refetch: refetchExercises } = useRewritingExercises(
    selectedPattern,
    selectedType,
    selectedDifficulty
  );

  // Fetch exercise counts for filter display
  const exerciseCounts = useExerciseCounts();

  // Fetch pattern progress
  const { data: progressData, isLoading: isProgressLoading, error: progressError, refetch: refetchProgress } = usePatternProgress();

  // Fetch patterns for filter dropdown
  const { data: patternsData } = useQuery({
    queryKey: ['sentence-patterns'],
    queryFn: async () => {
      const supabase = createClient();
      const { data, error } = await supabase
        .from('sentence_patterns')
        .select('pattern_id, pattern_name')
        .eq('is_active', true)
        .order('difficulty_level')
        .order('pattern_name');

      if (error) {
        console.error('Error fetching patterns:', error);
        return [];
      }

      return data as Array<{ pattern_id: string; pattern_name: string }>;
    },
    staleTime: 1000 * 60 * 30,
    retry: false
  });

  const handleExerciseClick = (exercise: RewritingExercise) => {
    setCurrentExercise(exercise);
    setView('detail');
  };

  const handleBackToList = () => {
    setCurrentExercise(null);
    setSubmissionResult(null);
    setView('list');
  };

  const handleExerciseSubmitSuccess = (result: SubmissionResult) => {
    setSubmissionResult(result);
    setView('feedback');
  };

  const handleFeedbackContinue = () => {
    // Refresh exercises to update completion status
    queryClient.invalidateQueries({ queryKey: ['rewriting-exercises'] });
    queryClient.invalidateQueries({ queryKey: ['pattern-progress'] });
    handleBackToList();
  };

  const handleFeedbackTryAgain = () => {
    // Reset to detail view for retry
    setView('detail');
  };

  const handleFilterChange = (filters: {
    patternId?: string | null;
    type?: 'translation' | 'transformation' | null;
    difficulty?: number | null;
  }) => {
    if (filters.patternId !== undefined) setSelectedPattern(filters.patternId);
    if (filters.type !== undefined) setSelectedType(filters.type);
    if (filters.difficulty !== undefined) setSelectedDifficulty(filters.difficulty);
  };

  const handleClearFilters = () => {
    setSelectedPattern(null);
    setSelectedType(null);
    setSelectedDifficulty(null);
  };

  const handleViewProgress = () => {
    // Refresh progress data when viewing
    refetchProgress();
    setView('progress');
  };

  const handleBackFromProgress = () => {
    setView('list');
  };

  // Get exercise counts for filter bar
  const filterExerciseCounts = {
    byPattern: exerciseCounts.byPattern,
    byType: exerciseCounts.byType,
    byDifficulty: exerciseCounts.byDifficulty
  };

  // Get patterns for filter dropdown - use actual pattern names from database
  const patterns = patternsData || [];

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-3">
          <BookOpen className="w-8 h-8 text-indigo-600" />
          Sentence Rewriting
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Practice grammar patterns through translation and transformation exercises
        </p>
      </div>

      {/* View Switcher */}
      <div className="flex gap-2 mb-6 border-b border-gray-200 dark:border-gray-800">
        <button
          onClick={() => setView('list')}
          className={`px-4 py-2 font-medium transition-colors flex items-center gap-2 ${
            view === 'list'
              ? 'text-indigo-600 border-b-2 border-indigo-600'
              : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          Exercises
        </button>
        <button
          onClick={handleViewProgress}
          className={`px-4 py-2 font-medium transition-colors flex items-center gap-2 ${
            view === 'progress'
              ? 'text-indigo-600 border-b-2 border-indigo-600'
              : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          Progress
        </button>
      </div>

      {/* Filter Bar - Only show in list view */}
      {view === 'list' && (
        <FilterBar
          patterns={patterns}
          selectedPattern={selectedPattern}
          selectedType={selectedType}
          selectedDifficulty={selectedDifficulty}
          onPatternChange={(patternId) => setSelectedPattern(patternId)}
          onTypeChange={(type) => setSelectedType(type)}
          onDifficultyChange={(difficulty) => setSelectedDifficulty(difficulty)}
          exerciseCounts={filterExerciseCounts}
        />
      )}

      {/* Content */}
      {view === 'list' && (
        <ExerciseListView
          exercises={exercises || []}
          isLoading={isExercisesLoading}
          error={exercisesError}
          onRetry={refetchExercises}
          onExerciseClick={handleExerciseClick}
        />
      )}

      {view === 'detail' && currentExercise && (
        <ExerciseDetailView
          exercise={currentExercise}
          onBack={handleBackToList}
          onSubmitSuccess={handleExerciseSubmitSuccess}
        />
      )}

      {view === 'feedback' && submissionResult && (
        <FeedbackView
          result={submissionResult}
          onContinue={handleFeedbackContinue}
          onTryAgain={handleFeedbackTryAgain}
          onBackToList={handleBackToList}
        />
      )}

      {view === 'progress' && (
        <ProgressDashboard
          progressData={progressData || []}
          isLoading={isProgressLoading}
          error={progressError}
          onRetry={refetchProgress}
        />
      )}
    </div>
  );
}
