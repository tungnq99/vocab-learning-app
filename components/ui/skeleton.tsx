import { cn } from '@/lib/utils';

interface SkeletonProps {
    className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
    return (
        <div className={cn('animate-pulse bg-gray-200 dark:bg-gray-800 rounded', className)} />
    );
}

export function SkeletonCard({ className }: SkeletonProps) {
    return (
        <div className={cn('bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800', className)}>
            <Skeleton className="h-6 w-32 mb-4" />
            <Skeleton className="h-16 w-full" />
        </div>
    );
}

export function SkeletonText({ className }: SkeletonProps) {
    return <Skeleton className={cn('h-4', className)} />;
}

export function SkeletonButton({ className }: SkeletonProps) {
    return <Skeleton className={cn('h-10 w-24 rounded-lg', className)} />;
}
