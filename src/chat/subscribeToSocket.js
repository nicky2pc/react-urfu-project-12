const subscribeToSocket = (socket, cache) => {
  socket.on("connect", cache.refresh);
  socket.on("newMessage", cache.addMessage);
};

export default subscribeToSocket;
