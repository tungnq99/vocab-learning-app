import { redirect } from 'next/navigation';
import { ListDetailClient } from '@/components/lists/list-detail-client';
import { createClient } from '@/lib/supabase/server';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Chi Tiết Bộ Từ | Vocab Learning',
};

export default async function ListDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const supabase = await createClient();

    // 1. Get Session
    const { data: { session } } = await supabase.auth.getSession();
    if (!session?.user) {
        redirect('/login');
    }
    const user = session.user;

    // 2. Get User Language
    const { data: userData } = await supabase
        .from('users')
        .select('learning_language_id')
        .eq('user_id', user.id)
        .single();
    const languageId = userData?.learning_language_id || 1;

    // 3. Get List Details
    const { data: listData, error: listError } = await supabase
        .from('learning_lists')
        .select('*')
        .eq('list_id', id)
        .single();

    if (listError || !listData) {
        return (
            <div className="min-h-screen flex items-center justify-center p-4">
                <div className="bg-red-50 text-red-600 p-6 rounded-xl max-w-lg text-center">
                    <h3 className="font-bold text-lg mb-2">Đã xảy ra lỗi</h3>
                    <p>{listError?.message || 'Không tìm thấy bộ từ'}</p>
                </div>
            </div>
        );
    }

    // 4. Check Ownership
    const isOwner = listData.created_by_user_id === user.id;

    // 5. Check Access for private lists
    if (!isOwner && !listData.is_public) {
        const { data: sub } = await supabase
            .from('user_lists')
            .select('id')
            .eq('user_id', user.id)
            .eq('list_id', id)
            .single();

        if (!sub) {
            return (
                <div className="min-h-screen flex items-center justify-center p-4">
                    <div className="bg-red-50 text-red-600 p-6 rounded-xl max-w-lg text-center">
                        <h3 className="font-bold text-lg mb-2">Không có quyền truy cập</h3>
                        <p>Bạn không có quyền xem bộ từ này (cần subscribe trước).</p>
                    </div>
                </div>
            );
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-indigo-50 dark:from-gray-950 dark:via-gray-900 dark:to-indigo-950">
            <ListDetailClient
                listId={id}
                listName={listData.list_name}
                userId={user.id}
                languageId={languageId}
                isOwner={isOwner}
            />
        </div>
    );
}
