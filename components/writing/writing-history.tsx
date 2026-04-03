'use client';

import { useQuery } from '@tanstack/react-query';
import { createClient } from '@/lib/supabase/client';
import { Loader2, FileText, Calendar } from 'lucide-react';

interface WritingHistoryProps {
    userId: string;
}

export function WritingHistory({ userId }: WritingHistoryProps) {
    const supabase = createClient();

    const { data: history, isLoading } = useQuery({
        queryKey: ['writing-history', userId],
        queryFn: async () => {
            const { data, error } = await supabase.rpc('get_user_writing_history', {
                p_user_id: userId,
                p_limit: 20
            });
            if (error) throw error;
            return data;
        }
    });

    if (isLoading) {
        return (
            <div className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
            </div>
        );
    }

    if (!history || history.length === 0) {
        return (
            <div className="text-center py-12">
                <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No submissions yet. Start writing!</p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {history.map((submission: any) => (
                <div
                    key={submission.submission_id}
                    className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-800"
                >
                    {/* Header */}
                    <div className="flex items-start justify-between mb-3">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                            {submission.exercise_title}
                        </h3>
                        <span className="text-xs text-gray-500 flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(submission.submitted_at).toLocaleDateString('en-US', { 
                                month: 'short', 
                                day: 'numeric', 
                                year: 'numeric' 
                            })}
                        </span>
                    </div>

                    {/* Content Preview */}
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                        {submission.content}
                    </p>

                    {/* Meta */}
                    <div className="flex items-center gap-4 text-sm">
                        <span className="text-gray-500">
                            {submission.word_count} words
                        </span>
                        {submission.feedback_count > 0 && (
                            <>
                                <span className="text-gray-400">•</span>
                                <span className="text-gray-500">
                                    {submission.feedback_count} feedback
                                </span>
                            </>
                        )}
                        {submission.avg_score && (
                            <>
                                <span className="text-gray-400">•</span>
                                <span className="text-green-600 font-medium">
                                    Score: {Number(submission.avg_score).toFixed(1)}/5
                                </span>
                            </>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
}
