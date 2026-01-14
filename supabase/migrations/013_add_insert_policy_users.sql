-- Migration 013: Add INSERT Policy for Users
-- Description: Allows users to insert their own profile row. This is required for the client-side UPSERT to work when the server-side trigger is disabled or fails.

CREATE POLICY "Users can insert their own profile" 
ON public.users 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- Also ensure Enable RLS is on (redundant but safe)
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
