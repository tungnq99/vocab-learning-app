'use client';

import { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { AlertDialog, AlertDialogProps } from '@/components/ui/alert-dialog';

interface AlertOptions {
    title: string;
    message: string;
    type?: 'info' | 'warning' | 'success' | 'danger';
    confirmText?: string;
    cancelText?: string;
}

interface AlertContextType {
    showAlert: (options: AlertOptions) => Promise<void>;
    showConfirm: (options: AlertOptions) => Promise<boolean>;
}

const AlertContext = createContext<AlertContextType | undefined>(undefined);

export function AlertProvider({ children }: { children: ReactNode }) {
    const [dialogProps, setDialogProps] = useState<AlertDialogProps>({
        isOpen: false,
        title: '',
        message: '',
        onConfirm: () => { },
    });

    const showAlert = useCallback((options: AlertOptions): Promise<void> => {
        return new Promise((resolve) => {
            setDialogProps({
                isOpen: true,
                title: options.title,
                message: options.message,
                type: options.type || 'info',
                confirmText: options.confirmText || 'OK',
                showCancel: false,
                onConfirm: () => {
                    setDialogProps((prev) => ({ ...prev, isOpen: false }));
                    resolve();
                },
            });
        });
    }, []);

    const showConfirm = useCallback((options: AlertOptions): Promise<boolean> => {
        return new Promise((resolve) => {
            setDialogProps({
                isOpen: true,
                title: options.title,
                message: options.message,
                type: options.type || 'warning',
                confirmText: options.confirmText || 'Xác nhận',
                cancelText: options.cancelText || 'Hủy',
                showCancel: true,
                onConfirm: () => {
                    setDialogProps((prev) => ({ ...prev, isOpen: false }));
                    resolve(true);
                },
                onCancel: () => {
                    setDialogProps((prev) => ({ ...prev, isOpen: false }));
                    resolve(false);
                },
            });
        });
    }, []);

    return (
        <AlertContext.Provider value={{ showAlert, showConfirm }}>
            {children}
            <AlertDialog {...dialogProps} />
        </AlertContext.Provider>
    );
}

export function useAlert() {
    const context = useContext(AlertContext);
    if (!context) {
        throw new Error('useAlert must be used within AlertProvider');
    }
    return context;
}
