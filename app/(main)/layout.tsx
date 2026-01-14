import { MobileHeader } from '@/components/layout/mobile-header';
import { Sidebar } from '@/components/layout/sidebar';
import { NProgressProvider } from '@/components/providers/nprogress-provider';
import '@/app/nprogress.css';
import { Suspense } from 'react';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <Suspense fallback={null}>
            <NProgressProvider>
                <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col md:flex-row">
                    {/* Sidebar (Desktop) */}
                    <Sidebar />

                    {/* Mobile Header */}
                    <MobileHeader />

                    {/* Main Content */}
                    <main className="flex-1 overflow-auto w-full">
                        <div className="p-4 md:p-8 max-w-7xl mx-auto">
                            {children}
                        </div>
                    </main>
                </div>
            </NProgressProvider>
        </Suspense>
    );
}
