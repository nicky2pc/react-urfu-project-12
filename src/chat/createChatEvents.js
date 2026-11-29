// Одни и те же события приходят и ответом на свой запрос, и по сокету
// от других клиентов. Обработчики общие, поэтому кеш и интерфейс
// обновляются одинаково в обоих случаях.
const createChatEvents = (cache, uiStore) => ({
  newMessage: cache.addMessage,
  newChannel: cache.addChannel,
  renameChannel: cache.renameChannel,
  removeChannel: (channel) => {
    cache.removeChannel(channel);
    uiStore.getState().leaveChannel(channel.id);
  },
});

export default createChatEvents;
