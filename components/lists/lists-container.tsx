'use client';

import { useState } from 'react';
import { ListCard } from './list-card';
import { CreateListDialog } from './create-list-dialog';
import { useUserLists } from './use-user-lists';
import { usePublicLists } from './use-public-lists';
import { useAlert } from '@/hooks/use-alert';
import { LearningList, CreateListInput, UpdateListInput } from '@/types/learn';
import { Plus, Loader2, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

interface ListsContainerProps {
    userId: string;
    languageId: number;
}

export function ListsContainer({ userId, languageId }: ListsContainerProps) {
    const router = useRouter();
    const { showConfirm } = useAlert();
    const [activeTab, setActiveTab] = useState<'my' | 'public'>('my');
    const [dialogOpen, setDialogOpen] = useState(false);
    const [editingList, setEditingList] = useState<LearningList | null>(null);

    const {
        lists: myLists,
        loading: loadingMyLists,
        createList,
        updateList,
        deleteList,
        subscribe,
        unsubscribe,
        isCreating,
        isUpdating
    } = useUserLists(userId, languageId);

    const { lists: publicLists, loading: loadingPublicLists } = usePublicLists(userId, languageId);

    const handleCreateList = (input: CreateListInput) => {
        createList(input);
        setDialogOpen(false);
    };

    const handleUpdateList = (input: UpdateListInput) => {
        if (!editingList) return;
        updateList({ listId: editingList.list_id, input });
        setDialogOpen(false);
        setEditingList(null);
    };

    const handleEdit = (list: LearningList) => {
        setEditingList(list);
        setDialogOpen(true);
    };

    const handleDelete = async (listId: string, listName: string) => {
        const confirmed = await showConfirm({
            title: 'Xác nhận xóa bộ từ',
            message: `Bạn có chắc chắn muốn xóa bộ từ "${listName}"? Hành động này không thể hoàn tác.`,
            type: 'danger',
            confirmText: 'Xóa',
            cancelText: 'Hủy',
        });

        if (confirmed) {
            deleteList(listId);
        }
    };

    const currentLists = activeTab === 'my' ? myLists : publicLists;
    const loading = activeTab === 'my' ? loadingMyLists : loadingPublicLists;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2">
                    Bộ Từ Học
                </h1>
                <p className="text-gray-500 dark:text-gray-400">
                    Tổ chức và quản lý từ vựng theo chủ đề
                </p>
            </motion.div>

            {/* Tabs + Create Button */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                {/* Tabs */}
                <div className="flex gap-2 p-1 bg-gray-100 dark:bg-gray-800 rounded-xl">
                    <button
                        onClick={() => setActiveTab('my')}
                        className={`px-4 py-2 rounded-lg font-semibold text-sm transition ${activeTab === 'my'
                            ? 'bg-white dark:bg-gray-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                            : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                            }`}
                    >
                        Của tôi ({myLists.length})
                    </button>
                    <button
                        onClick={() => setActiveTab('public')}
                        className={`px-4 py-2 rounded-lg font-semibold text-sm transition ${activeTab === 'public'
                            ? 'bg-white dark:bg-gray-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                            : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                            }`}
                    >
                        Khám phá ({publicLists.length})
                    </button>
                </div>

                {/* Create Button */}
                {activeTab === 'my' && (
                    <button
                        onClick={() => {
                            setEditingList(null);
                            setDialogOpen(true);
                        }}
                        className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-xl font-semibold hover:from-indigo-700 hover:to-violet-700 transition shadow-sm flex items-center justify-center gap-2"
                    >
                        <Plus className="w-5 h-5" />
                        Tạo Bộ Từ Mới
                    </button>
                )}
            </div>

            {/* Content */}
            {loading ? (
                <div className="flex justify-center items-center py-32">
                    <Loader2 className="w-12 h-12 animate-spin text-indigo-600" />
                </div>
            ) : currentLists.length === 0 ? (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-32"
                >
                    <BookOpen className="w-20 h-20 text-gray-200 dark:text-gray-800 mx-auto mb-6" />
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                        {activeTab === 'my' ? 'Chưa có bộ từ nào' : 'Chưa có public lists'}
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-md mx-auto">
                        {activeTab === 'my'
                            ? 'Tạo bộ từ đầu tiên để bắt đầu tổ chức từ vựng của bạn'
                            : 'Hiện chưa có bộ từ public nào. Hãy tạo và chia sẻ bộ từ của bạn!'}
                    </p>
                    {activeTab === 'my' && (
                        <button
                            onClick={() => setDialogOpen(true)}
                            className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-xl font-semibold hover:from-indigo-700 hover:to-violet-700 transition inline-flex items-center gap-2"
                        >
                            <Plus className="w-5 h-5" />
                            Tạo Bộ Từ Đầu Tiên
                        </button>
                    )}
                </motion.div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
                    {currentLists.map((list, index) => (
                        <motion.div
                            key={list.list_id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                        >
                            <ListCard
                                list={list}
                                onClick={() => router.push(`/lists/${list.list_id}`)}
                                onEdit={list.is_owner ? () => handleEdit(list) : undefined}
                                onDelete={list.is_owner ? () => handleDelete(list.list_id, list.list_name) : undefined}
                                onSubscribe={!list.is_owner && !list.is_subscribed ? () => subscribe(list.list_id) : undefined}
                                onUnsubscribe={!list.is_owner && list.is_subscribed ? () => unsubscribe(list.list_id) : undefined}
                            />
                        </motion.div>
                    ))}
                </div>
            )}

            {/* Create/Edit Dialog */}
            <CreateListDialog
                isOpen={dialogOpen}
                onClose={() => {
                    setDialogOpen(false);
                    setEditingList(null);
                }}
                onSubmit={(input) => {
                    if (editingList) {
                        handleUpdateList(input as UpdateListInput);
                    } else {
                        handleCreateList(input as CreateListInput);
                    }
                }}
                initialData={editingList || undefined}
                isLoading={isCreating || isUpdating}
            />
        </div>
    );
}
