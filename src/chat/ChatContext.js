import { useQuery } from "@tanstack/react-query";
import { createContext, useContext } from "react";
import { useStore } from "zustand";

import queryKeys from "./queryKeys.js";

export const ChatContext = createContext(null);

export const useChatApi = () => useContext(ChatContext).api;

export const useUiStore = (selector) => useStore(useContext(ChatContext).uiStore, selector);

export const useChannels = () => {
  const { getChannels } = useChatApi();
  return useQuery({ queryKey: queryKeys.channels, queryFn: getChannels });
};

export const useMessages = () => {
  const { getMessages } = useChatApi();
  return useQuery({ queryKey: queryKeys.messages, queryFn: getMessages });
};

export const useCurrentChannel = () => {
  const { data: channels = [] } = useChannels();
  const currentChannelId = useUiStore((state) => state.currentChannelId);
  return channels.find(({ id }) => id === currentChannelId) ?? channels[0];
};
