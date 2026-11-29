import { createStore } from "zustand/vanilla";

const createUiStore = () =>
  createStore((set) => ({
    currentChannelId: null,
    modal: { type: null, channelId: null, opened: false },
    setCurrentChannel: (currentChannelId) => set({ currentChannelId }),
    leaveChannel: (channelId) =>
      set((state) => (state.currentChannelId === channelId ? { currentChannelId: null } : state)),
    openModal: (type, channelId = null) => set({ modal: { type, channelId, opened: true } }),
    // Тип окна остаётся, пока модалка доигрывает анимацию закрытия.
    closeModal: () => set((state) => ({ modal: { ...state.modal, opened: false } })),
  }));

export default createUiStore;
