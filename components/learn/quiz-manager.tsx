import { useState } from 'react';
import { useQuizSession } from './use-quiz-session';
import { QuizGame } from './quiz-game';
import { Loader2, Trophy, RotateCw } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';

export function QuizManager({ userId, languageId, listId }: {
    userId: string;
    languageId: number;
    listId?: string;
}) {
    const { questions, loading } = useQuizSession(userId, languageId, listId, 10);
    const [isComplete, setIsComplete] = useState(false);
    const [finalScore, setFinalScore] = useState(0);
    const router = useRouter();
    const queryClient = useQueryClient();

    const handleComplete = (score: number) => {
        setFinalScore(score);
        setIsComplete(true);
    };

    const handleRetry = () => {
        // Reset local state
        setIsComplete(false);
        setFinalScore(0);

        // Invalidate query to fetch new questions
        queryClient.invalidateQueries({ queryKey: ['quiz-session', userId, languageId, listId] });
    };

    if (loading) {
        return (
            <div className="flex h-96 items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
            </div>
        );
    }

    if (questions.length === 0) {
        return (
            <div className="text-center py-20">
                <p className="text-gray-500">No quiz questions available right now.</p>
            </div>
        );
    }

    if (isComplete) {
        const percentage = Math.round((finalScore / questions.length) * 100);
        const isPerfect = finalScore === questions.length;

        return (
            <div className="max-w-md mx-auto text-center py-20 animate-in fade-in zoom-in duration-500">
                <div className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 ${isPerfect ? 'bg-yellow-100' : 'bg-indigo-100'
                    }`}>
                    <Trophy className={`w-12 h-12 ${isPerfect ? 'text-yellow-600' : 'text-indigo-600'}`} />
                </div>

                <h2 className="text-3xl font-bold mb-2">Quiz Complete!</h2>
                <p className="text-gray-500 mb-6">
                    {isPerfect ? '🎉 Perfect score!' : 'Great effort!'}
                </p>

                <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-2xl mb-8">
                    <div className="text-5xl font-black mb-2">
                        {finalScore}/{questions.length}
                    </div>
                    <div className="text-lg text-gray-500">
                        {percentage}% Correct
                    </div>
                </div>

                <div className="space-x-4">
                    <button
                        onClick={() => router.push('/dashboard')}
                        className="text-gray-600 hover:text-black font-medium"
                    >
                        Back Home
                    </button>
                    <button
                        onClick={handleRetry}
                        className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 shadow-lg hover:shadow-xl transition inline-flex items-center gap-2"
                    >
                        <RotateCw className="w-5 h-5" />
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    return <QuizGame questions={questions} onComplete={handleComplete} userId={userId} />;
}
