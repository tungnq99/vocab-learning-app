'use client';

import { useState, useEffect, Suspense } from 'react';
import { createClient } from '@/lib/supabase/client';
import { ListSelector } from '@/components/learn/list-selector';
import { LearnModeSwitcher } from '@/components/learn/learn-mode-switcher';
import { useRouter, useSearchParams } from 'next/navigation';
import { Loader2, ArrowLeft, BrainCircuit } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { useUserProfile } from '@/hooks/use-user-profile';

function LearnContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const mode = searchParams.get('mode');
    const isReviewMode = mode === 'review';

    const supabase = createClient();

    // Replace manual fetch with Hook
    const { data: userData, isLoading: authLoading } = useUserProfile();
    const user = userData?.user;
    const languageId = userData?.profile?.learning_language_id;

    const [selectedListId, setSelectedListId] = useState<string | null>(null);
    const [selectedListName, setSelectedListName] = useState<string>('');

    // Check auth effect handled by the hook's state, but we need redirect logic
    useEffect(() => {
        if (!authLoading && !user) {
            router.push('/login');
        }
    }, [user, authLoading, router]);

    // Fetch Review Stats
    const { data: reviewStats, isLoading: statsLoading } = useQuery({
        queryKey: ['review-stats', user?.id, languageId],
        queryFn: async () => {
            if (!user?.id || !languageId) return null;
            const { data, error } = await supabase.rpc('get_review_stats', {
                p_user_id: user.id,
                p_language_id: languageId
            });
            if (error) throw error;
            return data?.[0] || { total_due: 0 };
        },
        enabled: !!user?.id && !!languageId,
        refetchInterval: 30000 // Check every 30s
    });

    const loading = authLoading || statsLoading;

    if (loading) {
        return (
            <div className="min-h-[80vh] flex items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
            </div>
        );
    }

    if (!user) return null;

    if (!languageId) {
        return (
            <div className="p-8 text-center">
                <h1 className="text-2xl font-bold mb-4">Language not set</h1>
                <p>Please configure your learning language in settings.</p>
            </div>
        );
    }

    // 1. FORCED REVIEW CHECK
    const hasDueReviews = (reviewStats?.total_due || 0) > 0;

    // If reviews are due, but we are NOT in review mode -> Show Blocking Screen
    if (hasDueReviews && !isReviewMode) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center p-4 text-center max-w-lg mx-auto">
                <div className="w-20 h-20 bg-amber-100 dark:bg-amber-900/30 rounded-full flex items-center justify-center mb-6 animate-pulse">
                    <BrainCircuit className="w-10 h-10 text-amber-600 dark:text-amber-400" />
                </div>

                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    Review Required
                </h1>
                <p className="text-gray-600 dark:text-gray-300 mb-8 text-lg">
                    You have <span className="font-bold text-amber-600">{reviewStats?.total_due} words</span> scheduled for review.
                    <br />
                    Complete your reviews to unlock new lessons!
                </p>

                <button
                    onClick={() => router.push('/learn?mode=review')}
                    className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold text-lg shadow-lg hover:shadow-indigo-500/25 hover:scale-105 transition-all w-full sm:w-auto"
                >
                    Start Review Session
                </button>
            </div>
        );
    }

    // 2. REVIEW MODE
    if (isReviewMode) {
        return (
            <div className="w-full max-w-4xl mx-auto p-4">
                <button
                    onClick={() => router.push('/learn')}
                    className="mb-4 flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition"
                >
                    <ArrowLeft className="w-5 h-5" />
                    <span>Back to Dashboard</span>
                </button>

                <div className="text-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center justify-center gap-2">
                        <BrainCircuit className="w-6 h-6 text-indigo-500" />
                        Review Session
                    </h2>
                </div>

                <LearnModeSwitcher
                    userId={user.id}
                    languageId={languageId}
                    listId={undefined} // No list filter = Global
                    mode="review" // Use filtered queue
                />
            </div>
        );
    }

    // 3. NORMAL MODE (List Selection) - Only reachable if reviews == 0
    const handleListSelect = (listId: string, listName: string) => {
        setSelectedListId(listId);
        setSelectedListName(listName);
    };

    const handleBack = () => {
        setSelectedListId(null);
        setSelectedListName('');
    };

    return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center p-4">
            <h1 className="sr-only">Learning Session</h1>

            {!selectedListId ? (
                <ListSelector
                    userId={user.id}
                    onSelect={handleListSelect}
                />
            ) : (
                <div className="w-full max-w-4xl">
                    <button
                        onClick={handleBack}
                        className="mb-4 flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition"
                    >
                        <ArrowLeft className="w-5 h-5" />
                        <span>Chọn bộ từ khác</span>
                    </button>

                    <div className="text-center mb-6">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                            📚 {selectedListName}
                        </h2>
                    </div>

                    <LearnModeSwitcher
                        userId={user.id}
                        languageId={languageId}
                        listId={selectedListId}
                        mode="learn"
                        handleBack={handleBack}
                    />
                </div>
            )}
        </div>
    );
}

export default function LearnPage() {
    return (
        <Suspense fallback={
            <div className="min-h-[80vh] flex items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
            </div>
        }>
            <LearnContent />
        </Suspense>
    );
}
