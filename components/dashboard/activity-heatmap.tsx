'use client';

interface ActivityDay {
    date: string;
    xp: number;
}

interface ActivityHeatmapProps {
    data: ActivityDay[];
}

export function ActivityHeatmap({ data }: ActivityHeatmapProps) {
    // Generate all days for last 90 days
    const days: ActivityDay[] = [];
    const today = new Date();

    for (let i = 89; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        const dateStr = date.toISOString().split('T')[0];

        const existingData = data.find(d => d.date === dateStr);
        days.push({
            date: dateStr,
            xp: existingData?.xp || 0
        });
    }

    // Get color based on XP amount
    const getColor = (xp: number) => {
        if (xp === 0) return 'bg-gray-100 dark:bg-gray-800';
        if (xp < 20) return 'bg-emerald-200 dark:bg-emerald-900/40';
        if (xp < 50) return 'bg-emerald-400 dark:bg-emerald-700/60';
        if (xp < 100) return 'bg-emerald-600 dark:bg-emerald-600/80';
        return 'bg-emerald-700 dark:bg-emerald-500';
    };

    const getDayLabel = (date: string) => {
        const d = new Date(date);
        return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    };

    const getDayOfWeek = (date: string) => {
        return new Date(date).getDay(); // 0=Sun, 1=Mon, ..., 6=Sat
    };

    // Group by weeks (7 days each) for simpler rendering
    const weeks: ActivityDay[][] = [];
    for (let i = 0; i < days.length; i += 7) {
        weeks.push(days.slice(i, i + 7));
    }

    return (
        <div className="w-full space-y-4">
            {/* Legend */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Less</span>
                    <div className="flex gap-1.5">
                        <div className="w-3.5 h-3.5 rounded bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700"></div>
                        <div className="w-3.5 h-3.5 rounded bg-emerald-200 dark:bg-emerald-900/50"></div>
                        <div className="w-3.5 h-3.5 rounded bg-emerald-400 dark:bg-emerald-700/70"></div>
                        <div className="w-3.5 h-3.5 rounded bg-emerald-600 dark:bg-emerald-600"></div>
                        <div className="w-3.5 h-3.5 rounded bg-emerald-700 dark:bg-emerald-500"></div>
                    </div>
                    <span className="text-xs font-medium text-gray-600 dark:text-gray-400">More</span>
                </div>
            </div>

            {/* Heatmap Grid - Simplified */}
            <div className="w-full overflow-x-auto">
                <div className="inline-flex gap-1 min-w-full">
                    {weeks.map((week, weekIndex) => (
                        <div key={weekIndex} className="flex flex-col gap-1">
                            {week.map((day) => (
                                <div
                                    key={day.date}
                                    className="w-3 h-3 sm:w-4 sm:h-4 rounded cursor-pointer relative group"
                                    title={`${getDayLabel(day.date)}: ${day.xp} XP`}
                                >
                                    {/* Actual colored cell */}
                                    <div className={`w-full h-full rounded ${getColor(day.xp)} transition-all`}></div>

                                    {/* Tooltip */}
                                    <div className="absolute left-1/2 bottom-full -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 shadow-lg">
                                        <div className="font-semibold">{day.xp} XP</div>
                                        <div className="text-gray-300 text-[10px]">{getDayLabel(day.date)}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>

            {/* Stats */}
            <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-800">
                <span className="text-sm text-gray-600 dark:text-gray-400">Last 90 days</span>
                <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
                    {days.reduce((sum, d) => sum + d.xp, 0).toLocaleString()} XP
                </span>
            </div>
        </div>
    );
}
