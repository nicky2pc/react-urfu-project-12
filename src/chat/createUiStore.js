import { createStore } from "zustand/vanilla";

const createUiStore = () =>
  createStore((set) => ({
    currentChannelId: null,
    setCurrentChannel: (currentChannelId) => set({ currentChannelId }),
  }));

export default createUiStore;
