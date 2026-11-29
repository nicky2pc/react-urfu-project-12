import { hasLength } from "@mantine/form";

const validateChannelName = (channels, t) => (value) => {
  const name = value.trim();
  const lengthError = hasLength({ min: 3, max: 20 }, t("validation.length"))(name);
  if (lengthError) {
    return lengthError;
  }
  return channels.some((channel) => channel.name === name) ? t("validation.unique") : null;
};
export default validateChannelName;
