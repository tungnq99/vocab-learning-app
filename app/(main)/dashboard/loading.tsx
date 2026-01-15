import { Skeleton, SkeletonCard } from '@/components/ui/skeleton';

export default function DashboardLoading() {
    return (
        <div className="max-w-7xl mx-auto space-y-6">
            {/* Header Skeleton */}
            <Skeleton className="h-10 w-64" />

            {/* Grid Skeleton */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                    <SkeletonCard key={i} />
                ))}
            </div>

            {/* Heatmap Skeleton */}
            <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
                <Skeleton className="h-6 w-48 mb-4" />
                <Skeleton className="h-32 w-full" />
            </div>
        </div>
    );
}
