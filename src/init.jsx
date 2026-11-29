import { QueryCache, QueryClient, QueryClientProvider } from "@tanstack/react-query";
import i18next from "i18next";
import { I18nextProvider, initReactI18next } from "react-i18next";

import createHttpClient, { HttpError } from "./api/createHttpClient.js";
import { AuthContext } from "./auth/AuthContext.js";
import createAuthApi from "./auth/createAuthApi.js";
import createAuthStore from "./auth/createAuthStore.js";
import { ChatContext } from "./chat/ChatContext.js";
import createChatApi from "./chat/createChatApi.js";
import createChatCache from "./chat/createChatCache.js";
import createChatEvents from "./chat/createChatEvents.js";
import createProfanityFilter from "./chat/createProfanityFilter.js";
import createUiStore from "./chat/createUiStore.js";
import subscribeToSocket from "./chat/subscribeToSocket.js";
import App from "./components/App.jsx";
import resources from "./locales/index.js";
import createNotifier from "./notifications/createNotifier.js";
import { NotifierContext } from "./notifications/NotifierContext.js";

const isUnauthorized = (error) => error instanceof HttpError && error.status === 401;

const init = async (socket) => {
  const i18n = i18next.createInstance();
  await i18n.use(initReactI18next).init({
    resources,
    lng: "ru",
    fallbackLng: "ru",
    interpolation: { escapeValue: false },
  });

  const notifier = createNotifier(i18n);
  const authStore = createAuthStore();
  const http = createHttpClient(() => authStore.getState().user?.token);
  const authApi = createAuthApi(authStore, http);
  const queryClient = new QueryClient({
    queryCache: new QueryCache({
      onError: (error) => {
        if (isUnauthorized(error)) {
          authApi.logOut();
          return;
        }
        notifier.error();
      },
    }),
    defaultOptions: {
      queries: {
        // Ошибку сети пользователь видит сразу, а данные перезапрашиваются,
        // когда сокет снова подключится.
        retry: false,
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
  const chat = { api: createChatApi(http, events, createProfanityFilter()), uiStore };
  subscribeToSocket(socket, { events, cache, notifier });

  return (
    <I18nextProvider i18n={i18n}>
      <QueryClientProvider client={queryClient}>
        <AuthContext.Provider value={authApi}>
          <ChatContext.Provider value={chat}>
            <NotifierContext.Provider value={notifier}>
              <App />
            </NotifierContext.Provider>
          </ChatContext.Provider>
        </AuthContext.Provider>
      </QueryClientProvider>
    </I18nextProvider>
  );
};

export default init;
