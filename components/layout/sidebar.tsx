'use client';

import { usePathname } from 'next/navigation';
import { LayoutDashboard, BookOpen, FolderOpen, Settings, PenTool } from 'lucide-react';
import { LogoutButton } from '@/components/auth/logout-button';
import { cn } from '@/lib/utils';
import { GlobalReviewNotification } from './global-review-notification';
import { ProgressLink } from '@/components/ui/progress-link';

export function Sidebar() {
    const pathname = usePathname();

    const navItems = [
        { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { href: '/learn', label: 'Learn Words', icon: BookOpen },
        { href: '/writing', label: 'Writing Practice', icon: PenTool },
        { href: '/lists', label: 'My Lists', icon: FolderOpen },
        { href: '/settings', label: 'Settings', icon: Settings },
    ];

    return (
        <aside className="w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 hidden md:flex flex-col h-screen sticky top-0">
            <div className="p-6">
                <ProgressLink href="/dashboard" className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
                    VocabMaster
                </ProgressLink>
            </div>

            <nav className="flex-1 px-4 space-y-2">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <ProgressLink
                            key={item.href}
                            href={item.href}
                            prefetch={true}
                            className={cn(
                                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium",
                                isActive
                                    ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400"
                                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                            )}
                        >
                            <item.icon className={cn("w-5 h-5", isActive && "text-indigo-600 dark:text-indigo-400")} />
                            {item.label}
                            {item.href === '/learn' && (
                                <div className="ml-auto">
                                    <GlobalReviewNotification />
                                </div>
                            )}
                        </ProgressLink>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-gray-100 dark:border-gray-800">
                <LogoutButton />
            </div>
        </aside>
    );
}
