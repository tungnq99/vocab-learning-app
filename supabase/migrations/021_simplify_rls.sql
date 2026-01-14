-- Migration: Simplify RLS for Learning Lists
-- Fix: Allow public read access to learning lists (filtering handled by application logic/RPCs)

-- 1. Drop complex SELECT policy
DROP POLICY IF EXISTS "Users can view own, subscribed, and public lists" ON learning_lists;

-- 2. Create simple SELECT policy (Allow Authenticated Users to read ALL lists)
-- Note: We still use RLS for WRITE operations (Insert/Update/Delete) for security.
CREATE POLICY "Authenticated users can view learning lists"
ON learning_lists
FOR SELECT
TO authenticated
USING (true);

-- 3. Also simplify user_lists SELECT (needed for subscription checks)
DROP POLICY IF EXISTS "Users can view their own subscriptions" ON user_lists;

CREATE POLICY "Authenticated users can view user_lists"
ON user_lists
FOR SELECT
TO authenticated
USING (true);
