-- Migration: RLS Policies for Learning Lists
-- Fix: Enable CRUD operations on learning_lists table

-- ============================================
-- LEARNING_LISTS POLICIES
-- ============================================

-- 1. Allow users to INSERT their own lists
CREATE POLICY "Users can create their own lists"
ON learning_lists
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = created_by_user_id);

-- 2. Allow users to SELECT their own lists + subscribed lists + public lists
CREATE POLICY "Users can view own, subscribed, and public lists"
ON learning_lists
FOR SELECT
TO authenticated
USING (
    created_by_user_id = auth.uid() -- Own lists
    OR is_public = TRUE -- Public lists
    OR EXISTS( -- Subscribed lists
        SELECT 1 FROM user_lists
        WHERE user_lists.list_id = learning_lists.list_id
        AND user_lists.user_id = auth.uid()
    )
);

-- 3. Allow users to UPDATE only their own lists
CREATE POLICY "Users can update their own lists"
ON learning_lists
FOR UPDATE
TO authenticated
USING (created_by_user_id = auth.uid())
WITH CHECK (created_by_user_id = auth.uid());

-- 4. Allow users to DELETE only their own lists
CREATE POLICY "Users can delete their own lists"
ON learning_lists
FOR DELETE
TO authenticated
USING (created_by_user_id = auth.uid());
