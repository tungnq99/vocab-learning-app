'use client';

import { useState, useEffect, useCallback } from 'react';
import { createClient } from '@/lib/supabase/client';
import { FlashcardData } from '@/types/learn';
import { calculateReview, INITIAL_SRS_STATE } from '@/lib/srs';
import { toast } from 'sonner';
import { useQuery } from '@tanstack/react-query';

// Custom Hook for Session Logic (Separation of Concerns)
export function useLearningSession(userId: string, languageId: number, listId?: string, mode: 'learn' | 'review' = 'learn') {
    const supabase = createClient();
    // Use React Query for caching and auto-fetching
    const { data: queue = [], isLoading: loading, error } = useQuery({
        queryKey: ['learning-session', userId, languageId, listId, mode],  // Include mode in cache key
        queryFn: async () => {
            const { data, error } = await supabase.rpc('get_learning_queue', {
                p_user_id: userId,
                p_learn_lang_id: languageId,
                p_limit: 20,
                p_list_id: listId || null,  // Pass listId to filter
                p_mode: mode // Pass mode
            });

            if (error) throw error;
            return data as FlashcardData[];
        },
        staleTime: Infinity, // Keep data fresh for the entire session
        gcTime: 1000 * 60 * 30, // Keep unused data in cache for 30 mins
        refetchOnWindowFocus: false, // Don't refetch when switching tabs
        refetchOnReconnect: false // Don't refetch on network reconnect
    });

    if (error) {
        toast.error('Failed to load session');
    }

    const submitReview = async (card: FlashcardData, rating: 1 | 2 | 3 | 4) => {
        try {
            // 1. Get existing state
            const { data: existingWord } = await supabase
                .from('user_words')
                .select('interval_days, ease_factor, repetition_count, user_word_id, correct_count, incorrect_count')
                .eq('user_id', userId)
                .eq('word_id', card.word_id)
                .maybeSingle();

            // 2. Calculate new SRS
            let srsInput = existingWord ? {
                interval: existingWord.interval_days,
                easeFactor: existingWord.ease_factor,
                repetition: existingWord.repetition_count
            } : { ...INITIAL_SRS_STATE };

            const newSRS = calculateReview(srsInput, rating);

            // 3. Prepare Payload
            const nextReviewDate = new Date();
            nextReviewDate.setDate(nextReviewDate.getDate() + newSRS.interval);

            const payload = {
                user_id: userId,
                word_id: card.word_id,
                mastery_level: rating === 4 ? 5 : (rating === 1 ? 0 : Math.min(5, (srsInput.repetition || 0) + 1)),
                status: newSRS.interval > 20 ? 'mastered' : (newSRS.interval > 1 ? 'review' : 'learning'),
                repetition_count: newSRS.repetition,
                ease_factor: newSRS.easeFactor,
                interval_days: newSRS.interval,
                last_reviewed_at: new Date().toISOString(),
                next_review_at: nextReviewDate.toISOString(),
                correct_count: (existingWord?.correct_count || 0) + (rating > 1 ? 1 : 0),
                incorrect_count: (existingWord?.incorrect_count || 0) + (rating === 1 ? 1 : 0)
            };

            // 4. Save
            const { error } = await supabase.from('user_words').upsert(payload, { onConflict: 'user_id, word_id' });
            if (error) throw error;

            // 5. Award XP for successful review (rating > 1 = Good/Easy)
            if (rating > 1) {
                try {
                    await supabase.rpc('add_xp', {
                        p_user_id: userId,
                        p_amount: 10,
                        p_activity_type: 'review'
                    });
                } catch (xpError) {
                    console.warn('Failed to add XP:', xpError);
                    // Don't block the main flow
                }
            }

        } catch (err) {
            console.error('SRS Save Error', err);
            toast.error('Failed to save progress');
        }
    };

    return { queue, loading, submitReview };
}
