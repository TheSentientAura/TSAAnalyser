import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ghgiayvlmwewydyvpidt.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdoZ2lheXZsbXdld3lkeXZwaWR0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE0OTE4ODAsImV4cCI6MjA3NzA2Nzg4MH0.1HB7d0I3y4ghreiN_7Q2M4xQCbb520FBzFk-iSTXKMo';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Generate or retrieve session ID from localStorage
export const getSessionId = (): string => {
  let sessionId = localStorage.getItem('sentient_aura_session_id');
  if (!sessionId) {
    sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    localStorage.setItem('sentient_aura_session_id', sessionId);
  }
  return sessionId;
};

// Database types
export interface MoodAnalysis {
  id?: string;
  session_id: string;
  primary_emotion: string;
  intensity: number;
  secondary_emotions: string[];
  mood_goal: string;
  analysis_method?: string;
  confidence?: number;
  created_at?: string;
}

export interface UserPreference {
  id?: string;
  session_id: string;
  dietary_restrictions: string[];
  price_range: string;
  spice_level: string;
  sweetness: string;
  allergies: string[];
  created_at?: string;
  updated_at?: string;
}

export interface Order {
  id?: string;
  session_id: string;
  mood_analysis_id?: string;
  meal_id: string;
  meal_name: string;
  meal_type: string;
  price: number;
  primary_emotion: string;
  mood_goal: string;
  dietary_restrictions: string[];
  allergies: string[];
  created_at?: string;
}

// Save mood analysis to database
export const saveMoodAnalysis = async (analysis: MoodAnalysis): Promise<string | null> => {
  try {
    const { data, error } = await supabase
      .from('app_b216750fdb_mood_analyses')
      .insert([analysis])
      .select('id')
      .single();

    if (error) {
      console.error('Error saving mood analysis:', error);
      return null;
    }

    return data?.id || null;
  } catch (err) {
    console.error('Exception saving mood analysis:', err);
    return null;
  }
};

// Save or update user preferences
export const saveUserPreferences = async (preferences: UserPreference): Promise<boolean> => {
  try {
    // Check if preferences exist for this session
    const { data: existing } = await supabase
      .from('app_b216750fdb_user_preferences')
      .select('id')
      .eq('session_id', preferences.session_id)
      .single();

    if (existing) {
      // Update existing preferences
      const { error } = await supabase
        .from('app_b216750fdb_user_preferences')
        .update({ ...preferences, updated_at: new Date().toISOString() })
        .eq('session_id', preferences.session_id);

      if (error) {
        console.error('Error updating user preferences:', error);
        return false;
      }
    } else {
      // Insert new preferences
      const { error } = await supabase
        .from('app_b216750fdb_user_preferences')
        .insert([preferences]);

      if (error) {
        console.error('Error inserting user preferences:', error);
        return false;
      }
    }

    return true;
  } catch (err) {
    console.error('Exception saving user preferences:', err);
    return false;
  }
};

// Save order to database
export const saveOrder = async (order: Order): Promise<boolean> => {
  try {
    const { error } = await supabase
      .from('app_b216750fdb_orders')
      .insert([order]);

    if (error) {
      console.error('Error saving order:', error);
      return false;
    }

    return true;
  } catch (err) {
    console.error('Exception saving order:', err);
    return false;
  }
};