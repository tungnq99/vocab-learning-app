import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { WritingContainer } from '@/components/writing/writing-container';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Luyện Viết | Vocab Learning',
    description: 'Practice writing skills with guided exercises',
};

export default async function WritingPage() {
    const supabase = await createClient();

    // Get user
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
        redirect('/login');
    }

    // Get user's learning language
    const { data: userData } = await supabase
        .from('users')
        .select('learning_language_id')
        .eq('user_id', user.id)
        .single();

    const languageId = userData?.learning_language_id || 1;

    return (
        <div className="min-h-screen">
            <WritingContainer userId={user.id} languageId={languageId} />
        </div>
    );
}
