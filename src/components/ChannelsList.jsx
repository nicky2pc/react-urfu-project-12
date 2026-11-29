import { Button, Group, Menu, ScrollArea, Stack, Text, VisuallyHidden } from "@mantine/core";

import { useChannels, useCurrentChannel, useUiStore } from "../chat/ChatContext.js";

const ChannelButton = ({ channel, active }) => {
  const setCurrentChannel = useUiStore((state) => state.setCurrentChannel);
  const openModal = useUiStore((state) => state.openModal);
  const variant = active ? "filled" : "subtle";

  const button = (
    <Button
      variant={variant}
      justify="start"
      fullWidth
      miw={0}
      onClick={() => setCurrentChannel(channel.id)}
    >
      <Text truncate inherit>{`# ${channel.name}`}</Text>
    </Button>
  );

  if (!channel.removable) {
    return button;
  }

  return (
    <Button.Group>
      {button}
      <Menu position="bottom-end">
        <Menu.Target>
          <Button variant={variant} px="xs">
            ▾<VisuallyHidden>Управление каналом</VisuallyHidden>
          </Button>
        </Menu.Target>
        <Menu.Dropdown>
          <Menu.Item onClick={() => openModal("removing", channel.id)}>Удалить</Menu.Item>
          <Menu.Item onClick={() => openModal("renaming", channel.id)}>Переименовать</Menu.Item>
        </Menu.Dropdown>
      </Menu>
    </Button.Group>
  );
};

const ChannelsList = () => {
  const { data: channels } = useChannels();
  const currentChannel = useCurrentChannel();
  const openModal = useUiStore((state) => state.openModal);

  return (
    <Stack gap="xs" h="100%">
      <Group justify="space-between" px="sm">
        <Text fw={700}>Каналы</Text>
        <Button variant="subtle" size="compact-md" onClick={() => openModal("adding")}>
          +
        </Button>
      </Group>
      <ScrollArea flex={1}>
        <Stack gap={4} px="xs">
          {channels.map((channel) => (
            <ChannelButton
              key={channel.id}
              channel={channel}
              active={channel.id === currentChannel?.id}
            />
          ))}
        </Stack>
      </ScrollArea>
    </Stack>
  );
};

export default ChannelsList;
