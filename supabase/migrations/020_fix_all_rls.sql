-- Migration: FIX ALL RLS Policies (Consolidated)
-- Description: Drops and recreates ALL policies for learning lists feature to fix "already exists" errors.
-- RUN THIS FILE ONLY.

-- ============================================
-- 1. GRANT PERMISSIONS
-- ============================================
GRANT ALL ON TABLE learning_lists TO authenticated;
GRANT ALL ON TABLE user_lists TO authenticated;
GRANT ALL ON TABLE list_words TO authenticated;

-- ============================================
-- 2. LEARNING_LISTS POLICIES
-- ============================================

-- Drop existing
DROP POLICY IF EXISTS "Users can create their own lists" ON learning_lists;
DROP POLICY IF EXISTS "Users can view own, subscribed, and public lists" ON learning_lists;
DROP POLICY IF EXISTS "Users can update their own lists" ON learning_lists;
DROP POLICY IF EXISTS "Users can delete their own lists" ON learning_lists;

-- Create new
CREATE POLICY "Users can create their own lists"
ON learning_lists FOR INSERT TO authenticated
WITH CHECK (auth.uid() = created_by_user_id);

CREATE POLICY "Users can view own, subscribed, and public lists"
ON learning_lists FOR SELECT TO authenticated
USING (
    created_by_user_id = auth.uid()
    OR is_public = TRUE
    OR EXISTS(SELECT 1 FROM user_lists WHERE user_lists.list_id = learning_lists.list_id AND user_lists.user_id = auth.uid())
);

CREATE POLICY "Users can update their own lists"
ON learning_lists FOR UPDATE TO authenticated
USING (created_by_user_id = auth.uid());

CREATE POLICY "Users can delete their own lists"
ON learning_lists FOR DELETE TO authenticated
USING (created_by_user_id = auth.uid());

-- ============================================
-- 3. USER_LISTS POLICIES (Subscriptions)
-- ============================================

-- Drop existing
DROP POLICY IF EXISTS "Users can subscribe to lists" ON user_lists;
DROP POLICY IF EXISTS "Users can view their own subscriptions" ON user_lists;
DROP POLICY IF EXISTS "Users can unsubscribe from lists" ON user_lists;

-- Create new
CREATE POLICY "Users can subscribe to lists"
ON user_lists FOR INSERT TO authenticated
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view their own subscriptions"
ON user_lists FOR SELECT TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Users can unsubscribe from lists"
ON user_lists FOR DELETE TO authenticated
USING (auth.uid() = user_id);

-- ============================================
-- 4. LIST_WORDS POLICIES
-- ============================================

-- Drop existing
DROP POLICY IF EXISTS "List owners can add words" ON list_words;
DROP POLICY IF EXISTS "Users can view words from accessible lists" ON list_words;
DROP POLICY IF EXISTS "List owners can remove words" ON list_words;

-- Create new
CREATE POLICY "List owners can add words"
ON list_words FOR INSERT TO authenticated
WITH CHECK (
    EXISTS(
        SELECT 1 FROM learning_lists
        WHERE learning_lists.list_id = list_words.list_id
        AND learning_lists.created_by_user_id = auth.uid()
    )
);

CREATE POLICY "Users can view words from accessible lists"
ON list_words FOR SELECT TO authenticated
USING (
    EXISTS(
        SELECT 1 FROM learning_lists ll
        WHERE ll.list_id = list_words.list_id
        AND (
            ll.created_by_user_id = auth.uid()
            OR ll.is_public = TRUE
            OR EXISTS(SELECT 1 FROM user_lists ul WHERE ul.list_id = ll.list_id AND ul.user_id = auth.uid())
        )
    )
);

CREATE POLICY "List owners can remove words"
ON list_words FOR DELETE TO authenticated
USING (
    EXISTS(
        SELECT 1 FROM learning_lists
        WHERE learning_lists.list_id = list_words.list_id
        AND learning_lists.created_by_user_id = auth.uid()
    )
);
