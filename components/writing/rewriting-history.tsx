'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { createClient } from '@/lib/supabase/client';
import { Loader2, CheckCircle2, XCircle, Calendar, Filter } from 'lucide-react';
import { RewritingSubmissionHistory } from '@/lib/types/rewriting';

interface RewritingHistoryProps {
  userId: string;
}

export function RewritingHistory({ userId }: RewritingHistoryProps) {
  const [selectedPattern, setSelectedPattern] = useState<string | null>(null);

  const { data: patterns, isLoading: patternsLoading } = useQuery({
    queryKey: ['patterns'],
    queryFn: async () => {
      const supabase = createClient();
      const { data, error } = await supabase
        .from('sentence_patterns')
        .select('pattern_id, pattern_name, pattern_code')
        .eq('is_active', true)
        .order('difficulty_level')
        .order('pattern_name');

      if (error) {
        console.error('Error fetching patterns:', error);
        throw error;
      }

      return data as Array<{
        pattern_id: string;
        pattern_name: string;
        pattern_code: string;
      }>;
    },
    staleTime: 1000 * 60 * 30,
    retry: false
  });

  const { data: history, isLoading, error, refetch } = useQuery({
    queryKey: ['rewriting-history', selectedPattern, 50],
    queryFn: async () => {
      const supabase = createClient();
      const { data, error } = await supabase.rpc('get_user_rewriting_history', {
        p_user_id: userId,
        p_pattern_id: selectedPattern || null,
        p_limit: 50
      });
      if (error) throw error;
      return data as RewritingSubmissionHistory[];
    },
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 30,
    retry: false
  });

  const handlePatternChange = (patternId: string | null) => {
    setSelectedPattern(patternId);
  };

  const handleClearFilters = () => {
    setSelectedPattern(null);
  };

  const hasActiveFilters = selectedPattern !== null;

  if (isLoading || patternsLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-500 mb-4">Failed to load history. Please try again.</p>
        <button
          onClick={() => refetch()}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Retry
        </button>
      </div>
    );
  }

  if (!history || history.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 mb-4">
          <Calendar className="w-8 h-8 text-gray-400" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
          No submission history yet
        </h3>
        <p className="text-gray-500 max-w-md mx-auto">
          Complete sentence rewriting exercises to see your history here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Filter Bar */}
      <div className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-800">
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <div className="relative min-w-[200px] flex-1">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
              <Filter className="w-4 h-4" />
            </div>
            <select
              value={selectedPattern || ''}
              onChange={(e) => handlePatternChange(e.target.value || null)}
              className="w-full appearance-none bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white rounded-lg pl-10 pr-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
            >
              <option value="">All Patterns</option>
              {patterns?.map((pattern) => (
                <option key={pattern.pattern_id} value={pattern.pattern_id}>
                  {pattern.pattern_name}
                </option>
              ))}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          {hasActiveFilters && (
            <button
              onClick={handleClearFilters}
              className="px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-all"
            >
              Clear Filter
            </button>
          )}
        </div>
      </div>

      {/* History List */}
      <div className="space-y-4">
        {history.map((submission) => (
          <div
            key={submission.submission_id}
            className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-800 hover:border-indigo-300 dark:hover:border-indigo-700 transition-all"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                  {submission.pattern_name}
                </h3>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {new Date(submission.submitted_at).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </span>
                  <span className="text-gray-400">•</span>
                  <span className={`flex items-center gap-1 ${
                    submission.exercise_type === 'translation' 
                      ? 'text-blue-600 dark:text-blue-400' 
                      : 'text-purple-600 dark:text-purple-400'
                  }`}>
                    {submission.exercise_type === 'translation' ? '🎯' : '🔄'}
                    {submission.exercise_type === 'translation' ? 'Translation' : 'Transformation'}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {submission.is_correct ? (
                  <span className="flex items-center gap-1.5 px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-xs font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Correct
                  </span>
                ) : (
                  <span className="flex items-center gap-1.5 px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-full text-xs font-medium">
                    <XCircle className="w-3.5 h-3.5" />
                    Incorrect
                  </span>
                )}
                {submission.xp_earned > 0 && (
                  <span className="px-2 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 rounded-full text-xs font-medium">
                    +{submission.xp_earned} XP
                  </span>
                )}
              </div>
            </div>

            {/* Source and Target Sentences */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-3">
                <p className="text-xs text-gray-500 mb-1.5 uppercase font-semibold tracking-wider">
                  Source
                </p>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  {submission.source_sentence}
                </p>
              </div>
              <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-3">
                <p className="text-xs text-green-600 dark:text-green-400 mb-1.5 uppercase font-semibold tracking-wider">
                  Correct Answer
                </p>
                <p className="text-sm text-green-800 dark:text-green-300">
                  {submission.target_sentence}
                </p>
              </div>
            </div>

            {/* User Answer */}
            <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-3">
              <p className="text-xs text-gray-500 mb-1.5 uppercase font-semibold tracking-wider">
                Your Answer
              </p>
              <p className={`text-sm ${
                submission.is_correct 
                  ? 'text-green-700 dark:text-green-400' 
                  : 'text-gray-700 dark:text-gray-300'
              }`}>
                {submission.user_answer}
              </p>
            </div>

            {/* Score Info */}
            <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <span className="text-gray-500">Similarity:</span>
                <span className={`font-medium ${
                  submission.similarity_score >= 90 
                    ? 'text-green-600 dark:text-green-400' 
                    : submission.similarity_score >= 70 
                      ? 'text-yellow-600 dark:text-yellow-400' 
                      : 'text-red-600 dark:text-red-400'
                }`}>
                  {submission.similarity_score.toFixed(0)}%
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-800">
        <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
          <span>Showing {history.length} submission{history.length !== 1 && 's'}</span>
          <span>
            {history.filter(s => s.is_correct).length} correct • {history.filter(s => !s.is_correct).length} incorrect
          </span>
        </div>
      </div>
    </div>
  );
}