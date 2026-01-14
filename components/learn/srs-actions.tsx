'use client';

import { useEffect } from 'react';
import { SRSRating } from '@/lib/srs';

interface SRSActionsProps {
    onRate: (rating: SRSRating) => void;
    disabled?: boolean;
}

export function SRSActions({ onRate, disabled }: SRSActionsProps) {
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (disabled) return;
            if (e.key === '1') onRate(1);
            if (e.key === '2') onRate(2);
            if (e.key === '3') onRate(3);
            if (e.key === '4') onRate(4);
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [onRate, disabled]);

    const actions = [
        {
            rating: 1 as SRSRating,
            label: 'Again',
            desc: '<1 min',
            color: 'bg-red-500 hover:bg-red-600 text-white border-red-700',
            key: '1'
        },
        {
            rating: 2 as SRSRating,
            label: 'Hard',
            desc: '2 days',
            color: 'bg-orange-500 hover:bg-orange-600 text-white border-orange-700',
            key: '2'
        },
        {
            rating: 3 as SRSRating,
            label: 'Good',
            desc: '4 days',
            color: 'bg-emerald-500 hover:bg-emerald-600 text-white border-emerald-700',
            key: '3'
        },
        {
            rating: 4 as SRSRating,
            label: 'Easy',
            desc: '7 days',
            color: 'bg-cyan-500 hover:bg-cyan-600 text-white border-cyan-700',
            key: '4'
        },
    ];

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-2xl mx-auto mt-8 px-4">
            {actions.map((action) => (
                <button
                    key={action.rating}
                    onClick={() => onRate(action.rating)}
                    disabled={disabled}
                    className={`
                        group relative flex flex-col items-center justify-center p-4 rounded-xl 
                        ${action.color} border-b-4 active:border-b-0 active:translate-y-1 transition-all
                        disabled:opacity-50 disabled:cursor-not-allowed
                        shadow-lg
                    `}
                >
                    <span className="font-bold text-lg">{action.label}</span>
                    <span className="text-xs opacity-90 font-medium">{action.desc}</span>

                    {/* Key Hint - Desktop Only */}
                    <div className="absolute top-1 right-2 text-[10px] font-bold opacity-30 hidden md:block border border-white/40 px-1 rounded">
                        {action.key}
                    </div>
                </button>
            ))}
        </div>
    );
}
