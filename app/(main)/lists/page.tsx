import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { ListsContainer } from '@/components/lists/lists-container';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Bộ Từ Học | Vocab Learning',
    description: 'Quản lý và tổ chức từ vựng theo chủ đề',
};

export default async function ListsPage() {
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

    const languageId = userData?.learning_language_id || 1; // Default to English

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-indigo-50 dark:from-gray-950 dark:via-gray-900 dark:to-indigo-950">
            <ListsContainer userId={user.id} languageId={languageId} />
        </div>
    );
}
