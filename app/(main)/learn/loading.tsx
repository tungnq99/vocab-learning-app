import { Skeleton, SkeletonButton } from '@/components/ui/skeleton';

export default function LearnLoading() {
    return (
        <div className="max-w-4xl mx-auto">
            {/* Header Skeleton */}
            <div className="mb-8">
                <Skeleton className="h-8 w-48 mb-2" />
                <Skeleton className="h-4 w-64" />
            </div>

            {/* Mode Selection Skeleton */}
            <div className="flex gap-4 mb-6">
                <Skeleton className="h-10 w-32 rounded-lg" />
                <Skeleton className="h-10 w-32 rounded-lg" />
            </div>

            {/* Progress Bar Skeleton */}
            <Skeleton className="h-2 w-full rounded-full mb-8" />

            {/* Main Card Skeleton */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 p-8 mb-6">
                {/* Word/Question Area */}
                <div className="space-y-6">
                    <Skeleton className="h-12 w-3/4 mx-auto" />
                    <Skeleton className="h-6 w-1/2 mx-auto" />
                    <Skeleton className="h-4 w-2/3 mx-auto" />
                </div>

                {/* Answer Options Skeleton */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8">
                    {[...Array(4)].map((_, i) => (
                        <Skeleton key={i} className="h-14 rounded-lg" />
                    ))}
                </div>
            </div>

            {/* Action Buttons Skeleton */}
            <div className="flex justify-between">
                <SkeletonButton />
                <Skeleton className="h-10 w-32 rounded-lg" />
            </div>
        </div>
    );
}
