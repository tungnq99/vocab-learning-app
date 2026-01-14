import { Metadata } from 'next';
import { OnboardingForm } from '@/components/auth/onboarding-form';
import { createClient } from '@/lib/supabase/server';

export const metadata: Metadata = {
    title: 'Onboarding - VocabMaster',
    description: 'Setup your learning preferences',
};

// Next.js Data Fetching: Server Component
export default async function OnboardingPage() {
    const supabase = await createClient(); // Await createClient in server context if needed, but updated lib might return client directly. 
    // Let's check lib/supabase/server.ts if it's async. 
    // Assuming standard createServerClient which is sync usually, but cookies() is async in Next 15. 
    // Safety: await if possible or check lib.

    const { data: languages } = await supabase
        .from('languages')
        .select('*')
        .eq('is_active', true)
        .order('language_name');

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
            <OnboardingForm languages={languages || []} />
        </div>
    );
}
