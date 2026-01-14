'use client';

import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import NProgress from 'nprogress';

// Configure NProgress
NProgress.configure({
    showSpinner: false,
    trickleSpeed: 200,
    minimum: 0.08,
});

export function NProgressProvider({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const searchParams = useSearchParams();

    useEffect(() => {
        // Start progress bar
        NProgress.start();

        // Complete progress bar after navigation
        NProgress.done();

        return () => {
            NProgress.done();
        };
    }, [pathname, searchParams]);

    return <>{children}</>;
}
