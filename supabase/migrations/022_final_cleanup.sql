-- Migration: SUPER CLEANUP RLS (Final Fix)
-- Description: Explicitly drop ALL possible policy names from previous versions to remove conflicts.

-- ==============================================================================
-- 1. CLEANUP LEARNING_LISTS
-- ==============================================================================
-- Drop policies from 019
DROP POLICY IF EXISTS "Users can create their own lists" ON learning_lists;
DROP POLICY IF EXISTS "Users can view their own lists, subscribed, and public lists" ON learning_lists;
DROP POLICY IF EXISTS "Users can update their own lists" ON learning_lists;
DROP POLICY IF EXISTS "Users can delete their own lists" ON learning_lists;

-- Drop policies from 020
DROP POLICY IF EXISTS "Users can view own, subscribed, and public lists" ON learning_lists;

-- Drop policies from 021 (in case we need to reset)
DROP POLICY IF EXISTS "Authenticated users can view learning lists" ON learning_lists;

-- ==============================================================================
-- 2. CLEANUP USER_LISTS
-- ==============================================================================
DROP POLICY IF EXISTS "Users can subscribe to lists" ON user_lists;
DROP POLICY IF EXISTS "Users can view their own subscriptions" ON user_lists; -- 020
DROP POLICY IF EXISTS "Users can unsubscribe from lists" ON user_lists;
DROP POLICY IF EXISTS "Authenticated users can view user_lists" ON user_lists; -- 021

-- ==============================================================================
-- 3. CLEANUP LIST_WORDS
-- ==============================================================================
DROP POLICY IF EXISTS "List owners can add words" ON list_words;
DROP POLICY IF EXISTS "Users can view words from accessible lists" ON list_words;
DROP POLICY IF EXISTS "List owners can remove words" ON list_words;

-- ==============================================================================
-- 4. RE-APPLY SIMPLE & CORRECT POLICIES
-- ==============================================================================

-- A. LEARNING LISTS
-- Public Read (Authenticated)
CREATE POLICY "Public Read Learning Lists"
ON learning_lists FOR SELECT TO authenticated
USING (true);

-- Owner Write
CREATE POLICY "Owner Create Learning Lists"
ON learning_lists FOR INSERT TO authenticated
WITH CHECK (auth.uid() = created_by_user_id);

CREATE POLICY "Owner Update Learning Lists"
ON learning_lists FOR UPDATE TO authenticated
USING (created_by_user_id = auth.uid());

CREATE POLICY "Owner Delete Learning Lists"
ON learning_lists FOR DELETE TO authenticated
USING (created_by_user_id = auth.uid());

-- B. USER LISTS
-- Public Read (Authenticated) - needed for checks
CREATE POLICY "Public Read User Lists"
ON user_lists FOR SELECT TO authenticated
USING (true);

-- Owner Subscribe/Unsubscribe
CREATE POLICY "User Subscribe Lists"
ON user_lists FOR INSERT TO authenticated
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "User Unsubscribe Lists"
ON user_lists FOR DELETE TO authenticated
USING (auth.uid() = user_id);

-- C. LIST WORDS
-- Public Read (Authenticated) - let client filter logic handle UI
CREATE POLICY "Public Read List Words"
ON list_words FOR SELECT TO authenticated
USING (true);

-- Owner Write (Add/Remove words)
-- Only list owner can add/remove words
CREATE POLICY "Owner Manage Words"
ON list_words FOR ALL TO authenticated
USING (
    EXISTS (
        SELECT 1 FROM learning_lists
        WHERE learning_lists.list_id = list_words.list_id
        AND learning_lists.created_by_user_id = auth.uid()
    )
);
