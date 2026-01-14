-- Migration: Enable RLS and Add Policies
-- Description: Secures tables and grants access permissions

-- ============================================
-- 1. ENABLE ROW LEVEL SECURITY (RLS)
-- ============================================
ALTER TABLE languages ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE words ENABLE ROW LEVEL SECURITY;
ALTER TABLE definitions ENABLE ROW LEVEL SECURITY;
ALTER TABLE learning_lists ENABLE ROW LEVEL SECURITY;

-- ============================================
-- 2. CREATE POLICIES
-- ============================================

-- LANGUAGES: Everyone can read active languages
CREATE POLICY "Public languages are viewable by everyone" 
ON languages FOR SELECT 
USING (true);

-- USERS: Users can see their own data
CREATE POLICY "Users can view their own profile" 
ON users FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own profile" 
ON users FOR UPDATE 
USING (auth.uid() = user_id);

-- WORDS & DEFINITIONS: Everyone can read words (for now)
CREATE POLICY "Words are viewable by everyone" 
ON words FOR SELECT 
USING (true);

CREATE POLICY "Definitions are viewable by everyone" 
ON definitions FOR SELECT 
USING (true);

-- ============================================
-- 3. GRANT PERMISSIONS TO ROLES
-- ============================================
-- Grant usage on schema public
GRANT USAGE ON SCHEMA public TO anon, authenticated;

-- Grant select on specific tables to anon (public users)
GRANT SELECT ON TABLE languages TO anon, authenticated;
GRANT SELECT ON TABLE words TO anon, authenticated;
GRANT SELECT ON TABLE definitions TO anon, authenticated;

-- Grant full access to authenticated users for their own data tables (will be filtered by RLS)
GRANT ALL ON TABLE users TO authenticated;
GRANT ALL ON TABLE learning_lists TO authenticated;
