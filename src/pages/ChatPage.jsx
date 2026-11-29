import { Center, Flex, Loader, Paper } from "@mantine/core";

import { useChannels, useMessages } from "../chat/ChatContext.js";
import ChannelsList from "../components/ChannelsList.jsx";
import MessagesBox from "../components/MessagesBox.jsx";

const pageHeight = "calc(100dvh - var(--app-shell-header-height))";

const ChatPage = () => {
  const channels = useChannels();
  const messages = useMessages();

  if (channels.isPending || messages.isPending) {
    return (
      <Center h={pageHeight}>
        <Loader />
      </Center>
    );
  }

  return (
    <Paper h={pageHeight} radius={0}>
      <Flex h="100%">
        <Paper w={240} withBorder radius={0} py="sm">
          <ChannelsList />
        </Paper>
        <Paper flex={1} miw={0} radius={0}>
          <MessagesBox />
        </Paper>
      </Flex>
    </Paper>
  );
};

export default ChatPage;
