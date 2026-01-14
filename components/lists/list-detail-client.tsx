'use client';

import { useState } from 'react';
import { useListWords } from '@/components/lists/use-list-words';
import { AddWordForm } from '@/components/lists/add-word-form';
import { WordImportDialog } from '@/components/lists/word-import-dialog'; // Added import
import { useAlert } from '@/hooks/use-alert';
import { ListWord } from '@/types/learn';
import { ArrowLeft, Plus, Trash2, Loader2, Volume2, BookOpen, Upload } from 'lucide-react'; // Added Upload
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

interface ListDetailClientProps {
    listId: string;
    listName: string;
    userId: string;
    languageId: number;
    isOwner: boolean;
}

export function ListDetailClient({ listId, listName, userId, languageId, isOwner }: ListDetailClientProps) {
    const router = useRouter();
    const { showConfirm } = useAlert();
    const [isAddingWord, setIsAddingWord] = useState(false); // Renamed pickerOpen to isAddingWord
    const [isImporting, setIsImporting] = useState(false); // Added new state
    const { words, loading, removeWord, isRemoving, refetch } = useListWords(listId, userId);

    const playAudio = (word: ListWord) => {
        const utterance = new SpeechSynthesisUtterance(word.word_text);
        utterance.lang = 'en-US';
        window.speechSynthesis.speak(utterance);
    };

    const handleRemoveWord = async (wordId: string, wordText: string) => {
        const confirmed = await showConfirm({
            title: 'Xác nhận xóa',
            message: `Bạn có chắc chắn muốn xóa từ "${wordText}" khỏi bộ không?`,
            type: 'danger',
            confirmText: 'Xóa',
            cancelText: 'Hủy',
        });

        if (confirmed) {
            removeWord(wordId);
        }
    };

    return (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <button
                    onClick={() => router.push('/lists')}
                    className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition mb-4"
                >
                    <ArrowLeft className="w-5 h-5" />
                    <span>Quay lại</span>
                </button>

                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2">
                            {listName}
                        </h1>
                        <p className="text-gray-500 dark:text-gray-400">
                            {words.length} từ trong bộ
                        </p>
                    </div>

                    {isOwner && (
                        <div className="flex gap-3">
                            <button
                                onClick={() => setIsImporting(true)}
                                className="px-4 py-3 bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-700 rounded-xl font-semibold hover:border-indigo-500 transition flex items-center gap-2"
                            >
                                <Upload className="w-5 h-5" />
                                Import
                            </button>
                            <button
                                onClick={() => setIsAddingWord(true)}
                                className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-xl font-semibold hover:from-indigo-700 hover:to-violet-700 transition shadow-sm flex items-center gap-2"
                            >
                                <Plus className="w-5 h-5" />
                                Thêm Từ
                            </button>
                        </div>
                    )}
                </div>
            </motion.div>

            {/* Content */}
            {loading ? (
                <div className="flex justify-center items-center py-32">
                    <Loader2 className="w-12 h-12 animate-spin text-indigo-600" />
                </div>
            ) : words.length === 0 ? (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-32"
                >
                    <BookOpen className="w-20 h-20 text-gray-200 dark:text-gray-800 mx-auto mb-6" />
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                        Chưa có từ nào
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-md mx-auto">
                        {isOwner
                            ? 'Thêm từ vào bộ để bắt đầu học'
                            : 'Bộ từ này chưa có từ nào'}
                    </p>
                    {isOwner && (
                        <button
                            onClick={() => setIsAddingWord(true)}
                            className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-xl font-semibold hover:from-indigo-700 hover:to-violet-700 transition inline-flex items-center gap-2"
                        >
                            <Plus className="w-5 h-5" />
                            Thêm Từ Đầu Tiên
                        </button>
                    )}
                </motion.div>
            ) : (
                <div className="space-y-3">
                    {words.map((word, index) => (
                        <motion.div
                            key={word.list_word_id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.03 }}
                            className="bg-white dark:bg-gray-900 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-800 hover:shadow-md transition"
                        >
                            <div className="flex items-start gap-4">
                                {/* Word Info */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-start gap-3 mb-2">
                                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                                            {word.word_text}
                                        </h3>
                                        <button
                                            onClick={() => playAudio(word)}
                                            className="p-2 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded-lg hover:bg-indigo-100 dark:hover:bg-indigo-900/40 transition flex-shrink-0"
                                        >
                                            <Volume2 className="w-4 h-4" />
                                        </button>
                                    </div>

                                    {word.ipa_pronunciation && (
                                        <p className="text-sm text-gray-400 mb-2">
                                            /{word.ipa_pronunciation}/
                                        </p>
                                    )}

                                    {word.definition_text && (
                                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                                            {word.definition_text}
                                        </p>
                                    )}

                                    {word.translation_text && (
                                        <p className="text-sm text-indigo-600 dark:text-indigo-400 font-medium">
                                            → {word.translation_text}
                                        </p>
                                    )}
                                </div>

                                {/* Remove Button */}
                                {isOwner && (
                                    <button
                                        onClick={() => handleRemoveWord(word.list_word_id, word.word_text)}
                                        disabled={isRemoving}
                                        className="p-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition disabled:opacity-50 flex-shrink-0"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                )}
                            </div>

                            {/* Image */}
                            {word.image_url && (
                                <div className="mt-3">
                                    <img
                                        src={word.image_url}
                                        alt={word.word_text}
                                        className="w-full h-48 object-cover rounded-xl"
                                    />
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>
            )}

            {/* Add Word Dialog */}
            <AddWordForm
                isOpen={isAddingWord}
                onClose={() => setIsAddingWord(false)}
                listId={listId}
                onWordAdded={() => {
                    refetch();
                }}
            />

            {/* Import Dialog */}
            <WordImportDialog
                isOpen={isImporting}
                onClose={() => setIsImporting(false)}
                listId={listId}
                userId={userId}
                onImportComplete={() => {
                    refetch();
                }}
            />
        </div>
    );
}
