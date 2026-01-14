'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';

interface DailyGoalSettingsProps {
    userId: string;
    currentGoal: number;
}

export function DailyGoalSettings({ userId, currentGoal }: DailyGoalSettingsProps) {
    const [goal, setGoal] = useState(currentGoal);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

    const handleSave = async () => {
        setLoading(true);
        setMessage(null);

        try {
            const supabase = createClient();
            const { error } = await supabase
                .from('users')
                .update({ daily_goal: goal })
                .eq('user_id', userId);

            if (error) throw error;

            setMessage({ type: 'success', text: 'Daily goal updated successfully!' });
        } catch (error) {
            setMessage({ type: 'error', text: 'Failed to update daily goal' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-4">
            <div>
                <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                        Daily XP Goal
                    </label>
                    <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                        {goal} XP
                    </span>
                </div>

                <input
                    type="range"
                    min="10"
                    max="200"
                    step="10"
                    value={goal}
                    onChange={(e) => setGoal(parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />

                <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>10 XP</span>
                    <span>200 XP</span>
                </div>
            </div>

            {message && (
                <div className={`p-3 rounded-lg text-sm ${message.type === 'success'
                        ? 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400'
                        : 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400'
                    }`}>
                    {message.text}
                </div>
            )}

            <button
                onClick={handleSave}
                disabled={loading || goal === currentGoal}
                className="px-4 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
                {loading ? 'Saving...' : 'Save Changes'}
            </button>
        </div>
    );
}
