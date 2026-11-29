import { Button, Group, Stack, Text } from "@mantine/core";
import { useMutation } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

import { useChatApi } from "../../chat/ChatContext.js";

const RemoveChannel = ({ channelId, onClose }) => {
  const { t } = useTranslation();
  const { removeChannel } = useChatApi();
  const mutation = useMutation({ mutationFn: removeChannel, onSuccess: onClose });

  return (
    <Stack>
      <Text>{t("modals.confirmRemove")}</Text>
      {mutation.isError && <Text c="red">{t("errors.network")}</Text>}
      <Group justify="flex-end">
        <Button variant="default" onClick={onClose} disabled={mutation.isPending}>
          {t("modals.cancel")}
        </Button>
        <Button
          color="red"
          loading={mutation.isPending}
          onClick={() => mutation.mutate(channelId)}
          data-autofocus
        >
          {t("modals.remove")}
        </Button>
      </Group>
    </Stack>
  );
};

export default RemoveChannel;
