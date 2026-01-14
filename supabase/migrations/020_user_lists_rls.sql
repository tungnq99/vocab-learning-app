-- Migration: RLS Policies for User Lists (Subscriptions)
-- Fix: Enable subscribe/unsubscribe operations

-- Grant permissions first
GRANT ALL ON TABLE user_lists TO authenticated;
GRANT ALL ON TABLE list_words TO authenticated;

-- ============================================
-- USER_LISTS POLICIES (Subscriptions)
-- ============================================

-- Drop existing policies if any
DROP POLICY IF EXISTS "Users can subscribe to lists" ON user_lists;
DROP POLICY IF EXISTS "Users can view their own subscriptions" ON user_lists;
DROP POLICY IF EXISTS "Users can unsubscribe from lists" ON user_lists;

-- 1. Allow users to INSERT their own subscriptions
CREATE POLICY "Users can subscribe to lists"
ON user_lists
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

-- 2. Allow users to SELECT their own subscriptions
CREATE POLICY "Users can view their own subscriptions"
ON user_lists
FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

-- 3. Allow users to DELETE their own subscriptions (unsubscribe)
CREATE POLICY "Users can unsubscribe from lists"
ON user_lists
FOR DELETE
TO authenticated
USING (auth.uid() = user_id);

-- ============================================
-- LIST_WORDS POLICIES
-- ============================================

-- Drop existing policies if any
DROP POLICY IF EXISTS "List owners can add words" ON list_words;
DROP POLICY IF EXISTS "Users can view words from accessible lists" ON list_words;
DROP POLICY IF EXISTS "List owners can remove words" ON list_words;

-- 1. Allow list owners to INSERT words into their lists
CREATE POLICY "List owners can add words"
ON list_words
FOR INSERT
TO authenticated
WITH CHECK (
    EXISTS(
        SELECT 1 FROM learning_lists
        WHERE learning_lists.list_id = list_words.list_id
        AND learning_lists.created_by_user_id = auth.uid()
    )
);

-- 2. Allow viewing words from accessible lists
CREATE POLICY "Users can view words from accessible lists"
ON list_words
FOR SELECT
TO authenticated
USING (
    EXISTS(
        SELECT 1 FROM learning_lists ll
        WHERE ll.list_id = list_words.list_id
        AND (
            ll.created_by_user_id = auth.uid() -- Owner
            OR ll.is_public = TRUE -- Public
            OR EXISTS( -- Subscribed
                SELECT 1 FROM user_lists ul
                WHERE ul.list_id = ll.list_id
                AND ul.user_id = auth.uid()
            )
        )
    )
);

-- 3. Allow list owners to DELETE words from their lists
CREATE POLICY "List owners can remove words"
ON list_words
FOR DELETE
TO authenticated
USING (
    EXISTS(
        SELECT 1 FROM learning_lists
        WHERE learning_lists.list_id = list_words.list_id
        AND learning_lists.created_by_user_id = auth.uid()
    )
);
