import { apiRoutes } from "../routes.js";

const createChatApi = (http) => ({
  getChannels: () => http.get(apiRoutes.channels()),
  getMessages: () => http.get(apiRoutes.messages()),
});

export default createChatApi;
