'use client';

import { useState } from 'react';
import { CheckCircle, AlertCircle, XCircle, ArrowLeft, RotateCcw, ArrowRight } from 'lucide-react';
import { SubmissionResult } from '@/lib/types/rewriting';

interface FeedbackViewProps {
  result: SubmissionResult;
  onContinue: () => void;
  onTryAgain: () => void;
  onBackToList: () => void;
}

const feedbackStyles = {
  excellent: {
    icon: CheckCircle,
    title: 'Excellent Match!',
    subtitle: 'Perfect! You\'ve mastered this pattern.',
    color: 'text-green-600 dark:text-green-400',
    backgroundColor: 'bg-green-50 dark:bg-green-900/20',
    borderColor: 'border-green-200 dark:border-green-800',
  },
  close: {
    icon: AlertCircle,
    title: 'Close Match',
    subtitle: 'You\'re very close! Review the structure.',
    color: 'text-yellow-600 dark:text-yellow-400',
    backgroundColor: 'bg-yellow-50 dark:bg-yellow-900/20',
    borderColor: 'border-yellow-200 dark:border-yellow-800',
  },
  needsImprovement: {
    icon: XCircle,
    title: 'Needs Improvement',
    subtitle: 'Review the pattern and try again.',
    color: 'text-red-600 dark:text-red-400',
    backgroundColor: 'bg-red-50 dark:bg-red-900/20',
    borderColor: 'border-red-200 dark:border-red-800',
  },
};

const getFeedbackStyle = (similarityScore: number) => {
  if (similarityScore >= 90) {
    return feedbackStyles.excellent;
  } else if (similarityScore >= 70) {
    return feedbackStyles.close;
  } else {
    return feedbackStyles.needsImprovement;
  }
};

export function FeedbackView({ result, onContinue, onTryAgain, onBackToList }: FeedbackViewProps) {
  const [showDifferences, setShowDifferences] = useState(false);
  
  const style = getFeedbackStyle(result.similarity_score);
  const Icon = style.icon;

  const handleTryAgain = () => {
    setShowDifferences(false);
    onTryAgain();
  };

  const handleContinue = () => {
    setShowDifferences(false);
    onContinue();
  };

  return (
    <div className="max-w-3xl mx-auto">
      {/* Success/Feedback Header */}
      <div className={`mb-8 p-6 rounded-2xl border ${style.backgroundColor} ${style.borderColor} text-center`}>
        <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 ${style.color} bg-white dark:bg-gray-800 shadow-sm`}>
          <Icon className="w-8 h-8" />
        </div>
        
        <h2 className={`text-2xl font-bold mb-2 ${style.color}`}>
          {style.title}
        </h2>
        
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          {style.subtitle}
        </p>
        
        <div className="flex items-center justify-center gap-6">
          <div className="text-center">
            <p className="text-sm text-gray-500 dark:text-gray-400">Similarity</p>
            <p className={`text-2xl font-bold ${style.color}`}>
              {result.similarity_score.toFixed(0)}%
            </p>
          </div>
          
          <div className="text-center">
            <p className="text-sm text-gray-500 dark:text-gray-400">XP Earned</p>
            <p className={`text-2xl font-bold ${style.color}`}>
              {result.xp_earned} XP
            </p>
          </div>
        </div>
      </div>

      {/* User's Answer */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wider">
          Your Answer
        </h3>
        <div className="p-5 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
          <p className="text-lg text-gray-900 dark:text-white leading-relaxed">
            {result.user_answer}
          </p>
        </div>
      </div>

      {/* Correct Answer */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wider">
          Correct Answer
        </h3>
        <div className="p-5 bg-green-50 dark:bg-green-900/10 rounded-xl border border-green-200 dark:border-green-800">
          <p className="text-lg text-green-900 dark:text-green-100 leading-relaxed font-medium">
            {result.correct_answer}
          </p>
        </div>
      </div>

      {/* Differences (only show when not exact match) */}
      {result.differences && result.differences.length > 0 && (
        <div className="mb-6">
          <button
            onClick={() => setShowDifferences(!showDifferences)}
            className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 mb-3"
          >
            <AlertCircle className="w-4 h-4" />
            {showDifferences ? 'Hide differences' : 'Show differences'}
          </button>
          
          {showDifferences && (
            <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl border border-indigo-200 dark:border-indigo-800">
              <h4 className="text-sm font-semibold text-indigo-800 dark:text-indigo-300 mb-3">
                Key Differences:
              </h4>
              <ul className="space-y-2">
                {result.differences.map((diff, index) => (
                  <li key={index} className="text-sm text-indigo-700 dark:text-indigo-200 flex items-start gap-2">
                    <span className="text-indigo-500 dark:text-indigo-400 mt-0.5">•</span>
                    {diff}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Feedback Message */}
      <div className="mb-8 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800">
        <p className="text-sm text-blue-800 dark:text-blue-300 leading-relaxed">
          {result.feedback_message}
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        {result.is_correct ? (
          <button
            onClick={handleContinue}
            className="flex-1 px-6 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
          >
            Continue to Next Exercise
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={handleTryAgain}
            className="flex-1 px-6 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
          >
            <RotateCcw className="w-4 h-4" />
            Try Again
          </button>
        )}
        
        <button
          onClick={onBackToList}
          className="px-6 py-3 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 rounded-xl font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition-all flex items-center justify-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Exercise List
        </button>
      </div>
    </div>
  );
}
