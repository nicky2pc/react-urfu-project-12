import { Button, Group, ScrollArea, Stack, Text } from "@mantine/core";

import { useChannels, useCurrentChannel, useUiStore } from "../chat/ChatContext.js";

const ChannelsList = () => {
  const { data: channels } = useChannels();
  const currentChannel = useCurrentChannel();
  const setCurrentChannel = useUiStore((state) => state.setCurrentChannel);

  return (
    <Stack gap="xs" h="100%">
      <Group justify="space-between" px="sm">
        <Text fw={700}>Каналы</Text>
      </Group>
      <ScrollArea flex={1}>
        <Stack gap={4} px="xs">
          {channels.map(({ id, name }) => (
            <Button
              key={id}
              variant={id === currentChannel?.id ? "filled" : "subtle"}
              justify="start"
              fullWidth
              onClick={() => setCurrentChannel(id)}
            >
              <Text truncate inherit>{`# ${name}`}</Text>
            </Button>
          ))}
        </Stack>
      </ScrollArea>
    </Stack>
  );
};

export default ChannelsList;
