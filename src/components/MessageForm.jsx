import { Button, Group, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

import { useAuth } from "../auth/AuthContext.js";
import { useChatApi } from "../chat/ChatContext.js";
import { useNotifier } from "../notifications/NotifierContext.js";

const MessageForm = ({ channelId }) => {
  const { t } = useTranslation();
  const { sendMessage } = useChatApi();
  const notifier = useNotifier();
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
      notifier.error();
    }
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Group gap="xs" wrap="nowrap" align="flex-start">
        <TextInput
          ref={inputRef}
          flex={1}
          aria-label={t("chat.newMessage")}
          placeholder={t("chat.messagePlaceholder")}
          autoComplete="off"
          {...form.getInputProps("body")}
        />
        <Button type="submit" loading={form.submitting} disabled={form.values.body.trim() === ""}>
          {t("chat.send")}
        </Button>
      </Group>
    </form>
  );
};

export default MessageForm;
