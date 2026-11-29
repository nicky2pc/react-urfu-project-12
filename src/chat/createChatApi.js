import { apiRoutes } from "../routes.js";

const createChatApi = (http, cache) => ({
  getChannels: () => http.get(apiRoutes.channels()),
  getMessages: () => http.get(apiRoutes.messages()),
  sendMessage: async (message) => {
    const created = await http.post(apiRoutes.messages(), message);
    cache.addMessage(created);
    return created;
  },
});

export default createChatApi;
