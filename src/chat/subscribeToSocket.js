const subscribeToSocket = (socket, { events, cache, notifier }) => {
  socket.on("connect", cache.refresh);
  socket.on("disconnect", (reason) => {
    // Сокет закрыли сами: это не обрыв сети, сообщать не о чем.
    if (reason !== "io client disconnect") {
      notifier.error();
    }
  });
  Object.entries(events).forEach(([name, handler]) => socket.on(name, handler));
};

export default subscribeToSocket;
