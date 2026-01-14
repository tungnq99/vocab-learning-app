import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { ProfileSettings } from '@/components/settings/profile-settings';
import { DailyGoalSettings } from '@/components/settings/daily-goal-settings';

export default async function SettingsPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        redirect('/login');
    }

    // Fetch user profile
    const { data: profile } = await supabase
        .from('users')
        .select('full_name, daily_goal')
        .eq('user_id', user.id)
        .single();

    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                    Settings
                </h1>
                <p className="text-gray-500 mt-2">
                    Manage your account preferences
                </p>
            </div>

            <div className="space-y-6">
                {/* Profile Settings */}
                <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 p-6">
                    <h2 className="text-xl font-semibold mb-4">Profile</h2>
                    <ProfileSettings
                        userId={user.id}
                        currentName={profile?.full_name || ''}
                        email={user.email || ''}
                    />
                </div>

                {/* Learning Preferences */}
                <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 p-6">
                    <h2 className="text-xl font-semibold mb-4">Learning Preferences</h2>
                    <DailyGoalSettings
                        userId={user.id}
                        currentGoal={profile?.daily_goal || 50}
                    />
                </div>

                {/* Account Actions */}
                <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 p-6">
                    <h2 className="text-xl font-semibold mb-4">Account</h2>
                    <form action="/auth/signout" method="post">
                        <button
                            type="submit"
                            className="px-4 py-2 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 font-medium rounded-lg hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors"
                        >
                            Sign Out
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
