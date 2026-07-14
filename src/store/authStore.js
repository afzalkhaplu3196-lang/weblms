import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      // Action to log the user in
      login: (userData, token) => 
        set({ 
          user: userData, 
          token: token, 
          isAuthenticated: true 
        }),

      // Action to log the user out
      logout: () => 
        set({ 
          user: null, 
          token: null, 
          isAuthenticated: false 
        }),
    }),
    {
      name: 'lms-auth-storage', // name of the item in localStorage
    }
  )
);
