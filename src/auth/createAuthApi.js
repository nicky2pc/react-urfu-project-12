import { apiRoutes } from "../routes.js";

const createAuthApi = (store, http) => {
  const enter = async (url, credentials) => {
    const { token, username } = await http.post(url, credentials);
    store.getState().setUser({ token, username });
  };

  return {
    store,
    getToken: () => store.getState().user?.token,
    logIn: (credentials) => enter(apiRoutes.login(), credentials),
    signUp: (credentials) => enter(apiRoutes.signup(), credentials),
    logOut: () => store.getState().clearUser(),
  };
};

export default createAuthApi;
