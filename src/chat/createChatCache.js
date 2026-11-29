import queryKeys from "./queryKeys.js";

const createChatCache = (queryClient) => {
  const update = (key, updater) =>
    queryClient.setQueryData(key, (items) => (items ? updater(items) : items));

  const addItem = (key, item) =>
    update(key, (items) => (items.some(({ id }) => id === item.id) ? items : [...items, item]));

  return {
    addMessage: (message) => addItem(queryKeys.messages, message),
    addChannel: (channel) => addItem(queryKeys.channels, channel),
    renameChannel: (channel) =>
      update(queryKeys.channels, (channels) =>
        channels.map((item) => (item.id === channel.id ? channel : item)),
      ),
    removeChannel: ({ id }) => {
      update(queryKeys.channels, (channels) => channels.filter((channel) => channel.id !== id));
      update(queryKeys.messages, (messages) =>
        messages.filter(({ channelId }) => channelId !== id),
      );
    },
    refresh: () => queryClient.invalidateQueries(),
  };
};

export default createChatCache;
