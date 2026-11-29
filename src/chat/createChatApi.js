import { apiRoutes } from "../routes.js";

const createChatApi = (http, events) => {
  const withEvent =
    (event, send) =>
    async (...args) => {
      const data = await send(...args);
      event(data);
      return data;
    };

  return {
    getChannels: () => http.get(apiRoutes.channels()),
    getMessages: () => http.get(apiRoutes.messages()),
    sendMessage: withEvent(events.newMessage, (message) =>
      http.post(apiRoutes.messages(), message),
    ),
    addChannel: withEvent(events.newChannel, (name) => http.post(apiRoutes.channels(), { name })),
    renameChannel: withEvent(events.renameChannel, (id, name) =>
      http.patch(apiRoutes.channel(id), { name }),
    ),
    removeChannel: withEvent(events.removeChannel, (id) => http.delete(apiRoutes.channel(id))),
  };
};

export default createChatApi;
