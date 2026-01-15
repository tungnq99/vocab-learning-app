


import { createClient } from '@/lib/supabase/server';
import Link from 'next/link';
import { ActivityHeatmap } from '@/components/dashboard/activity-heatmap';

export default async function DashboardPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    const today = new Date().toISOString().split('T')[0];
    const ninetyDaysAgo = new Date();
    ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);

    // Parallel queries for independent data
    const [
        profileResult,
        vocabStatsResult,
        dailyStatsResult,
        reviewDueResult,
        activityDataResult
    ] = await Promise.all([
        // Query 1: User profile
        supabase
            .from('users')
            .select('full_name, daily_goal, total_xp, current_level, current_streak, active_list_id')
            .eq('user_id', user?.id)
            .single(),

        // Query 2: Vocabulary statistics
        supabase
            .from('user_words')
            .select('status')
            .eq('user_id', user?.id),

        // Query 3: Today's XP
        supabase
            .from('daily_stats')
            .select('xp_earned')
            .eq('user_id', user?.id)
            .eq('stat_date', today)
            .single(),

        // Query 4: Review due count
        supabase
            .from('user_words')
            .select('*', { count: 'exact', head: true })
            .eq('user_id', user?.id)
            .lte('next_review_at', new Date().toISOString()),

        // Query 5: Activity heatmap data
        supabase
            .from('daily_stats')
            .select('stat_date, xp_earned')
            .eq('user_id', user?.id)
            .gte('stat_date', ninetyDaysAgo.toISOString().split('T')[0])
            .order('stat_date', { ascending: true })
    ]);

    const profile = profileResult.data;
    const vocabStats = vocabStatsResult.data;
    const dailyStats = dailyStatsResult.data;
    const reviewDueCount = reviewDueResult.count;
    const activityData = activityDataResult.data;

    // Compute vocab stats
    const totalWords = vocabStats?.length || 0;
    const masteredWords = vocabStats?.filter(w => w.status === 'mastered').length || 0;
    const learningWords = vocabStats?.filter(w => w.status === 'learning' || w.status === 'review').length || 0;
    const newWords = vocabStats?.filter(w => w.status === 'new').length || 0;

    // Fetch active learning list (dependent on profile)
    let activeList = null;
    if (profile?.active_list_id) {
        const { data } = await supabase.rpc('get_user_lists', {
            p_user_id: user?.id
        });
        activeList = data?.find((list: any) => list.list_id === profile.active_list_id);
    }

    // Compute daily progress
    const dailyXP = dailyStats?.xp_earned || 0;
    const dailyGoal = profile?.daily_goal || 50;
    const dailyProgress = Math.min((dailyXP / dailyGoal) * 100, 100);

    // Calculate XP for level progression
    const currentLevel = profile?.current_level || 1;
    const totalXP = profile?.total_xp || 0;
    const xpForCurrentLevel = 100 * ((currentLevel - 1) ** 2);
    const xpForNextLevel = 100 * (currentLevel ** 2);
    const xpInCurrentLevel = totalXP - xpForCurrentLevel;
    const xpNeededForNextLevel = xpForNextLevel - xpForCurrentLevel;
    const levelProgress = (xpInCurrentLevel / xpNeededForNextLevel) * 100;

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                    Welcome back, {profile?.full_name || 'Learner'}! 👋
                </h1>
                <p className="text-gray-500 mt-2">
                    Daily Goal: {profile?.daily_goal || 50} XP
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
                    {/* Level & Total XP Progress */}
                    <div className="mb-6">
                        <div className="flex items-center justify-between mb-2">
                            <h3 className="font-bold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
                                Level {currentLevel}
                            </h3>
                            <span className="text-xs text-gray-400 font-medium">
                                {Math.floor(levelProgress)}%
                            </span>
                        </div>
                        <div className="h-3 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full transition-all duration-500"
                                style={{ width: `${levelProgress}%` }}
                            ></div>
                        </div>
                        <div className="mt-1.5 text-xs text-gray-500 font-medium">
                            {xpInCurrentLevel} / {xpNeededForNextLevel} XP to Level {currentLevel + 1}
                        </div>
                    </div>

                    {/* Daily XP Progress */}
                    <div className="pt-4 border-t border-gray-100 dark:border-gray-800">
                        <h3 className="font-semibold text-sm text-gray-600 dark:text-gray-400 mb-3">Daily Progress</h3>
                        <div className="h-2 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-indigo-500 rounded-full transition-all duration-500"
                                style={{ width: `${dailyProgress}%` }}
                            ></div>
                        </div>
                        <div className="mt-2 text-sm text-gray-500">{dailyXP} / {dailyGoal} XP</div>
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
                    <h3 className="font-semibold text-lg mb-4">Review Due</h3>
                    <div className="text-3xl font-bold text-indigo-600">
                        {reviewDueCount || 0} {reviewDueCount === 1 ? 'word' : 'words'}
                    </div>
                    <Link
                        href="/learn"
                        className="mt-4 block w-full py-2 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 font-medium rounded-lg hover:bg-indigo-100 dark:hover:bg-indigo-900/40 transition-colors text-center"
                    >
                        Start Review
                    </Link>
                </div>

                {/* Learning Streak */}
                <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold text-lg">Learning Streak</h3>
                        <span className="text-2xl">🔥</span>
                    </div>
                    <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500 mb-2">
                        {profile?.current_streak || 0}
                    </div>
                    <div className="text-sm text-gray-500">
                        {profile?.current_streak === 1 ? 'day' : 'days'} streak
                    </div>
                    <div className="mt-4 text-xs text-gray-400">
                        Keep learning daily to maintain your streak!
                    </div>
                </div>

                {/* Vocabulary Stats */}
                <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
                    <h3 className="font-semibold text-lg mb-4">Vocabulary</h3>
                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600 dark:text-gray-400">Total Words</span>
                            <span className="font-bold text-lg">{totalWords}</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-1">
                                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                                Mastered
                            </span>
                            <span className="font-semibold text-green-600">{masteredWords}</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-1">
                                <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                                Learning
                            </span>
                            <span className="font-semibold text-blue-600">{learningWords}</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-1">
                                <span className="w-2 h-2 rounded-full bg-gray-400"></span>
                                New
                            </span>
                            <span className="font-semibold text-gray-600">{newWords}</span>
                        </div>
                    </div>
                </div>

                {/* Active Learning List */}
                {activeList && (
                    <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
                        <h3 className="font-semibold text-lg mb-4">Active List</h3>
                        <div className="space-y-3">
                            <div className="text-xl font-bold text-indigo-600">
                                {activeList.list_name}
                            </div>
                            <div className="text-sm text-gray-500">
                                {activeList.word_count} words
                            </div>
                            {activeList.is_completed && (
                                <div className="inline-flex items-center gap-1 text-xs font-medium px-2 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-full">
                                    ✓ Completed
                                </div>
                            )}
                            <Link
                                href="/learn"
                                className="mt-4 block w-full py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors text-center"
                            >
                                Continue Learning
                            </Link>
                        </div>
                    </div>
                )}

                {/* Quick Actions */}
                <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
                    <h3 className="font-semibold text-lg mb-4">Quick Actions</h3>
                    <div className="space-y-2">
                        <Link
                            href="/learn"
                            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                        >
                            <span className="text-2xl">📚</span>
                            <span className="font-medium">Start Learning</span>
                        </Link>
                        <Link
                            href="/lists"
                            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                        >
                            <span className="text-2xl">📂</span>
                            <span className="font-medium">My Lists</span>
                        </Link>
                    </div>
                </div>


                {/* Activity Heatmap */}
                <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 md:col-span-2 lg:col-span-3">
                    <h3 className="font-semibold text-lg mb-4">Learning Activity</h3>
                    <ActivityHeatmap
                        data={activityData?.map(d => ({
                            date: d.stat_date,
                            xp: d.xp_earned
                        })) || []}
                    />
                </div>
            </div>
        </div>
    );
}
