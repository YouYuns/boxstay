import { create } from "zustand";
import type { UserDto } from "@/shared/types/api";
import {
  clearAccessToken,
  getAccessToken,
  setAccessToken,
} from "@/api/interceptors";
import { authService } from "@/services/authService";

interface AuthState {
  user: UserDto | null;
  initialized: boolean;
  loginModalOpen: boolean;
  openLoginModal: () => void;
  closeLoginModal: () => void;
  setAuth: (token: string, user: UserDto) => void;
  logout: () => void;
  hydrate: () => Promise<void>;
}

const useAuthStore = create<AuthState>((set) => ({
  user: null,
  initialized: false,
  loginModalOpen: false,

  openLoginModal: () => set({ loginModalOpen: true }),
  closeLoginModal: () => set({ loginModalOpen: false }),

  setAuth: (token, user) => {
    setAccessToken(token);
    set({ user, initialized: true, loginModalOpen: false });
  },

  logout: () => {
    clearAccessToken();
    set({ user: null });
  },

  hydrate: async () => {
    const token = getAccessToken();
    if (!token) {
      set({ user: null, initialized: true });
      return;
    }
    try {
      const user = await authService.me();
      set({ user, initialized: true });
    } catch {
      clearAccessToken();
      set({ user: null, initialized: true });
    }
  },
}));

export default useAuthStore;
