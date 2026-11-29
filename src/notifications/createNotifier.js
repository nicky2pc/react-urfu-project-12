import { createNotificationsStore, showNotification } from "@mantine/notifications";

const createNotifier = (i18n) => {
  const store = createNotificationsStore();
  const show = (key, color) => showNotification({ message: i18n.t(key), color }, store);

  return {
    store,
    success: (key) => show(key, "green"),
    error: (key = "errors.network") => show(key, "red"),
  };
};

export default createNotifier;
