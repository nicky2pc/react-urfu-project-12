import { Button, Group, Stack, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";

import { useChannels } from "../../chat/ChatContext.js";
import validateChannelName from "./validateChannelName.js";

const ChannelNameForm = ({ initialName = "", onSubmit, onCancel }) => {
  const { data: channels } = useChannels();
  const form = useForm({
    initialValues: { name: initialName },
    validate: { name: validateChannelName(channels) },
    validateInputOnChange: true,
  });

  const handleSubmit = async ({ name }) => {
    try {
      await onSubmit(name.trim());
    } catch {
      form.setErrors({ name: "Ошибка соединения" });
    }
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        <TextInput
          label="Имя канала"
          autoComplete="off"
          data-autofocus
          {...form.getInputProps("name")}
        />
        <Group justify="flex-end">
          <Button variant="default" onClick={onCancel} disabled={form.submitting}>
            Отменить
          </Button>
          <Button type="submit" loading={form.submitting}>
            Отправить
          </Button>
        </Group>
      </Stack>
    </form>
  );
};

export default ChannelNameForm;
