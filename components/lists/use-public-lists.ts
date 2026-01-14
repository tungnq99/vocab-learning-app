'use client';

import { createClient } from '@/lib/supabase/client';
import { LearningList } from '@/types/learn';
import { useQuery } from '@tanstack/react-query';
import { toast } from 'sonner';

export function usePublicLists(userId: string, languageId: number) {
    const supabase = createClient();

    const { data: lists = [], isLoading, error } = useQuery({
        queryKey: ['public-lists', languageId, userId],
        queryFn: async () => {
            const { data, error } = await supabase.rpc('get_public_lists', {
                p_user_id: userId,
                p_language_id: languageId,
                p_limit: 50,
                p_offset: 0
            });

            if (error) throw error;
            return (data || []) as LearningList[];
        },
        staleTime: 1000 * 60 * 10, // 10 minutes
    });

    if (error) {
        toast.error('Không thể tải public lists');
    }

    return {
        lists,
        loading: isLoading,
    };
}
