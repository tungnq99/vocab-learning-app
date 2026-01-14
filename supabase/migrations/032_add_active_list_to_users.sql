-- Migration: Add active_list_id to users table
-- Description: Stores the currently active learning list for cross-device sync

-- 1. Add column
ALTER TABLE users 
ADD COLUMN IF NOT EXISTS active_list_id UUID REFERENCES learning_lists(list_id) ON DELETE SET NULL;

-- 2. Update existing function (if needed) or create a new one to update it
-- Creating a simple helper RPC to set active list safely
CREATE OR REPLACE FUNCTION set_active_list(
    p_user_id UUID,
    p_list_id UUID
)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    UPDATE users 
    SET active_list_id = p_list_id,
        updated_at = NOW()
    WHERE user_id = p_user_id;

    RETURN FOUND;
END;
$$;
