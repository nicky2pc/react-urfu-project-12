import { Button, Group, Stack, Text } from "@mantine/core";
import { useMutation } from "@tanstack/react-query";

import { useChatApi } from "../../chat/ChatContext.js";

const RemoveChannel = ({ channelId, onClose }) => {
  const { removeChannel } = useChatApi();
  const mutation = useMutation({ mutationFn: removeChannel, onSuccess: onClose });

  return (
    <Stack>
      <Text>Уверены?</Text>
      {mutation.isError && <Text c="red">Ошибка соединения</Text>}
      <Group justify="flex-end">
        <Button variant="default" onClick={onClose} disabled={mutation.isPending}>
          Отменить
        </Button>
        <Button
          color="red"
          loading={mutation.isPending}
          onClick={() => mutation.mutate(channelId)}
          data-autofocus
        >
          Удалить
        </Button>
      </Group>
    </Stack>
  );
};

export default RemoveChannel;
