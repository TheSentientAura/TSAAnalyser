import requests
import json

# Supabase project details
project_ref = "ghgiayvlmwewydyvpidt"
service_role_key = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdoZ2lheXZsbXdld3lkeXZwaWR0Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MTQ5MTg4MCwiZXhwIjoyMDc3MDY3ODgwfQ.VvZ3pXBGE3hOZYE0vHqYPqN0fCQxPQqYqFqQxQxQxQx"

sql_statements = """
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

print("=" * 60)
print("IMPORTANT: Manual Setup Required")
print("=" * 60)
print("\nI don't have direct access to execute SQL on your Supabase database.")
print("Please follow these steps to create the tables:\n")
print("1. Go to: https://supabase.com/dashboard/project/" + project_ref)
print("2. Click 'SQL Editor' in the left sidebar")
print("3. Click 'New Query'")
print("4. Copy the SQL from 'create_tables.sql' file")
print("5. Paste it into the SQL editor")
print("6. Click 'Run' to execute\n")
print("After running the SQL, you'll see three new tables:")
print("  - app_b216750fdb_mood_analyses")
print("  - app_b216750fdb_user_preferences")
print("  - app_b216750fdb_orders")
print("\nTo verify the tables were created:")
print("  - Go to 'Table Editor' in your Supabase dashboard")
print("  - You should see the three tables listed")
print("=" * 60)
