'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Info, CheckCircle, XCircle } from 'lucide-react';

export interface AlertDialogProps {
    isOpen: boolean;
    title: string;
    message: string;
    type?: 'info' | 'warning' | 'success' | 'danger';
    confirmText?: string;
    cancelText?: string;
    onConfirm: () => void;
    onCancel?: () => void;
    showCancel?: boolean;
}

export function AlertDialog({
    isOpen,
    title,
    message,
    type = 'info',
    confirmText = 'OK',
    cancelText = 'Hủy',
    onConfirm,
    onCancel,
    showCancel = false,
}: AlertDialogProps) {
    const icons = {
        info: <Info className="w-12 h-12 text-blue-500" />,
        warning: <AlertTriangle className="w-12 h-12 text-yellow-500" />,
        success: <CheckCircle className="w-12 h-12 text-green-500" />,
        danger: <XCircle className="w-12 h-12 text-red-500" />,
    };

    const buttonStyles = {
        info: 'bg-blue-600 hover:bg-blue-700',
        warning: 'bg-yellow-600 hover:bg-yellow-700',
        success: 'bg-green-600 hover:bg-green-700',
        danger: 'bg-red-600 hover:bg-red-700',
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onCancel || onConfirm}
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
                    />

                    {/* Dialog */}
                    <div className="fixed inset-0 flex items-center justify-center z-50 p-4 pointer-events-none">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-md w-full p-6 pointer-events-auto"
                        >
                            {/* Icon */}
                            <div className="flex justify-center mb-4">
                                {icons[type]}
                            </div>

                            {/* Title */}
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white text-center mb-3">
                                {title}
                            </h3>

                            {/* Message */}
                            <p className="text-gray-600 dark:text-gray-400 text-center mb-6">
                                {message}
                            </p>

                            {/* Actions */}
                            <div className="flex gap-3">
                                {showCancel && onCancel && (
                                    <button
                                        onClick={onCancel}
                                        className="flex-1 px-4 py-3 bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-white rounded-xl font-semibold hover:bg-gray-300 dark:hover:bg-gray-700 transition"
                                    >
                                        {cancelText}
                                    </button>
                                )}
                                <button
                                    onClick={onConfirm}
                                    className={`flex-1 px-4 py-3 text-white rounded-xl font-semibold transition ${buttonStyles[type]}`}
                                >
                                    {confirmText}
                                </button>
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
}
