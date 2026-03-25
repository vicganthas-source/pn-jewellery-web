import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

const isValidUrl = (url) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

if (!isValidUrl(supabaseUrl) || !supabaseAnonKey || supabaseUrl.includes('YOUR_SUPABASE')) {
  console.warn('Invalid or missing Supabase credentials. Backend features will not work.');
}

// Mock Supabase client to prevent crashes when credentials are missing
const mockSupabase = {
  auth: {
    getSession: async () => ({ data: { session: null }, error: null }),
    onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
    signInWithPassword: async () => ({ data: {}, error: new Error('Supabase not configured') }),
    signUp: async () => ({ data: {}, error: new Error('Supabase not configured') }),
    signOut: async () => ({ error: null }),
    updateUser: async () => ({ data: {}, error: new Error('Supabase not configured') }),
  },
  from: () => ({
    select: () => ({
      order: () => Promise.resolve({ data: [], error: null }),
      eq: () => ({
        single: () => Promise.resolve({ data: null, error: null }),
        order: () => Promise.resolve({ data: [], error: null }),
      }),
      gte: () => ({
        lte: () => ({
          order: () => Promise.resolve({ data: [], error: null }),
        }),
      }),
    }),
    insert: () => ({
      select: () => Promise.resolve({ data: [], error: null }),
    }),
  }),
  storage: {
    from: () => ({
      getPublicUrl: () => ({ data: { publicUrl: '' } }),
    }),
  },
};

export const supabase = (isValidUrl(supabaseUrl) && supabaseAnonKey && !supabaseUrl.includes('YOUR_SUPABASE'))
  ? createClient(supabaseUrl, supabaseAnonKey)
  : mockSupabase;
