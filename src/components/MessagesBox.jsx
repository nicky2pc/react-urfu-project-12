import { Box, Paper, ScrollArea, Stack, Text } from "@mantine/core";
import { useEffect, useRef } from "react";

import { useCurrentChannel, useMessages } from "../chat/ChatContext.js";
import MessageForm from "./MessageForm.jsx";

const MessagesBox = () => {
  const channel = useCurrentChannel();
  const { data: messages } = useMessages();
  const viewportRef = useRef(null);
  const channelMessages = messages.filter(({ channelId }) => channelId === channel?.id);

  useEffect(() => {
    viewportRef.current?.scrollTo({ top: viewportRef.current.scrollHeight });
  }, [channel?.id, channelMessages.length]);

  return (
    <Stack gap={0} h="100%">
      <Paper p="sm" radius={0} bg="gray.0">
        <Text fw={700} truncate>{`# ${channel?.name ?? ""}`}</Text>
        <Text size="sm" c="dimmed">
          {`${channelMessages.length} сообщений`}
        </Text>
      </Paper>
      <ScrollArea flex={1} viewportRef={viewportRef} px="md">
        <Stack gap="xs" py="sm">
          {channelMessages.map(({ id, username, body }) => (
            <Text key={id} style={{ overflowWrap: "anywhere" }}>
              <b>{username}</b>: {body}
            </Text>
          ))}
        </Stack>
      </ScrollArea>
      <Box p="md">
        <MessageForm channelId={channel?.id} />
      </Box>
    </Stack>
  );
};

export default MessagesBox;
