const apiPath = "/api/v1";

export const pageRoutes = {
  root: () => "/",
  login: () => "/login",
};

export const apiRoutes = {
  login: () => `${apiPath}/login`,
  channels: () => `${apiPath}/channels`,
  channel: (id) => `${apiPath}/channels/${id}`,
  messages: () => `${apiPath}/messages`,
};
