import { Button, Group, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";

const MessageForm = () => {
  const form = useForm({ initialValues: { body: "" } });

  return (
    <form onSubmit={form.onSubmit(() => {})}>
      <Group gap="xs" wrap="nowrap">
        <TextInput
          flex={1}
          aria-label="Новое сообщение"
          placeholder="Введите сообщение..."
          autoComplete="off"
          {...form.getInputProps("body")}
        />
        <Button type="submit">Отправить</Button>
      </Group>
    </form>
  );
};

export default MessageForm;
