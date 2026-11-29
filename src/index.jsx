import * as Sentry from "@sentry/react";
import ReactDOM from "react-dom/client";
import { io } from "socket.io-client";

import init from "./init.jsx";

// Коллектор ошибок подключается до приложения и вне дерева компонентов.
// Без DSN в окружении SDK ничего не отправляет.
Sentry.init({
  dsn: import.meta.env.VITE_SENTRY_DSN,
  environment: import.meta.env.MODE,
});

const app = async () => {
  const root = ReactDOM.createRoot(document.querySelector("#root"), {
    onUncaughtError: Sentry.reactErrorHandler(),
    onCaughtError: Sentry.reactErrorHandler(),
    onRecoverableError: Sentry.reactErrorHandler(),
  });
  const socket = io();
  root.render(await init(socket));
};

app();
