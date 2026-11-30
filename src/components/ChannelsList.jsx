import { Button, Group, Menu, ScrollArea, Stack, Text, VisuallyHidden } from "@mantine/core";

import { useTranslation } from "react-i18next";

import { useChannels, useCurrentChannel, useUiStore } from "../chat/ChatContext.js";

const ChannelButton = ({ channel, active }) => {
  const { t } = useTranslation();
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
      <Text truncate inherit>
        <Text span inherit mr={4}>
          #
        </Text>
        {channel.name}
      </Text>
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
            <span aria-hidden="true">▾</span>
            <VisuallyHidden>{t("chat.manageChannel")}</VisuallyHidden>
          </Button>
        </Menu.Target>
        <Menu.Dropdown>
          <Menu.Item onClick={() => openModal("removing", channel.id)}>
            {t("chat.removeChannel")}
          </Menu.Item>
          <Menu.Item onClick={() => openModal("renaming", channel.id)}>
            {t("chat.renameChannel")}
          </Menu.Item>
        </Menu.Dropdown>
      </Menu>
    </Button.Group>
  );
};

const ChannelsList = () => {
  const { t } = useTranslation();
  const { data: channels } = useChannels();
  const currentChannel = useCurrentChannel();
  const openModal = useUiStore((state) => state.openModal);

  return (
    <Stack gap="xs" h="100%">
      <Group justify="space-between" px="sm">
        <Text fw={700}>{t("chat.channels")}</Text>
        <Button variant="subtle" size="compact-md" onClick={() => openModal("adding")}>
          {t("chat.addChannel")}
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
