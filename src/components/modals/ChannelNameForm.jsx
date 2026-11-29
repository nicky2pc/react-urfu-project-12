import { Button, Group, Stack, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { useTranslation } from "react-i18next";

import { useChannels } from "../../chat/ChatContext.js";
import { useNotifier } from "../../notifications/NotifierContext.js";
import validateChannelName from "./validateChannelName.js";

const ChannelNameForm = ({ initialName = "", onSubmit, onCancel }) => {
  const { t } = useTranslation();
  const { data: channels } = useChannels();
  const notifier = useNotifier();
  const form = useForm({
    initialValues: { name: initialName },
    validate: { name: validateChannelName(channels, t) },
    validateInputOnChange: true,
  });

  const handleSubmit = async ({ name }) => {
    try {
      await onSubmit(name.trim());
    } catch {
      notifier.error();
    }
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        <TextInput
          label={t("modals.channelName")}
          autoComplete="off"
          data-autofocus
          {...form.getInputProps("name")}
        />
        <Group justify="flex-end">
          <Button variant="default" onClick={onCancel} disabled={form.submitting}>
            {t("modals.cancel")}
          </Button>
          <Button type="submit" loading={form.submitting}>
            {t("modals.submit")}
          </Button>
        </Group>
      </Stack>
    </form>
  );
};

export default ChannelNameForm;
