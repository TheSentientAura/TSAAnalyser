import asyncio
import sys
sys.path.insert(0, '/app')

from metagpt.tools.libs.supabase_manager import SupabaseManager

async def setup_tables():
    manager = SupabaseManager(project_ref="ghgiayvlmwewydyvpidt")
    
    sql = """
CREATE TABLE IF NOT EXISTS app_b216750fdb_mood_analyses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id TEXT NOT NULL,
  primary_emotion TEXT NOT NULL,
  intensity DECIMAL(3,2) NOT NULL,
  secondary_emotions TEXT[] DEFAULT '{}',
  mood_goal TEXT NOT NULL,
  analysis_method TEXT,
  confidence DECIMAL(3,2),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS app_b216750fdb_user_preferences (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id TEXT NOT NULL,
  dietary_restrictions TEXT[] DEFAULT '{}',
  price_range TEXT NOT NULL,
  spice_level TEXT NOT NULL,
  sweetness TEXT NOT NULL,
  allergies TEXT[] DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS app_b216750fdb_orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id TEXT NOT NULL,
  mood_analysis_id UUID REFERENCES app_b216750fdb_mood_analyses(id),
  meal_id TEXT NOT NULL,
  meal_name TEXT NOT NULL,
  meal_type TEXT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  primary_emotion TEXT NOT NULL,
  mood_goal TEXT NOT NULL,
  dietary_restrictions TEXT[] DEFAULT '{}',
  allergies TEXT[] DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_mood_analyses_session ON app_b216750fdb_mood_analyses(session_id);
CREATE INDEX IF NOT EXISTS idx_mood_analyses_created ON app_b216750fdb_mood_analyses(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_user_preferences_session ON app_b216750fdb_user_preferences(session_id);
CREATE INDEX IF NOT EXISTS idx_orders_session ON app_b216750fdb_orders(session_id);
CREATE INDEX IF NOT EXISTS idx_orders_created ON app_b216750fdb_orders(created_at DESC);

ALTER TABLE app_b216750fdb_mood_analyses ENABLE ROW LEVEL SECURITY;
ALTER TABLE app_b216750fdb_user_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE app_b216750fdb_orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "allow_anonymous_insert_mood_analyses" ON app_b216750fdb_mood_analyses FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "allow_anonymous_select_mood_analyses" ON app_b216750fdb_mood_analyses FOR SELECT TO anon USING (true);
CREATE POLICY "allow_anonymous_insert_preferences" ON app_b216750fdb_user_preferences FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "allow_anonymous_select_preferences" ON app_b216750fdb_user_preferences FOR SELECT TO anon USING (true);
CREATE POLICY "allow_anonymous_update_preferences" ON app_b216750fdb_user_preferences FOR UPDATE TO anon USING (true);
CREATE POLICY "allow_anonymous_insert_orders" ON app_b216750fdb_orders FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "allow_anonymous_select_orders" ON app_b216750fdb_orders FOR SELECT TO anon USING (true);
"""
    
    try:
        result = await manager.execute_sql(sql)
        print("✅ SUCCESS! Tables created in Supabase database!")
        print("\nCreated tables:")
        print("  1. app_b216750fdb_mood_analyses")
        print("  2. app_b216750fdb_user_preferences")
        print("  3. app_b216750fdb_orders")
        print("\nYou can now verify in your Supabase dashboard:")
        print("  - Go to Table Editor")
        print("  - You should see all three tables listed")
        return result
    except Exception as e:
        print(f"❌ Error creating tables: {e}")
        return None

asyncio.run(setup_tables())
