-- Clean slate: Drop typical policies if they exist to avoid conflicts
DROP POLICY IF EXISTS "Users can view their own word progress" ON user_words;
DROP POLICY IF EXISTS "Users can add words to their learning list" ON user_words;
DROP POLICY IF EXISTS "Users can update their own word progress" ON user_words;
DROP POLICY IF EXISTS "Enable read access for own words" ON user_words;
DROP POLICY IF EXISTS "Enable insert for own words" ON user_words;
DROP POLICY IF EXISTS "Enable update for own words" ON user_words;

-- Ensure RLS is on
ALTER TABLE user_words ENABLE ROW LEVEL SECURITY;

-- Re-create Policies
CREATE POLICY "Users can view their own word progress"
ON user_words FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can add words to their learning list"
ON user_words FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own word progress"
ON user_words FOR UPDATE
USING (auth.uid() = user_id);
