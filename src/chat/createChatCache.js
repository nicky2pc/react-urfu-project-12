import queryKeys from "./queryKeys.js";

const createChatCache = (queryClient) => {
  const addItem = (key, item) =>
    queryClient.setQueryData(key, (items) =>
      items && !items.some(({ id }) => id === item.id) ? [...items, item] : items,
    );

  return {
    addMessage: (message) => addItem(queryKeys.messages, message),
    refresh: () => queryClient.invalidateQueries(),
  };
};

export default createChatCache;
