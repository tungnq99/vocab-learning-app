'use client';

import { useState } from "react";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, LayoutDashboard, BookOpen, FolderOpen, Trophy, Settings, LogOut, PenTool } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { GlobalReviewNotification } from './global-review-notification';

export function MobileHeader() {
    const [isOpen, setIsOpen] = useState(false);
    const router = useRouter();
    const supabase = createClient();

    const pathname = usePathname();

    const navItems = [
        { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { href: '/learn', label: 'Learn Words', icon: BookOpen },
        { href: '/writing', label: 'Writing Practice', icon: PenTool },
        { href: '/lists', label: 'My Lists', icon: FolderOpen },
        { href: '/achievements', label: 'Achievements', icon: Trophy },
        { href: '/settings', label: 'Settings', icon: Settings },
    ];

    const handleLogout = async () => {
        await supabase.auth.signOut();
        router.push('/login');
        router.refresh();
        toast.success('Logged out');
    };

    return (
        <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 p-4 md:hidden sticky top-0 z-50">
            <div className="flex justify-between items-center">
                <Link href="/dashboard" className="font-bold text-xl bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
                    VocabMaster
                </Link>
                <div className="flex items-center gap-2">
                    <GlobalReviewNotification />
                    <button
                        onClick={() => setIsOpen(true)}
                        className="p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"
                    >
                        <Menu className="w-6 h-6" />
                    </button>
                </div>
            </div>

            {/* Overlay Menu */}
            {isOpen && (
                <div className="fixed inset-0 bg-white/95 dark:bg-gray-950/95 backdrop-blur-sm z-50 flex flex-col p-6 animate-in fade-in slide-in-from-top-5 duration-200">
                    <div className="flex justify-between items-center mb-8">
                        <span className="font-bold text-xl text-gray-900 dark:text-white">Menu</span>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full"
                        >
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    <nav className="flex-1 space-y-4">
                        {navItems.map((item) => {
                            const isActive = pathname === item.href;
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setIsOpen(false)}
                                    className={`flex items-center gap-4 p-4 text-lg font-medium rounded-xl transition-all ${isActive
                                        ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400"
                                        : "text-gray-700 dark:text-gray-200 bg-gray-50 dark:bg-gray-900 hover:bg-gray-100 dark:hover:bg-gray-800"
                                        }`}
                                >
                                    <item.icon className={`w-6 h-6 ${isActive ? "text-indigo-600" : "text-gray-500"}`} />
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>

                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 p-4 text-red-600 font-medium hover:bg-red-50 dark:hover:bg-red-900/10 rounded-xl transition-colors mt-auto"
                    >
                        <LogOut className="w-5 h-5" />
                        Sign Out
                    </button>
                </div>
            )}
        </header>
    );
}
