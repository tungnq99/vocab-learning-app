'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import NProgress from 'nprogress';
import { ComponentProps, useTransition } from 'react';

export function ProgressLink({
    href,
    children,
    ...props
}: ComponentProps<typeof Link>) {
    const pathname = usePathname();
    const [isPending, startTransition] = useTransition();

    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        // Only show progress if navigating to different page
        if (pathname !== href) {
            NProgress.start();
        }

        // Call original onClick if exists
        props.onClick?.(e);
    };

    return (
        <Link href={href} {...props} onClick={handleClick}>
            {children}
        </Link>
    );
}
