import createHttpClient from "./api/createHttpClient.js";
import { AuthContext } from "./auth/AuthContext.js";
import createAuthApi from "./auth/createAuthApi.js";
import createAuthStore from "./auth/createAuthStore.js";
import App from "./components/App.jsx";

const init = async () => {
  const authStore = createAuthStore();
  const http = createHttpClient(() => authStore.getState().user?.token);
  const authApi = createAuthApi(authStore, http);

  return (
    <AuthContext.Provider value={authApi}>
      <App />
    </AuthContext.Provider>
  );
};

export default init;
