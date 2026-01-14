'use client';

import { createClient } from '@/lib/supabase/client';
import { ListWord } from '@/types/learn';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

export function useListWords(listId: string, userId: string) {
    const supabase = createClient();
    const queryClient = useQueryClient();

    // Fetch words in list
    const { data: words = [], isLoading, error, refetch } = useQuery({
        queryKey: ['list-words', listId],
        queryFn: async () => {
            const { data, error } = await supabase.rpc('get_list_words', {
                p_list_id: listId,
                p_user_id: userId
            });

            if (error) throw error;
            return (data || []) as ListWord[];
        },
        enabled: !!listId,
        staleTime: 1000 * 60 * 5,
    });

    // Add word to list
    const addWord = useMutation({
        mutationFn: async (wordId: string) => {
            const { data, error } = await supabase.rpc('add_word_to_list', {
                p_list_id: listId,
                p_word_id: wordId,
                p_user_id: userId
            });

            if (error) throw error;
            return data;
        },
        onSuccess: (success) => {
            if (success) {
                queryClient.invalidateQueries({ queryKey: ['list-words', listId] });
                queryClient.invalidateQueries({ queryKey: ['user-lists'] });
                toast.success('Đã thêm từ vào bộ!');
            } else {
                toast.info('Từ đã có trong bộ rồi');
            }
        },
        onError: () => {
            toast.error('Không thể thêm từ');
        }
    });

    // Remove word from list
    const removeWord = useMutation({
        mutationFn: async (listWordId: string) => {
            const { data, error } = await supabase.rpc('remove_word_from_list', {
                p_list_word_id: listWordId,
                p_user_id: userId
            });

            if (error) throw error;
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['list-words', listId] });
            queryClient.invalidateQueries({ queryKey: ['user-lists'] });
            toast.success('Đã xóa từ khỏi bộ!');
        },
        onError: () => {
            toast.error('Không thể xóa từ');
        }
    });

    if (error) {
        toast.error('Không thể tải danh sách từ');
    }

    return {
        words,
        loading: isLoading,
        addWord: addWord.mutate,
        removeWord: removeWord.mutate,
        isAdding: addWord.isPending,
        isRemoving: removeWord.isPending,
        refetch,
    };
}
