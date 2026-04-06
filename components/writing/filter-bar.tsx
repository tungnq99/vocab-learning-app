'use client';

import { X } from 'lucide-react';

interface FilterBarProps {
    patterns: Array<{
        pattern_id: string;
        pattern_name: string;
    }>;
    selectedPattern: string | null;
    selectedType: 'translation' | 'transformation' | null;
    selectedDifficulty: number | null;
    onPatternChange: (patternId: string | null) => void;
    onTypeChange: (type: 'translation' | 'transformation' | null) => void;
    onDifficultyChange: (level: number | null) => void;
    exerciseCounts: {
        byPattern: Record<string, number>;
        byType: {
            translation: number;
            transformation: number;
        };
        byDifficulty: Record<number, number>;
    };
}

export function FilterBar({
    patterns,
    selectedPattern,
    selectedType,
    selectedDifficulty,
    onPatternChange,
    onTypeChange,
    onDifficultyChange,
    exerciseCounts,
}: FilterBarProps) {
    const handleClearFilters = () => {
        onPatternChange(null);
        onTypeChange(null);
        onDifficultyChange(null);
    };

    const hasActiveFilters = selectedPattern !== null || selectedType !== null || selectedDifficulty !== null;

    return (
        <div className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-800 mb-6">
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                {/* Filter Controls */}
                <div className="flex flex-wrap gap-3 w-full md:w-auto">
                    {/* Pattern Filter */}
                    <div className="relative min-w-[200px]">
                        <select
                            value={selectedPattern || ''}
                            onChange={(e) => onPatternChange(e.target.value || null)}
                            className="w-full appearance-none bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                        >
                            <option value="">All Patterns</option>
                            {patterns.map((pattern) => (
                                <option key={pattern.pattern_id} value={pattern.pattern_id}>
                                    {pattern.pattern_name} ({exerciseCounts.byPattern[pattern.pattern_id] || 0})
                                </option>
                            ))}
                        </select>
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>

                    {/* Type Filter */}
                    <div className="relative min-w-[160px]">
                        <select
                            value={selectedType || ''}
                            onChange={(e) => onTypeChange(e.target.value as 'translation' | 'transformation' | null)}
                            className="w-full appearance-none bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                        >
                            <option value="">All Types</option>
                            <option value="translation">
                                Translation ({exerciseCounts.byType.translation})
                            </option>
                            <option value="transformation">
                                Transformation ({exerciseCounts.byType.transformation})
                            </option>
                        </select>
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>

                    {/* Difficulty Filter */}
                    <div className="relative min-w-[140px]">
                        <select
                            value={selectedDifficulty || ''}
                            onChange={(e) => onDifficultyChange(e.target.value ? Number(e.target.value) : null)}
                            className="w-full appearance-none bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                        >
                            <option value="">All Levels</option>
                            {[1, 2, 3, 4, 5].map((level) => (
                                <option key={level} value={level}>
                                    Level {level} ({exerciseCounts.byDifficulty[level] || 0})
                                </option>
                            ))}
                        </select>
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>
                </div>

                {/* Clear Filters Button */}
                {hasActiveFilters && (
                    <button
                        onClick={handleClearFilters}
                        className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-all"
                    >
                        <X className="w-4 h-4" />
                        Clear Filters
                    </button>
                )}
            </div>
        </div>
    );
}
