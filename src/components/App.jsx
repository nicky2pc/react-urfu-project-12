import { MantineProvider } from "@mantine/core";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import "@mantine/core/styles.css";

import ChannelModal from "./modals/ChannelModal.jsx";
import PrivateRoute from "./PrivateRoute.jsx";
import ChatPage from "../pages/ChatPage.jsx";
import LoginPage from "../pages/LoginPage.jsx";
import NotFoundPage from "../pages/NotFoundPage.jsx";
import { pageRoutes } from "../routes.js";

const App = () => (
  <MantineProvider>
    <BrowserRouter>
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
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
    <ChannelModal />
  </MantineProvider>
);

export default App;
