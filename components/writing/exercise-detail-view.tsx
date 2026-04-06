'use client';

import { useState } from 'react';
import { ArrowLeft, Send, Loader2, Sparkles } from 'lucide-react';
import { RewritingExercise } from '@/lib/types/rewriting';
import { useSubmitAnswer } from '@/hooks/use-rewriting-hooks';

interface ExerciseDetailViewProps {
  exercise: RewritingExercise;
  onBack: () => void;
  onSubmitSuccess: (result: any) => void;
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

export function ExerciseDetailView({ exercise, onBack, onSubmitSuccess }: ExerciseDetailViewProps) {
  const [userAnswer, setUserAnswer] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const wordCount = userAnswer.trim().split(/\s+/).filter(w => w.length > 0).length;
  
  const submitMutation = useSubmitAnswer();

  const handleSubmit = async () => {
    if (!userAnswer.trim()) {
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await submitMutation.mutateAsync({
        exerciseId: exercise.rewriting_exercise_id,
        userAnswer: userAnswer.trim()
      });
      onSubmitSuccess(result);
    } catch (error) {
      console.error('Error submitting answer:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const isSubmitDisabled = !userAnswer.trim() || submitMutation.isPending;

  return (
    <div className="max-w-4xl mx-auto">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Exercises
      </button>

      <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 md:p-8 border border-gray-200 dark:border-gray-800 shadow-lg">
        {/* Exercise Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-3">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              {exercise.pattern_name}
            </h2>
            <span className={`text-xs font-medium px-2 py-1 rounded-full ${difficultyColors[exercise.difficulty_level as keyof typeof difficultyColors]}`}>
              {difficultyLabels[exercise.difficulty_level as keyof typeof difficultyLabels]}
            </span>
            <span className="text-xs text-gray-500 flex items-center gap-1">
              {exerciseTypeIcons[exercise.exercise_type]} {exerciseTypeLabels[exercise.exercise_type]}
            </span>
          </div>

          <div className="p-3 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg border border-indigo-200 dark:border-indigo-800">
            <p className="text-sm font-mono text-indigo-700 dark:text-indigo-300">
              {exercise.structure_formula}
            </p>
          </div>
        </div>

        {/* Source Sentence */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wider">
            Source Sentence
          </h3>
          <div className="p-5 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
            <p className="text-lg text-gray-900 dark:text-white leading-relaxed">
              {exercise.source_sentence}
            </p>
          </div>
        </div>

        {/* Hints (Conditional) */}
        {exercise.hints && (
          <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800">
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-blue-800 dark:text-blue-300 mb-1">
                  Hint
                </h4>
                <p className="text-sm text-blue-700 dark:text-blue-200 leading-relaxed">
                  {exercise.hints}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Answer Input */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wider">
            Your Answer
          </h3>
          <textarea
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            placeholder="Type your answer here..."
            className="w-full h-48 p-4 border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
          />
        </div>

        {/* Word Count & Submit */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-800">
          <div className="text-sm">
            <span className={`font-medium ${
              wordCount === 0
                ? 'text-gray-500'
                : wordCount < 5
                ? 'text-orange-600'
                : 'text-green-600'
            }`}>
              {wordCount}
            </span>
            <span className="text-gray-500 dark:text-gray-400 ml-1">words</span>
          </div>

          <button
            onClick={handleSubmit}
            disabled={isSubmitDisabled}
            className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2 shadow-md hover:shadow-lg"
          >
            {submitMutation.isPending ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Submit Answer
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
