'use client';

import { useQuery } from '@tanstack/react-query';
import { createClient } from '@/lib/supabase/client';
import { Bell } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

interface ReviewStats {
    total_due: number;
    learning_due: number;
    review_due: number;
}

export function ReviewNotification({ userId, languageId }: { userId: string; languageId: number }) {
    const supabase = createClient();
    const router = useRouter();

    const { data: stats } = useQuery({
        queryKey: ['review-stats', userId, languageId],
        queryFn: async () => {
            const { data, error } = await supabase.rpc('get_review_stats', {
                p_user_id: userId,
                p_language_id: languageId
            });

            if (error) throw error;
            return (data?.[0] || { total_due: 0, learning_due: 0, review_due: 0 }) as ReviewStats;
        },
        refetchInterval: 5 * 60 * 1000, // Refresh every 5 minutes
        staleTime: 2 * 60 * 1000 // Consider data stale after 2 minutes
    });

    if (!stats || stats.total_due === 0) {
        return null;
    }

    return (
        <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => router.push('/learn?mode=review')}
            className="relative p-2 rounded-lg bg-amber-50 dark:bg-amber-900/20 hover:bg-amber-100 dark:hover:bg-amber-900/30 transition-colors"
            aria-label={`${stats.total_due} cards due for review`}
        >
            <Bell className="w-5 h-5 text-amber-600 dark:text-amber-400" />

            {/* Badge with count */}
            <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1.5 flex items-center justify-center bg-red-500 text-white text-xs font-bold rounded-full">
                {stats.total_due > 99 ? '99+' : stats.total_due}
            </span>
        </motion.button>
    );
}
