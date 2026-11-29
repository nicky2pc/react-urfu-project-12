import { QueryCache, QueryClient, QueryClientProvider } from "@tanstack/react-query";

import createHttpClient, { HttpError } from "./api/createHttpClient.js";
import { AuthContext } from "./auth/AuthContext.js";
import createAuthApi from "./auth/createAuthApi.js";
import createAuthStore from "./auth/createAuthStore.js";
import { ChatContext } from "./chat/ChatContext.js";
import createChatApi from "./chat/createChatApi.js";
import createChatCache from "./chat/createChatCache.js";
import createChatEvents from "./chat/createChatEvents.js";
import createUiStore from "./chat/createUiStore.js";
import subscribeToSocket from "./chat/subscribeToSocket.js";
import App from "./components/App.jsx";

const isUnauthorized = (error) => error instanceof HttpError && error.status === 401;

const init = async (socket) => {
  const authStore = createAuthStore();
  const http = createHttpClient(() => authStore.getState().user?.token);
  const authApi = createAuthApi(authStore, http);
  const queryClient = new QueryClient({
    queryCache: new QueryCache({
      onError: (error) => {
        if (isUnauthorized(error)) {
          authApi.logOut();
        }
      },
    }),
    defaultOptions: {
      queries: {
        retry: (failureCount, error) => !isUnauthorized(error) && failureCount < 3,
      },
    },
  });

  authStore.subscribe((state, previous) => {
    if (previous.user && !state.user) {
      queryClient.clear();
    }
  });

  const cache = createChatCache(queryClient);
  const uiStore = createUiStore();
  const events = createChatEvents(cache, uiStore);
  const chat = { api: createChatApi(http, events), uiStore };
  subscribeToSocket(socket, events, cache);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthContext.Provider value={authApi}>
        <ChatContext.Provider value={chat}>
          <App />
        </ChatContext.Provider>
      </AuthContext.Provider>
    </QueryClientProvider>
  );
};

export default init;
