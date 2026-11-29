import { createJSONStorage, persist } from "zustand/middleware";
import { createStore } from "zustand/vanilla";

const createAuthStore = () =>
  createStore(
    persist(
      (set) => ({
        user: null,
        setUser: (user) => set({ user }),
        clearUser: () => set({ user: null }),
      }),
      {
        name: "hexlet-chat-auth",
        storage: createJSONStorage(() => localStorage),
        partialize: ({ user }) => ({ user }),
      },
    ),
  );

export default createAuthStore;
