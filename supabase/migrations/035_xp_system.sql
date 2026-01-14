-- Migration 035: XP & Leveling System
-- Description: Create RPC function to add XP and auto-calculate level

CREATE OR REPLACE FUNCTION add_xp(
    p_user_id UUID,
    p_amount INT,
    p_activity_type TEXT DEFAULT 'review' -- 'review' | 'quiz' | 'session_complete'
)
RETURNS TABLE (
    old_xp INT,
    new_xp INT,
    old_level INT,
    new_level INT,
    xp_for_next_level INT,
    leveled_up BOOLEAN
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_old_xp INT;
    v_new_xp INT;
    v_old_level INT;
    v_new_level INT;
    v_xp_for_next INT;
BEGIN
    -- 1. Get current state
    SELECT total_xp, current_level 
    INTO v_old_xp, v_old_level
    FROM users
    WHERE user_id = p_user_id;

    -- 2. Calculate new XP
    v_new_xp := v_old_xp + p_amount;

    -- 3. Calculate new level using inverse formula
    -- Formula: Level = FLOOR(SQRT(total_xp / 100)) + 1
    -- This is inverse of: XP = 100 * (Level - 1)^2
    v_new_level := FLOOR(SQRT(v_new_xp::NUMERIC / 100)) + 1;

    -- 4. Calculate XP needed for next level
    -- XP for level N+1 = 100 * N^2
    v_xp_for_next := 100 * (v_new_level ^ 2);

    -- 5. Update user record
    UPDATE users 
    SET 
        total_xp = v_new_xp,
        current_level = v_new_level,
        updated_at = NOW()
    WHERE user_id = p_user_id;

    -- 6. Update daily stats (upsert today's XP)
    INSERT INTO daily_stats (user_id, stat_date, xp_earned)
    VALUES (p_user_id, CURRENT_DATE, p_amount)
    ON CONFLICT (user_id, stat_date)
    DO UPDATE SET xp_earned = daily_stats.xp_earned + p_amount;

    -- 7. Return result
    RETURN QUERY 
    SELECT 
        v_old_xp,
        v_new_xp,
        v_old_level,
        v_new_level,
        v_xp_for_next,
        (v_new_level > v_old_level) AS leveled_up;
END;
$$;

-- Example usage:
-- SELECT * FROM add_xp('user-uuid-here', 10, 'review');
-- Returns: {old_xp: 0, new_xp: 10, old_level: 1, new_level: 1, xp_for_next_level: 100, leveled_up: false}
