'use client';

import { useState } from 'react';
import { X, Plus, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { createClient } from '@/lib/supabase/client';
import { toast } from 'sonner';

interface AddWordFormProps {
    isOpen: boolean;
    onClose: () => void;
    listId: string;
    onWordAdded: () => void;
}

export function AddWordForm({ isOpen, onClose, listId, onWordAdded }: AddWordFormProps) {
    const [word, setWord] = useState('');
    const [definition, setDefinition] = useState('');
    const [translation, setTranslation] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const supabase = createClient();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!word.trim()) {
            toast.error('Vui lòng nhập từ vựng');
            return;
        }

        setIsSubmitting(true);

        try {
            const { data, error } = await supabase.rpc('create_and_add_word_to_list', {
                p_list_id: listId,
                p_word_text: word,
                p_language_id: 1, // English
                p_definition: definition || null,
                p_translation: translation || null,
            });

            if (error) throw error;

            toast.success(`Đã thêm từ "${word}"`);

            // Reset form
            setWord('');
            setDefinition('');
            setTranslation('');

            // Notify parent to refresh
            onWordAdded();
            onClose();
        } catch (err) {
            console.error('Error adding word:', err);
            toast.error('Không thể thêm từ. Vui lòng thử lại.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleClose = () => {
        if (!isSubmitting) {
            onClose();
            setWord('');
            setDefinition('');
            setTranslation('');
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={handleClose}
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        onClick={(e) => e.stopPropagation()}
                        className="bg-white dark:bg-gray-900 rounded-3xl p-6 max-w-lg w-full shadow-2xl"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                                Thêm Từ Mới
                            </h2>
                            <button
                                onClick={handleClose}
                                disabled={isSubmitting}
                                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Word */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                    Từ vựng <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    value={word}
                                    onChange={(e) => setWord(e.target.value)}
                                    placeholder="VD: abandon"
                                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:border-indigo-500 dark:focus:border-indigo-400 outline-none transition"
                                    autoFocus
                                    disabled={isSubmitting}
                                    required
                                />
                            </div>

                            {/* Definition */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                    Định nghĩa (Tiếng Anh)
                                </label>
                                <textarea
                                    value={definition}
                                    onChange={(e) => setDefinition(e.target.value)}
                                    placeholder="VD: to leave someone or something behind"
                                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:border-indigo-500 dark:focus:border-indigo-400 outline-none transition resize-none"
                                    rows={3}
                                    disabled={isSubmitting}
                                />
                            </div>

                            {/* Translation */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                    Dịch nghĩa (Tiếng Việt)
                                </label>
                                <input
                                    type="text"
                                    value={translation}
                                    onChange={(e) => setTranslation(e.target.value)}
                                    placeholder="VD: bỏ rơi, từ bỏ"
                                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:border-indigo-500 dark:focus:border-indigo-400 outline-none transition"
                                    disabled={isSubmitting}
                                />
                            </div>

                            {/* Actions */}
                            <div className="flex gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={handleClose}
                                    disabled={isSubmitting}
                                    className="flex-1 px-4 py-3 bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-white rounded-xl font-semibold hover:bg-gray-300 dark:hover:bg-gray-700 transition disabled:opacity-50"
                                >
                                    Hủy
                                </button>
                                <button
                                    type="submit"
                                    disabled={isSubmitting || !word.trim()}
                                    className="flex-1 px-4 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-xl font-semibold hover:from-indigo-700 hover:to-violet-700 transition disabled:opacity-50 flex items-center justify-center gap-2"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <Loader2 className="w-5 h-5 animate-spin" />
                                            Đang thêm...
                                        </>
                                    ) : (
                                        <>
                                            <Plus className="w-5 h-5" />
                                            Thêm Từ
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
