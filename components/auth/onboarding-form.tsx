'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Loader2, Globe, Target, CheckCircle2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { toast } from 'sonner';

// Define schema
const onboardingSchema = z.object({
    nativeLanguageId: z.string().min(1, 'Please select your native language'),
    learningLanguageId: z.string().min(1, 'Please select a language to learn'),
    dailyGoal: z.string(), // We'll parse this to int
}).refine(data => data.nativeLanguageId !== data.learningLanguageId, {
    message: "Learning language must be different from native language",
    path: ["learningLanguageId"],
});

type OnboardingValues = z.infer<typeof onboardingSchema>;

type Language = {
    language_id: number;
    language_name: string;
    flag_emoji: string;
};

interface OnboardingFormProps {
    languages: Language[];
}

export function OnboardingForm({ languages }: OnboardingFormProps) {
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();
    const supabase = createClient();

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm<OnboardingValues>({
        resolver: zodResolver(onboardingSchema),
        defaultValues: {
            dailyGoal: '50', // Default 50 XP
        },
    });

    const nativeLang = watch('nativeLanguageId');

    const onSubmit = async (data: OnboardingValues) => {
        setIsLoading(true);
        try {
            const { data: { user } } = await supabase.auth.getUser();

            if (!user) {
                toast.error('No user found');
                return;
            }

            // Use UPSERT to handle both cases:
            // 1. User created by trigger (update)
            // 2. User NOT created by trigger due to error/deletion (insert)
            // Generate a temporary username if creating new
            const username = user.user_metadata?.full_name?.toLowerCase().replace(/\s/g, '') || user.email?.split('@')[0] || 'user';

            const { error } = await supabase
                .from('users')
                .upsert({
                    user_id: user.id,
                    // email stored in auth.users, not public.users
                    username: username, // Added missing required field for new inserts
                    native_language_id: parseInt(data.nativeLanguageId),
                    learning_language_id: parseInt(data.learningLanguageId),
                    daily_goal: parseInt(data.dailyGoal),
                    current_level: 1,
                    total_xp: 0,
                    updated_at: new Date().toISOString()
                })
                .select();

            if (error) {
                toast.error(error.message);
                return;
            }

            // Update user metadata to flag profile as completed -> Helpers for Middleware
            await supabase.auth.updateUser({
                data: { profile_completed: true }
            });

            toast.success('Profile setup complete!');
            router.push('/dashboard');
            router.refresh();
        } catch (error) {
            console.error('Onboarding Error:', error);
            const message = error instanceof Error ? error.message : 'An unexpected error occurred';
            toast.error('Something went wrong: ' + message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-xl mx-auto py-10 px-4">
            <div className="mb-10 text-center">
                <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white mb-2">
                    Let's personalize your learning
                </h1>
                <p className="text-gray-500 dark:text-gray-400">
                    Tell us about your language goals
                </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">

                {/* Native Language */}
                <div className="space-y-3">
                    <label className="text-base font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                        <Globe className="w-5 h-5 text-indigo-500" />
                        What is your native language?
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                        {languages.map(lang => (
                            <label
                                key={lang.language_id}
                                className={`
                            relative flex items-center justify-between p-4 border rounded-xl cursor-pointer transition-all
                            ${nativeLang === String(lang.language_id)
                                        ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 ring-1 ring-indigo-600'
                                        : 'border-gray-200 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-700'}
                        `}
                            >
                                <input
                                    type="radio"
                                    value={String(lang.language_id)}
                                    {...register('nativeLanguageId')}
                                    className="sr-only"
                                />
                                <span className="flex items-center gap-2">
                                    <span className="text-2xl">{lang.flag_emoji}</span>
                                    <span className="font-medium text-gray-900 dark:text-gray-100">{lang.language_name}</span>
                                </span>
                                {nativeLang === String(lang.language_id) && (
                                    <CheckCircle2 className="w-5 h-5 text-indigo-600" />
                                )}
                            </label>
                        ))}
                    </div>
                    {errors.nativeLanguageId && (
                        <p className="text-sm text-red-500">{errors.nativeLanguageId.message}</p>
                    )}
                </div>

                {/* Learning Language */}
                <div className="space-y-3">
                    <label className="text-base font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                        <Target className="w-5 h-5 text-emerald-500" />
                        Which language do you want to learn?
                    </label>
                    <select
                        {...register('learningLanguageId')}
                        className="w-full p-3 border rounded-xl bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                    >
                        <option value="">Select a language...</option>
                        {languages.map(lang => (
                            <option key={lang.language_id} value={lang.language_id}>
                                {lang.flag_emoji} {lang.language_name}
                            </option>
                        ))}
                    </select>
                    {errors.learningLanguageId && (
                        <p className="text-sm text-red-500">{errors.learningLanguageId.message}</p>
                    )}
                </div>

                {/* Daily Goal */}
                <div className="space-y-3">
                    <label className="text-base font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                        <div className="w-5 h-5 flex items-center justify-center rounded-full bg-orange-100 text-orange-600 font-bold text-xs">XP</div>
                        Set your daily goal
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                        {[
                            { val: '30', label: 'Casual', xp: '30 XP' },
                            { val: '50', label: 'Regular', xp: '50 XP' },
                            { val: '100', label: 'Serious', xp: '100 XP' },
                        ].map((opt) => (
                            <label
                                key={opt.val}
                                className={`
                             text-center p-3 border rounded-xl cursor-pointer transition-all
                            ${watch('dailyGoal') === opt.val
                                        ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 ring-1 ring-indigo-600'
                                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'}
                        `}
                            >
                                <input
                                    type="radio"
                                    value={opt.val}
                                    {...register('dailyGoal')}
                                    className="sr-only"
                                />
                                <div className="font-semibold text-gray-900 dark:text-white">{opt.label}</div>
                                <div className="text-xs text-gray-500">{opt.xp} / day</div>
                            </label>
                        ))}
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-4 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/20 transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                    {isLoading ? (
                        <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            Saving Profile...
                        </>
                    ) : (
                        'Start Learning Now 🚀'
                    )}
                </button>
            </form>
        </div>
    );
}
