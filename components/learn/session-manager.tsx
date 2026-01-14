'use client';

import { useState, useEffect } from 'react';
import { useLearningSession } from './use-learning-session'; // Imported custom hook
import { Flashcard } from './flashcard';
import { SRSActions } from './srs-actions';
import { Loader2, Trophy } from 'lucide-react';
import { useRouter } from 'next/navigation';

export function SessionManager({ userId, languageId, listId, mode = 'learn', handleBack }: {
    userId: string;
    languageId: number;
    listId?: string;
    mode?: 'learn' | 'review';
    handleBack?: () => void;
}) {
    // 1. Logic Extracted to Hook -> Satisfies "Single Responsibility" & "Lines < 50" (for main logic)
    const { queue: initialQueue, loading, submitReview } = useLearningSession(userId, languageId, listId, mode);

    // UI State
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);
    const [stats, setStats] = useState({ reviewed: 0, correct: 0 });
    const [isSessionComplete, setIsSessionComplete] = useState(false);

    // Local queue state for dynamic requeuing
    const [queue, setQueue] = useState(initialQueue);

    // Sync with initial queue when it loads
    useEffect(() => {
        if (initialQueue.length > 0) {
            setQueue(initialQueue);
        }
    }, [initialQueue]);

    const router = useRouter();



    // UI Logic: Handle User Interaction
    const handleReview = async (rating: 1 | 2 | 3 | 4) => {
        const currentCard = queue[currentIndex];
        await submitReview(currentCard, rating);

        setStats(prev => ({
            reviewed: prev.reviewed + 1,
            correct: rating > 1 ? prev.correct + 1 : prev.correct
        }));

        // If rating = 1 (Again), requeue the card at the end
        if (rating === 1) {
            setQueue(prev => {
                const updated = [...prev];
                // Add current card to end of queue
                updated.push(currentCard);
                return updated;
            });
        }

        // Move to next
        if (currentIndex + 1 < queue.length) {
            setCurrentIndex(currentIndex + 1);
            setIsFlipped(false);
        } else {
            // Session complete!
            setIsSessionComplete(true);
        }
    };

    // Render States
    if (loading) {
        return <div className="flex h-96 items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-indigo-600" /></div>;
    }

    // Session Complete or No Words
    if (isSessionComplete || (queue.length === 0 && !loading)) {
        const hasWords = queue.length > 0;

        if (!hasWords && stats.reviewed === 0) {
            // No words available - could be completed or no words in list
            return (
                <div className="max-w-md mx-auto text-center py-20">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center mx-auto mb-6">
                        <Trophy className="w-12 h-12 text-white" />
                    </div>
                    <h2 className="text-3xl font-bold mb-2">Đã hoàn thành!</h2>
                    <p className="text-gray-500 mb-6">
                        Bạn đã học hết tất cả từ trong bộ này.
                        {' '}Các từ sẽ được review lại theo lịch SRS.
                    </p>
                    <div className="space-y-3">
                        <button
                            onClick={handleBack}
                            className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-indigo-700 hover:to-violet-700 transition"
                        >
                            Chọn bộ từ khác
                        </button>
                        <button
                            onClick={() => router.push('/dashboard')}
                            className="w-full text-gray-600 hover:text-black font-medium"
                        >
                            Về Dashboard
                        </button>
                    </div>
                </div>
            );
        }

        return (
            <div className="max-w-md mx-auto text-center py-20 animate-in fade-in zoom-in duration-500">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center mx-auto mb-6">
                    <Trophy className="w-12 h-12 text-white" />
                </div>

                <h2 className="text-3xl font-bold mb-2">Hoàn thành!</h2>
                <p className="text-gray-500 mb-6">
                    Bạn đã hoàn thành phiên học hôm nay! 🎉
                </p>

                <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-2xl mb-8">
                    <div className="text-5xl font-black mb-2">
                        {stats.reviewed}
                    </div>
                    <div className="text-lg text-gray-500">
                        Từ đã ôn tập
                    </div>
                    <div className="mt-4 text-sm text-gray-600">
                        Accuracy: {stats.reviewed > 0 ? Math.round((stats.correct / stats.reviewed) * 100) : 0}%
                    </div>
                </div>

                <div className="space-y-3">
                    <p className="text-sm text-green-600 dark:text-green-400 mb-4">
                        ✅ Bạn có thể chọn bộ từ khác để học tiếp
                    </p>
                    <button
                        onClick={handleBack}
                        className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white px-6 py-3 rounded-xl font-bold hover:from-indigo-700 hover:to-violet-700 shadow-lg hover:shadow-xl transition"
                    >
                        Chọn bộ từ mới
                    </button>
                    <button
                        onClick={() => router.push('/dashboard')}
                        className="w-full text-gray-600 hover:text-black font-medium"
                    >
                        Về Dashboard
                    </button>
                </div>
            </div>
        );
    }

    // Main UI
    return (
        <div className="flex flex-col items-center w-full pb-24 md:pb-32">
            {/* Progress Bar */}
            <div className="w-full max-w-xl h-2 bg-gray-100 dark:bg-gray-800 rounded-full mb-6 md:mb-10 overflow-hidden mx-4">
                <div
                    className="h-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)] transition-all duration-300 ease-out"
                    style={{ width: `${((currentIndex) / queue.length) * 100}%` }}
                />
            </div>

            <div className="w-full px-4">
                <Flashcard
                    data={queue[currentIndex]}
                    isFlipped={isFlipped}
                    onFlip={() => setIsFlipped(!isFlipped)}
                />
            </div>

            <div className={`transition-all duration-300 ${isFlipped ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
                <SRSActions onRate={handleReview} />
            </div>

            {!isFlipped && (
                <p className="mt-8 text-sm text-gray-400">
                    Tap card to see answer
                </p>
            )}
        </div>
    );
}
