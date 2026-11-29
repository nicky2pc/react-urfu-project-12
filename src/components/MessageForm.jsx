import { Button, Group, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { useEffect, useRef } from "react";

import { useAuth } from "../auth/AuthContext.js";
import { useChatApi } from "../chat/ChatContext.js";

const MessageForm = ({ channelId }) => {
  const { sendMessage } = useChatApi();
  const { user } = useAuth();
  const inputRef = useRef(null);
  const form = useForm({ initialValues: { body: "" } });

  useEffect(() => {
    if (!form.submitting) {
      inputRef.current?.focus();
    }
  }, [channelId, form.submitting]);

  const handleSubmit = async ({ body }) => {
    try {
      await sendMessage({ body: body.trim(), channelId, username: user.username });
      form.reset();
    } catch {
      form.setErrors({ body: "Ошибка соединения" });
    }
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Group gap="xs" wrap="nowrap" align="flex-start">
        <TextInput
          ref={inputRef}
          flex={1}
          aria-label="Новое сообщение"
          placeholder="Введите сообщение..."
          autoComplete="off"
          {...form.getInputProps("body")}
        />
        <Button type="submit" loading={form.submitting} disabled={form.values.body.trim() === ""}>
          Отправить
        </Button>
      </Group>
    </form>
  );
};

export default MessageForm;
