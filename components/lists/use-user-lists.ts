'use client';

import { createClient } from '@/lib/supabase/client';
import { LearningList, CreateListInput, UpdateListInput } from '@/types/learn';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

export function useUserLists(userId: string, languageId: number) {
    const supabase = createClient();
    const queryClient = useQueryClient();

    // Fetch user's lists
    const { data: lists = [], isLoading, error } = useQuery({
        queryKey: ['user-lists', userId, languageId],
        queryFn: async () => {
            const { data, error } = await supabase.rpc('get_user_lists', {
                p_user_id: userId,
                p_language_id: languageId
            });

            if (error) throw error;
            return (data || []) as LearningList[];
        },
        staleTime: 1000 * 60 * 5, // 5 minutes
    });

    // Create list
    const createList = useMutation({
        mutationFn: async (input: CreateListInput) => {
            const { data, error } = await supabase
                .from('learning_lists')
                .insert({
                    list_name: input.list_name,
                    description: input.description,
                    category: input.category,
                    is_public: input.is_public,
                    created_by_user_id: userId,
                    language_id: languageId
                })
                .select()
                .single();

            if (error) throw error;
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['user-lists', userId, languageId] });
            toast.success('Đã tạo bộ từ mới!');
        },
        onError: () => {
            toast.error('Không thể tạo bộ từ');
        }
    });

    // Update list
    const updateList = useMutation({
        mutationFn: async ({ listId, input }: { listId: string; input: UpdateListInput }) => {
            const { data, error } = await supabase
                .from('learning_lists')
                .update({
                    list_name: input.list_name,
                    description: input.description,
                    category: input.category,
                    is_public: input.is_public,
                    updated_at: new Date().toISOString()
                })
                .eq('list_id', listId)
                .eq('created_by_user_id', userId) // Only owner can update
                .select()
                .single();

            if (error) throw error;
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['user-lists', userId, languageId] });
            toast.success('Đã cập nhật bộ từ!');
        },
        onError: () => {
            toast.error('Không thể cập nhật bộ từ');
        }
    });

    // Delete list
    const deleteList = useMutation({
        mutationFn: async (listId: string) => {
            const { error } = await supabase
                .from('learning_lists')
                .delete()
                .eq('list_id', listId)
                .eq('created_by_user_id', userId); // Only owner can delete

            if (error) throw error;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['user-lists', userId, languageId] });
            toast.success('Đã xóa bộ từ!');
        },
        onError: () => {
            toast.error('Không thể xóa bộ từ');
        }
    });

    // Subscribe to list
    const subscribe = useMutation({
        mutationFn: async (listId: string) => {
            const { data, error } = await supabase.rpc('subscribe_to_list', {
                p_list_id: listId,
                p_user_id: userId
            });

            if (error) throw error;
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['user-lists', userId, languageId] });
            queryClient.invalidateQueries({ queryKey: ['public-lists'] });
            toast.success('Đã subscribe bộ từ!');
        },
        onError: () => {
            toast.error('Không thể subscribe');
        }
    });

    // Unsubscribe from list
    const unsubscribe = useMutation({
        mutationFn: async (listId: string) => {
            const { data, error } = await supabase.rpc('unsubscribe_from_list', {
                p_list_id: listId,
                p_user_id: userId
            });

            if (error) throw error;
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['user-lists', userId, languageId] });
            queryClient.invalidateQueries({ queryKey: ['public-lists'] });
            toast.success('Đã unsubscribe!');
        },
        onError: () => {
            toast.error('Không thể unsubscribe');
        }
    });

    if (error) {
        toast.error('Không thể tải danh sách bộ từ');
    }

    return {
        lists,
        loading: isLoading,
        createList: createList.mutate,
        updateList: updateList.mutate,
        deleteList: deleteList.mutate,
        subscribe: subscribe.mutate,
        unsubscribe: unsubscribe.mutate,
        isCreating: createList.isPending,
        isUpdating: updateList.isPending,
        isDeleting: deleteList.isPending,
    };
}
