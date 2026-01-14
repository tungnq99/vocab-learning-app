'use client';

import { useState } from 'react';
import { CreateListDialog } from './create-list-dialog';
import { useUserLists } from './use-user-lists';
import { CreateListInput, UpdateListInput } from '@/types/learn';
import { Plus, Check, Loader2, X, Lock, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import { createClient } from '@/lib/supabase/client';

interface AddToLearningListDialogProps {
    isOpen: boolean;
    onClose: () => void;
    wordId: string;
    userId: string;
    languageId: number;
}

export function AddToLearningListDialog({ isOpen, onClose, wordId, userId, languageId }: AddToLearningListDialogProps) {
    const [createDialogOpen, setCreateDialogOpen] = useState(false);
    const { lists, createList, isCreating } = useUserLists(userId, languageId);
    const [addingToListId, setAddingToListId] = useState<string | null>(null);

    // Independent add function to avoid hook complexity
    const addToFilter = async (listId: string) => {
        setAddingToListId(listId);
        try {
            const supabase = createClient();
            const { data, error } = await supabase.rpc('add_word_to_list', {
                p_list_id: listId,
                p_word_id: wordId,
                p_user_id: userId
            });

            if (error) throw error;

            if (data === true) {
                toast.success('Đã thêm từ vào bộ!');
                onClose();
            } else {
                toast.info('Từ đã có trong bộ này rồi');
            }
        } catch (err) {
            console.error(err);
            toast.error('Lỗi khi thêm từ');
        } finally {
            setAddingToListId(null);
        }
    };

    const handleCreateList = (input: CreateListInput | UpdateListInput) => {
        createList(input as CreateListInput, {
            onSuccess: () => {
                setCreateDialogOpen(false);
                // Optionally auto-add word to new list here if we got the ID back, 
                // but for now just letting user select the new list is fine.
            }
        });
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <div className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm" onClick={onClose} />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white dark:bg-gray-900 rounded-xl shadow-xl z-50 overflow-hidden"
                    >
                        <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
                            <h3 className="font-bold text-lg">Thêm vào Bộ từ</h3>
                            <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="p-4 max-h-[60vh] overflow-y-auto">
                            <button
                                onClick={() => setCreateDialogOpen(true)}
                                className="w-full mb-4 flex items-center gap-3 p-3 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-700 text-gray-500 hover:border-indigo-500 hover:text-indigo-600 transition group"
                            >
                                <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center group-hover:bg-indigo-50 dark:group-hover:bg-indigo-900/30">
                                    <Plus className="w-5 h-5" />
                                </div>
                                <span className="font-medium">Tạo bộ từ mới</span>
                            </button>

                            <div className="space-y-2">
                                <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Bộ từ của bạn</h4>
                                {lists.length === 0 ? (
                                    <p className="text-center text-gray-500 py-4 italic">Chưa có bộ từ nào</p>
                                ) : (
                                    lists.map(list => (
                                        <button
                                            key={list.list_id}
                                            onClick={() => addToFilter(list.list_id)}
                                            disabled={!!addingToListId}
                                            className="w-full flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-xl transition text-left"
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 flex items-center justify-center">
                                                    {list.is_public ? <Globe className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
                                                </div>
                                                <div>
                                                    <p className="font-medium text-gray-900 dark:text-white line-clamp-1">{list.list_name}</p>
                                                    <p className="text-xs text-gray-500">{list.word_count || 0} từ</p>
                                                </div>
                                            </div>
                                            {addingToListId === list.list_id && (
                                                <Loader2 className="w-5 h-5 animate-spin text-indigo-600" />
                                            )}
                                        </button>
                                    ))
                                )}
                            </div>
                        </div>
                    </motion.div>

                    <CreateListDialog
                        isOpen={createDialogOpen}
                        onClose={() => setCreateDialogOpen(false)}
                        onSubmit={handleCreateList}
                        isLoading={isCreating}
                    />
                </>
            )}
        </AnimatePresence>
    );
}
