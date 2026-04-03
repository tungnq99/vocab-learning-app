'use client';

import { useState, useEffect } from 'react';
import { ArrowLeft, Send, Loader2, CheckCircle2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { useMutation, useQueryClient } from '@tanstack/react-query';

interface WritingEditorProps {
    exercise: any;
    userId: string;
    onBack: () => void;
}

export function WritingEditor({ exercise, userId, onBack }: WritingEditorProps) {
    const [content, setContent] = useState('');
    const [timeSpent, setTimeSpent] = useState(0);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const supabase = createClient();
    const queryClient = useQueryClient();

    // Timer
    useEffect(() => {
        const interval = setInterval(() => {
            setTimeSpent(prev => prev + 1);
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    const wordCount = content.trim().split(/\s+/).filter(w => w.length > 0).length;

    const submitMutation = useMutation({
        mutationFn: async () => {
            const { data, error } = await supabase.rpc('submit_writing_exercise', {
                p_user_id: userId,
                p_exercise_id: exercise.exercise_id,
                p_content: content,
                p_time_spent_seconds: timeSpent
            });
            if (error) throw error;
            return data;
        },
        onSuccess: () => {
            setIsSubmitted(true);
            queryClient.invalidateQueries({ queryKey: ['writing-exercises'] });
            queryClient.invalidateQueries({ queryKey: ['writing-history'] });
        }
    });

    const handleSubmit = () => {
        if (wordCount < exercise.min_words) {
            alert(`Please write at least ${exercise.min_words} words.`);
            return;
        }
        if (wordCount > exercise.max_words) {
            alert(`Please keep your writing under ${exercise.max_words} words.`);
            return;
        }
        submitMutation.mutate();
    };

    if (isSubmitted) {
        return (
            <div className="max-w-2xl mx-auto text-center py-12">
                <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-10 h-10 text-green-600 dark:text-green-400" />
                </div>
                <h2 className="text-2xl font-bold mb-2">Submitted Successfully!</h2>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                    Your writing has been submitted. You earned 10 XP!
                </p>
                <div className="space-y-3">
                    <button
                        onClick={onBack}
                        className="w-full sm:w-auto px-6 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition"
                    >
                        Back to Exercises
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto">
            {/* Header */}
            <button
                onClick={onBack}
                className="mb-4 flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition"
            >
                <ArrowLeft className="w-5 h-5" />
                Back to Exercises
            </button>

            <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 md:p-8 border border-gray-200 dark:border-gray-800">
                {/* Exercise Info */}
                <div className="mb-6">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                        {exercise.title}
                    </h2>
                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                        {exercise.prompt}
                    </p>

                    {/* Requirements */}
                    <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                        <span>Target: {exercise.min_words}-{exercise.max_words} words</span>
                        <span>•</span>
                        <span>Time: {Math.floor(timeSpent / 60)}:{(timeSpent % 60).toString().padStart(2, '0')}</span>
                    </div>

                    {/* Hints */}
                    {exercise.hints && (
                        <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                            <p className="text-sm text-blue-800 dark:text-blue-300">
                                <strong>💡 Hint:</strong> {exercise.hints}
                            </p>
                        </div>
                    )}

                    {/* Target Words */}
                    {exercise.target_words && exercise.target_words.length > 0 && (
                        <div className="mt-4">
                            <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Try to use these words:
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {exercise.target_words.map((word: string, idx: number) => (
                                    <span
                                        key={idx}
                                        className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-full text-sm font-medium"
                                    >
                                        {word}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Editor */}
                <div className="mb-4">
                    <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="Start writing here..."
                        className="w-full h-64 p-4 border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                </div>

                {/* Word Count & Submit */}
                <div className="flex items-center justify-between">
                    <div className="text-sm">
                        <span className={`font-medium ${
                            wordCount < exercise.min_words
                                ? 'text-red-600'
                                : wordCount > exercise.max_words
                                ? 'text-orange-600'
                                : 'text-green-600'
                        }`}>
                            {wordCount}
                        </span>
                        <span className="text-gray-500"> / {exercise.min_words}-{exercise.max_words} words</span>
                    </div>

                    <button
                        onClick={handleSubmit}
                        disabled={submitMutation.isPending || wordCount < exercise.min_words || wordCount > exercise.max_words}
                        className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center gap-2"
                    >
                        {submitMutation.isPending ? (
                            <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                Submitting...
                            </>
                        ) : (
                            <>
                                <Send className="w-4 h-4" />
                                Submit
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}
