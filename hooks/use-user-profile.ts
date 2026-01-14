import { useQuery } from '@tanstack/react-query';
import { createClient } from '@/lib/supabase/client';

export function useUserProfile() {
    const supabase = createClient();

    return useQuery({
        queryKey: ['user-profile'],
        queryFn: async () => {
            const { data: { user }, error: authError } = await supabase.auth.getUser();

            if (authError || !user) {
                return null;
            }

            const { data: profile, error: profileError } = await supabase
                .from('users')
                .select('learning_language_id, username, avatar_url, active_list_id')
                .eq('user_id', user.id)
                .single();

            if (profileError) {
                console.error('Error fetching profile:', profileError);
            }

            return {
                user,
                profile
            };
        },
        staleTime: 1000 * 60 * 5, // Cache for 5 minutes
        gcTime: 1000 * 60 * 30,   // Keep in cache for 30 minutes
        retry: false
    });
}
