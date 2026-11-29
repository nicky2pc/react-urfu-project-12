const apiPath = "/api/v1";

export const pageRoutes = {
  root: () => "/",
  login: () => "/login",
};

export const apiRoutes = {
  login: () => `${apiPath}/login`,
};
