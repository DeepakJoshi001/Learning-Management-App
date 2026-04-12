import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

interface User {
  _id: string;
  avatar: {
    url: string;
    localPath: string;
  };
  username: string;
  email: string;
  role: string;
  isEmailVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setAuth: (user: User, token: string) => Promise<void>;
  logout: () => Promise<void>;
  restoreToken: () => Promise<void>;
  updateUser: (user: User) => void;
}

const injectLocalAvatar = async (user: User | null) => {
  if (!user || (!user.email && !user.username)) return user;
  try {
    const stored = await SecureStore.getItemAsync('local_avatars');
    if (stored) {
      const avatars = JSON.parse(stored);
      const key = user.email || user.username;
      if (avatars[key]) {
         user.avatar = { ...user.avatar, url: avatars[key] };
      }
    }
  } catch(e) {}
  return user;
};

const saveLocalAvatar = async (user: User) => {
  if (!user || (!user.email && !user.username) || !user.avatar?.url) return;
  try {
    let avatars: Record<string, string> = {};
    const stored = await SecureStore.getItemAsync('local_avatars');
    if (stored) avatars = JSON.parse(stored);
    const key = user.email || user.username;
    avatars[key] = user.avatar.url;
    await SecureStore.setItemAsync('local_avatars', JSON.stringify(avatars));
  } catch(e) {}
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true,

  setAuth: async (user, token) => {
    try {
      user = (await injectLocalAvatar(user)) as User;
      await SecureStore.setItemAsync('auth_token', token);
      await SecureStore.setItemAsync('auth_user', JSON.stringify(user));

      set({ user, token, isAuthenticated: true });
    } catch (error) {
      console.error('Error saving user token', error);
    }
  },

  logout: async () => {
    try {

      await SecureStore.deleteItemAsync('auth_token');
      await SecureStore.deleteItemAsync('auth_user');

      set({ user: null, token: null, isAuthenticated: false });
    } catch (error) {
      console.error('Error deleting user token', error);
    }
  },

  restoreToken: async () => {
    try {
      let token = null;
      let userStr = null;
      token = await SecureStore.getItemAsync('auth_token');
      userStr = await SecureStore.getItemAsync('auth_user');
      if (token) {
        let user = null;
        try {
          user = userStr ? JSON.parse(userStr) : null;
        } catch (e) { }

        try {
          const { authApi } = require('../api/auth');
          const res = await authApi.getCurrentUser();
          if (res && res.data) {
            user = res.data;
          }
        } catch (error) {
          console.log("Could not fetch fresh user from API:", error);
        }

        user = await injectLocalAvatar(user);

        // If user is null, create a fallback guest user so features like avatar upload don't break
        if (!user) {
          user = { username: "Guest Scholar", email: "guest@scholar.edu" } as User;
        }

        SecureStore.setItemAsync('auth_user', JSON.stringify(user));
        set({ token, user, isAuthenticated: true, isLoading: false });
      } else {
        set({ isAuthenticated: false, isLoading: false });
      }
    } catch (error) {
      console.error('Error restoring token', error);
      set({ isAuthenticated: false, isLoading: false });
    }
  },

  updateUser: (user: User) => {
    set({ user });
    saveLocalAvatar(user);
    try {
      SecureStore.setItemAsync('auth_user', JSON.stringify(user));
    } catch (e) { }
  },
}));
