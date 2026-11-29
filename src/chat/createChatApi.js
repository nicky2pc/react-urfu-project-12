import { apiRoutes } from "../routes.js";

const createChatApi = (http, events, clean) => {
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
      http.post(apiRoutes.messages(), { ...message, body: clean(message.body) }),
    ),
    addChannel: withEvent(events.newChannel, (name) =>
      http.post(apiRoutes.channels(), { name: clean(name) }),
    ),
    renameChannel: withEvent(events.renameChannel, (id, name) =>
      http.patch(apiRoutes.channel(id), { name: clean(name) }),
    ),
    removeChannel: withEvent(events.removeChannel, (id) => http.delete(apiRoutes.channel(id))),
  };
};

export default createChatApi;
