import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { login, LoginResponse, logoutRequest } from '@/services/auth';

interface AuthState {
  user: Omit<LoginResponse, 'accessToken' | 'refreshToken'> | null;
  token: string | null;
  refreshToken: string | null;
  loginUser: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

export const useAuth = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      refreshToken: null,

      loginUser: async (username, password) => {
        const data = await login(username, password);
        set({
          user: {
            id: data.id,
            username: data.username,
            email: data.email,
            firstName: data.firstName,
            lastName: data.lastName,
          },
          token: data.accessToken,
          refreshToken: data.refreshToken,
        });
      },

      logout: async () => {
        try {
          await logoutRequest();
        } catch (e) {
          console.error(e);
        } finally {
          set({ user: null, token: null, refreshToken: null });
        }
      },
    }),
    {
      name: 'auth-storage',
    },
  ),
);
