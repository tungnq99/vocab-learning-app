-- Migration 012: Fix Trigger - Remove Email Column
-- Description: Updates trigger to match schema (public.users has no email column).

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
DECLARE
    new_username TEXT;
    base_username TEXT;
    is_taken BOOLEAN;
BEGIN
    -- 1. Determine base username
    -- Fallback to 'user' if email splitting fails, thought highly unlikely for valid emails
    base_username := COALESCE(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1), 'user');
    
    -- Normalize: Lowercase and alphanumeric only
    base_username := lower(regexp_replace(base_username, '[^a-zA-Z0-9]', '', 'g'));
    
    -- Constraint: Min 3 chars
    IF length(base_username) < 3 THEN
        base_username := 'user' || substring(md5(new.id::text) from 1 for 4);
    END IF;

    -- Truncate
    base_username := substring(base_username from 1 for 20);
    new_username := base_username;

    -- 2. Check uniqueness (Simple loop or just random suffix)
    SELECT EXISTS(SELECT 1 FROM public.users WHERE username = new_username) INTO is_taken;
    
    IF is_taken THEN
        new_username := base_username || floor(random() * 10000)::text;
    END IF;

    -- 3. Insert without EMAIL column
    INSERT INTO public.users (user_id, username, full_name, avatar_url)
    VALUES (
        new.id,
        new_username,
        COALESCE(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', ''),
        new.raw_user_meta_data->>'avatar_url'
    )
    ON CONFLICT (user_id) DO NOTHING;

    RETURN new;
EXCEPTION WHEN OTHERS THEN
    RAISE WARNING 'Trigger failed: %', SQLERRM;
    RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Re-create trigger to be safe (though function update is enough usually)
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
