import { AppShell, MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";

import ChatPage from "../pages/ChatPage.jsx";
import LoginPage from "../pages/LoginPage.jsx";
import NotFoundPage from "../pages/NotFoundPage.jsx";
import SignupPage from "../pages/SignupPage.jsx";
import { useNotifier } from "../notifications/NotifierContext.js";
import { pageRoutes } from "../routes.js";
import Header from "./Header.jsx";
import ChannelModal from "./modals/ChannelModal.jsx";
import PrivateRoute from "./PrivateRoute.jsx";

const App = () => {
  const { store } = useNotifier();

  return (
    <MantineProvider>
      <Notifications store={store} position="bottom-right" />
      <BrowserRouter>
        <AppShell header={{ height: 60 }}>
          <AppShell.Header>
            <Header />
          </AppShell.Header>
          <AppShell.Main>
            <Routes>
              <Route
                path={pageRoutes.root()}
                element={
                  <PrivateRoute>
                    <ChatPage />
                  </PrivateRoute>
                }
              />
              <Route path={pageRoutes.login()} element={<LoginPage />} />
              <Route path={pageRoutes.signup()} element={<SignupPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </AppShell.Main>
        </AppShell>
      </BrowserRouter>
      <ChannelModal />
    </MantineProvider>
  );
};

export default App;
