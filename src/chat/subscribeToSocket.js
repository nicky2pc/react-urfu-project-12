const subscribeToSocket = (socket, events, cache) => {
  socket.on("connect", cache.refresh);
  Object.entries(events).forEach(([name, handler]) => socket.on(name, handler));
};

export default subscribeToSocket;
