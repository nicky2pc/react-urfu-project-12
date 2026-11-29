import { hasLength } from "@mantine/form";

const validateChannelName = (channels) => (value) => {
  const name = value.trim();
  const lengthError = hasLength({ min: 3, max: 20 }, "От 3 до 20 символов")(name);
  if (lengthError) {
    return lengthError;
  }
  return channels.some((channel) => channel.name === name) ? "Должно быть уникальным" : null;
};
export default validateChannelName;
