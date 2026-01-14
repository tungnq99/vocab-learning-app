'use client';

import { useState } from 'react';
import { LearningList } from '@/types/learn';
import { Users, BookOpen, Lock, Globe, Trash2, Edit } from 'lucide-react';
import { motion } from 'framer-motion';

interface ListCardProps {
    list: LearningList;
    onEdit?: () => void;
    onDelete?: () => void;
    onSubscribe?: () => void;
    onUnsubscribe?: () => void;
    onClick?: () => void;
}

export function ListCard({ list, onEdit, onDelete, onSubscribe, onUnsubscribe, onClick }: ListCardProps) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <motion.div
            whileHover={{ scale: 1.02, y: -4 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClick}
            className="bg-white dark:bg-gray-900 rounded-2xl p-5 shadow-md hover:shadow-xl transition-all cursor-pointer border border-gray-100 dark:border-gray-800 group"
        >
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
                <div className="flex-1 min-w-0">
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-1">
                        {list.list_name}
                    </h3>
                    {list.description && (
                        <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
                            {list.description}
                        </p>
                    )}
                </div>

                {/* Public/Private Badge */}
                <div className={`ml-3 p-1.5 rounded-lg flex-shrink-0 ${list.is_public
                    ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                    }`}>
                    {list.is_public ? <Globe className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                </div>
            </div>

            {/* Metadata */}
            <div className="flex items-center gap-4 mb-3 text-sm text-gray-500 dark:text-gray-400">
                <div className="flex items-center gap-1">
                    <BookOpen className="w-4 h-4" />
                    <span>{list.word_count} từ</span>
                </div>
                {list.is_public && (
                    <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        <span>{list.subscriber_count}</span>
                    </div>
                )}
            </div>

            {/* Category Badge */}
            {list.category && (
                <div className="mb-3">
                    <span className="inline-block px-2.5 py-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-xs font-semibold rounded-lg">
                        {list.category}
                    </span>
                </div>
            )}

            {/* Creator Info */}
            {list.created_by_username && !list.is_owner && (
                <p className="text-xs text-gray-400 mb-3">
                    Tạo bởi: <span className="font-medium">{list.created_by_username}</span>
                </p>
            )}

            {/* Actions */}
            <div className="flex gap-2 pt-3 border-t border-gray-100 dark:border-gray-800">
                {list.is_owner ? (
                    <>
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                onEdit?.();
                            }}
                            className="flex-1 py-2 px-3 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-xl font-semibold text-sm hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition flex items-center justify-center gap-2"
                        >
                            <Edit className="w-4 h-4" />
                            Sửa
                        </button>
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                onDelete?.();
                            }}
                            className="flex-1 py-2 px-3 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-xl font-semibold text-sm hover:bg-red-100 dark:hover:bg-red-900/50 transition flex items-center justify-center gap-2"
                        >
                            <Trash2 className="w-4 h-4" />
                            Xóa
                        </button>
                    </>
                ) : list.is_subscribed ? (
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onUnsubscribe?.();
                        }}
                        onMouseEnter={() => setIsHovered(true)}
                        onMouseLeave={() => setIsHovered(false)}
                        className={`w-full py-2 px-3 rounded-xl font-semibold text-sm transition ${isHovered
                            ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                            : 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'
                            }`}
                    >
                        {isHovered ? 'Bỏ subscribe' : 'Đã subscribe'}
                    </button>
                ) : (
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onSubscribe?.();
                        }}
                        className="w-full py-2 px-3 bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-xl font-semibold text-sm hover:from-indigo-700 hover:to-violet-700 transition shadow-sm"
                    >
                        Subscribe
                    </button>
                )}
            </div>
        </motion.div>
    );
}
