'use client';

import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { createClient } from '@/lib/supabase/client';
import { motion } from 'framer-motion';
import { FolderOpen, ChevronRight, Loader2, Lock, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';
import { useAlert } from '@/hooks/use-alert';
import { useUserProfile } from '@/hooks/use-user-profile';

interface List {
    list_id: string;
    list_name: string;
    description: string;
    word_count: number;
    is_completed?: boolean;
}

interface ListSelectorProps {
    userId: string;
    onSelect: (listId: string, listName: string) => void;
}

export function ListSelector({ userId, onSelect }: ListSelectorProps) {
    const supabase = createClient();
    const queryClient = useQueryClient();
    const { data: userData } = useUserProfile();
    const activeListId = userData?.profile?.active_list_id;

    // Local state only for the "confirm selection" logic if needed, 
    // but originally 'selectedId' was just for UI validation which we can simplify.
    // 'activeListId' is now derived from DB.

    const { data: lists = [], isLoading } = useQuery({
        queryKey: ['user-lists', userId],
        queryFn: async () => {
            const { data, error } = await supabase.rpc('get_user_lists', {
                p_user_id: userId
            });

            if (error) throw error;
            return (data || []) as List[];
        }
    });

    const handleSelect = async (listId: string, listName: string) => {
        // If clicking the current active list, just proceed without DB call
        if (activeListId === listId) {
            onSelect(listId, listName);
            return;
        }

        // If there's an active list and user tries to select different one
        if (activeListId && activeListId !== listId) {
            toast.error('Bạn đang học bộ từ khác. Hoàn thành hoặc hủy bộ hiện tại trước!');
            return;
        }

        try {
            // Set as active in DB
            const { error } = await supabase.rpc('set_active_list', {
                p_user_id: userId,
                p_list_id: listId
            });

            if (error) throw error;

            // Refresh profile to update activeListId
            await queryClient.invalidateQueries({ queryKey: ['user-profile'] });

            // Proceed
            onSelect(listId, listName);
        } catch (error) {
            console.error('Error setting active list:', error);
            toast.error('Không thể chọn bộ từ. Vui lòng thử lại.');
        }
    };

    const { showConfirm } = useAlert();

    const handleAbandonList = async () => {
        const confirmed = await showConfirm({
            title: 'Hủy bộ từ đang học?',
            message: 'Tiến độ hiện tại của bạn vẫn sẽ được giữ lại, nhưng bộ từ này sẽ không còn là "Active" nữa.',
            confirmText: 'Hủy bộ từ',
            cancelText: 'Quay lại',
            type: 'warning'
        });

        if (confirmed) {
            try {
                const { error } = await supabase.rpc('set_active_list', {
                    p_user_id: userId,
                    p_list_id: null
                });

                if (error) throw error;

                await queryClient.invalidateQueries({ queryKey: ['user-profile'] });
                toast.success('Đã hủy bộ từ hiện tại');
            } catch (error) {
                toast.error('Không thể hủy bộ từ.');
            }
        }
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center py-20">
                <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
            </div>
        );
    }

    if (lists.length === 0) {
        return (
            <div className="text-center py-20 px-4">
                <FolderOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Chưa có bộ từ nào</h3>
                <p className="text-gray-500">Hãy tạo bộ từ để bắt đầu học!</p>
            </div>
        );
    }

    const activeList = lists.find(l => l.list_id === activeListId);

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            {/* Header */}
            <div className="text-center mb-10">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="inline-block"
                >
                    <h2 className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-400 mb-3">
                        Chọn Bộ Từ Để Học
                    </h2>
                    <p className="text-gray-500 dark:text-gray-400 text-lg max-w-2xl mx-auto">
                        {activeList
                            ? 'Bạn đang có một bộ từ active. Hoàn thành nó hoặc chọn bộ khác.'
                            : 'Chọn bộ từ vựng bạn muốn ôn tập hôm nay.'}
                    </p>
                </motion.div>

                {activeList && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="mt-6 flex flex-col items-center gap-3"
                    >
                        <div className="flex items-center gap-2 px-4 py-2 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-full font-semibold text-sm">
                            <span className="relative flex h-2.5 w-2.5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-indigo-500"></span>
                            </span>
                            Đang học: {activeList.list_name}
                        </div>
                        <button
                            onClick={handleAbandonList}
                            className="text-sm text-gray-500 hover:text-red-500 transition-colors underline decoration-dotted underline-offset-4"
                        >
                            Hủy bộ từ này để chọn bộ khác
                        </button>
                    </motion.div>
                )}
            </div>

            {/* Grid of lists */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {lists.map((list, index) => {
                    const isLocked = activeListId && activeListId !== list.list_id;
                    const isActive = activeListId === list.list_id;

                    return (
                        <motion.button
                            key={list.list_id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            onClick={() => !isLocked && handleSelect(list.list_id, list.list_name)}
                            whileHover={!isLocked ? { scale: 1.02, translateY: -5 } : {}}
                            whileTap={!isLocked ? { scale: 0.98 } : {}}
                            disabled={isLocked || undefined}
                            className={`
                                relative w-full text-left rounded-3xl p-6 transition-all duration-300 overflow-hidden
                                ${isActive
                                    ? 'bg-gradient-to-br from-indigo-600 to-violet-600 shadow-xl shadow-indigo-500/30 ring-4 ring-indigo-200 dark:ring-indigo-900'
                                    : isLocked
                                        ? 'bg-gray-100 dark:bg-gray-800/50 opacity-60 cursor-not-allowed border border-gray-200 dark:border-gray-800'
                                        : 'bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 hover:shadow-xl hover:border-indigo-200 dark:hover:border-indigo-800'
                                }
                            `}
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className={`
                                    w-12 h-12 rounded-2xl flex items-center justify-center text-xl shadow-sm
                                    ${isActive
                                        ? 'bg-white/20 text-white backdrop-blur-sm'
                                        : 'bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 text-indigo-600 dark:text-indigo-400'}
                                `}>
                                    {isLocked ? <Lock className="w-5 h-5" /> : <FolderOpen className="w-6 h-6" />}
                                </div>

                                {isActive && (
                                    <span className="px-3 py-1 bg-white/20 text-white text-xs font-bold rounded-full backdrop-blur-md">
                                        ACTIVE
                                    </span>
                                )}
                            </div>

                            <h3 className={`text-xl font-bold mb-2 line-clamp-1 ${isActive ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
                                {list.list_name}
                            </h3>

                            <p className={`text-sm mb-4 line-clamp-2 ${isActive ? 'text-indigo-100' : 'text-gray-500 dark:text-gray-400'}`}>
                                {list.description || 'Không có mô tả'}
                            </p>

                            <div className={`mt-auto pt-4 border-t w-full flex items-center justify-between ${isActive ? 'border-white/20' : 'border-gray-100 dark:border-gray-800'}`}>
                                <div className={`flex items-center gap-2 text-sm font-medium ${isActive ? 'text-indigo-100' : 'text-gray-500 dark:text-gray-400'}`}>
                                    <span>{list.word_count} từ vựng</span>
                                    {list.is_completed && (
                                        <span className={`
                                            flex items-center gap-1 text-[10px] uppercase tracking-wide font-bold px-2 py-0.5 rounded-full
                                            ${isActive
                                                ? 'bg-emerald-400/20 text-emerald-200 border border-emerald-400/30'
                                                : 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800'}
                                        `}>
                                            <CheckCircle className="w-3 h-3" />
                                            Done
                                        </span>
                                    )}
                                </div>
                                {!isLocked && (
                                    <div className={`
                                        w-8 h-8 rounded-full flex items-center justify-center transition-transform group-hover:translate-x-1
                                        ${isActive ? 'bg-white text-indigo-600' : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white'}
                                    `}>
                                        <ChevronRight className="w-4 h-4" />
                                    </div>
                                )}
                            </div>
                        </motion.button>
                    );
                })}
            </div>
        </div>
    );
}
