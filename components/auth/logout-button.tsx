'use client';

import { LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { toast } from 'sonner';

export function LogoutButton() {
    const router = useRouter();
    const supabase = createClient();

    const handleLogout = async () => {
        try {
            const { error } = await supabase.auth.signOut();
            if (error) throw error;

            toast.success('Logged out successfully');
            router.push('/login');
            router.refresh();
        } catch (error) {
            toast.error('Error logging out');
        }
    };

    return (
        <button
            onClick={handleLogout}
            className="flex items-center gap-2 p-2 text-gray-500 hover:text-red-600 transition-colors w-full rounded-md hover:bg-red-50 dark:hover:bg-red-900/10"
        >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Sign Out</span>
        </button>
    );
}
