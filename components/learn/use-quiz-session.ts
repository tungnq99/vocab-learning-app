'use client';

import { createClient } from '@/lib/supabase/client';
import { QuizQuestion } from '@/types/learn';
import { useQuery } from '@tanstack/react-query';
import { toast } from 'sonner';

export function useQuizSession(userId: string, languageId: number, listId?: string, limit: number = 10) {
    const supabase = createClient();

    const { data: questions = [], isLoading: loading, error } = useQuery({
        queryKey: ['quiz-session', userId, languageId, listId, limit],
        queryFn: async () => {
            const { data, error } = await supabase.rpc('get_quiz_questions', {
                p_user_id: userId,
                p_learn_lang_id: languageId,
                p_list_id: listId || null,
                p_limit: limit
            });

            if (error) throw error;
            return data as QuizQuestion[];
        },
        staleTime: Infinity,
        gcTime: 1000 * 60 * 30,
        refetchOnWindowFocus: false,
        refetchOnReconnect: false
    });

    if (error) {
        toast.error('Failed to load quiz');
    }

    return { questions, loading };
}
