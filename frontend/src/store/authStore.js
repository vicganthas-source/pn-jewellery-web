import { create } from 'zustand';
import { supabase } from '../services/supabase';

const useAuthStore = create((set) => ({
  user: null,
  session: null,
  isAuthenticated: false,
  loading: true,

  initialize: async () => {
    try {
      // Get initial session
      const { data } = await supabase.auth.getSession();
      const session = data?.session || null;
      
      set({ 
        session, 
        user: session?.user || null, 
        isAuthenticated: !!session,
        loading: false 
      });

      // Listen for changes
      supabase.auth.onAuthStateChange((_event, session) => {
        set({ 
          session, 
          user: session?.user || null, 
          isAuthenticated: !!session,
          loading: false
        });
      });
    } catch (error) {
      console.error('Auth initialization failed:', error);
      set({ loading: false });
    }
  },

  signIn: async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
    return data;
  },

  signUp: async (email, password, metadata = {}) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: metadata,
      },
    });
    if (error) throw error;
    return data;
  },

  signOut: async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },

  updateUser: async (data) => {
    const { data: { user }, error } = await supabase.auth.updateUser({
      data,
    });
    if (error) throw error;
    set({ user });
  },
}));

export default useAuthStore;
