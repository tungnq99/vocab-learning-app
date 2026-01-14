'use client';

import { useState, useEffect } from 'react';
import { CreateListInput, UpdateListInput } from '@/types/learn';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface CreateListDialogProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (input: CreateListInput | UpdateListInput) => void;
    initialData?: UpdateListInput & { list_name: string };
    isLoading?: boolean;
}

export function CreateListDialog({ isOpen, onClose, onSubmit, initialData, isLoading }: CreateListDialogProps) {
    const [formData, setFormData] = useState({
        list_name: initialData?.list_name || '',
        description: initialData?.description || '',
        category: initialData?.category || '',
        is_public: initialData?.is_public ?? false
    });

    // Sync formData with initialData when it changes
    useEffect(() => {
        if (isOpen) {
            if (initialData) {
                // Edit mode: populate with initialData
                setFormData({
                    list_name: initialData.list_name || '',
                    description: initialData.description || '',
                    category: initialData.category || '',
                    is_public: initialData.is_public ?? false
                });
            } else {
                // Create mode: reset to empty
                setFormData({
                    list_name: '',
                    description: '',
                    category: '',
                    is_public: false
                });
            }
        }
    }, [isOpen, initialData]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.list_name.trim()) return;

        onSubmit(formData);
    };

    const handleClose = () => {
        if (!isLoading) {
            onClose();
            // Reset form after animation
            setTimeout(() => {
                setFormData({
                    list_name: '',
                    description: '',
                    category: '',
                    is_public: false
                });
            }, 200);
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
                        className="bg-white dark:bg-gray-900 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                                {initialData ? 'Sửa Bộ Từ' : 'Tạo Bộ Từ Mới'}
                            </h2>
                            <button
                                onClick={handleClose}
                                disabled={isLoading}
                                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Name */}
                            <div>
                                <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
                                    Tên bộ từ *
                                </label>
                                <input
                                    type="text"
                                    value={formData.list_name}
                                    onChange={(e) => setFormData({ ...formData, list_name: e.target.value })}
                                    placeholder="Ví dụ: TOEIC Vocabulary"
                                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:border-indigo-500 dark:focus:border-indigo-400 outline-none transition"
                                    required
                                    disabled={isLoading}
                                />
                            </div>

                            {/* Description */}
                            <div>
                                <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
                                    Mô tả
                                </label>
                                <textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    placeholder="Mô tả ngắn về bộ từ này..."
                                    rows={3}
                                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:border-indigo-500 dark:focus:border-indigo-400 outline-none transition resize-none"
                                    disabled={isLoading}
                                />
                            </div>

                            {/* Category */}
                            <div>
                                <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
                                    Chủ đề
                                </label>
                                <select
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:border-indigo-500 dark:focus:border-indigo-400 outline-none transition"
                                    disabled={isLoading}
                                >
                                    <option value="">Chọn chủ đề (optional)</option>
                                    <option value="TOEIC">TOEIC</option>
                                    <option value="IELTS">IELTS</option>
                                    <option value="Business">Business</option>
                                    <option value="Travel">Travel</option>
                                    <option value="Academic">Academic</option>
                                    <option value="Daily">Daily Conversation</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>

                            {/* Public Toggle */}
                            <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                                <input
                                    type="checkbox"
                                    id="is_public"
                                    checked={formData.is_public}
                                    onChange={(e) => setFormData({ ...formData, is_public: e.target.checked })}
                                    className="w-5 h-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                                    disabled={isLoading}
                                />
                                <div className="flex-1">
                                    <label htmlFor="is_public" className="font-semibold text-gray-900 dark:text-white cursor-pointer">
                                        Công khai
                                    </label>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">
                                        Cho phép người khác xem và subscribe bộ từ này
                                    </p>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={handleClose}
                                    disabled={isLoading}
                                    className="flex-1 py-3 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-xl font-semibold hover:bg-gray-200 dark:hover:bg-gray-700 transition disabled:opacity-50"
                                >
                                    Hủy
                                </button>
                                <button
                                    type="submit"
                                    disabled={isLoading || !formData.list_name.trim()}
                                    className="flex-1 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-xl font-semibold hover:from-indigo-700 hover:to-violet-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isLoading ? 'Đang xử lý...' : (initialData ? 'Cập nhật' : 'Tạo mới')}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
