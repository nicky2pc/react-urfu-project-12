import { Button, Container, Paper, PasswordInput, Stack, TextInput, Title } from "@mantine/core";
import { hasLength, isNotEmpty, matchesField, useForm } from "@mantine/form";
import { useNavigate } from "react-router-dom";

import { HttpError } from "../api/createHttpClient.js";
import { useAuth } from "../auth/AuthContext.js";
import { pageRoutes } from "../routes.js";

const required = (validator) => (value, values) =>
  isNotEmpty("Обязательное поле")(value) ?? validator(value, values);

const SignupPage = () => {
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const form = useForm({
    initialValues: { username: "", password: "", confirmPassword: "" },
    validate: {
      username: required(hasLength({ min: 3, max: 20 }, "От 3 до 20 символов")),
      password: required(hasLength({ min: 6 }, "Не менее 6 символов")),
      confirmPassword: matchesField("password", "Пароли должны совпадать"),
    },
    validateInputOnChange: true,
  });

  const handleSubmit = async ({ username, password }) => {
    try {
      await signUp({ username: username.trim(), password });
      navigate(pageRoutes.root(), { replace: true });
    } catch (error) {
      if (error instanceof HttpError && error.status === 409) {
        form.setErrors({ username: "Такой пользователь уже существует" });
        return;
      }
      form.setErrors({ confirmPassword: "Ошибка соединения" });
    }
  };

  return (
    <Container size="xs" py="xl">
      <Paper withBorder shadow="sm" p="xl" radius="md">
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack>
            <Title order={2} ta="center">
              Регистрация
            </Title>
            <TextInput
              label="Имя пользователя"
              autoComplete="username"
              {...form.getInputProps("username")}
            />
            <PasswordInput
              label="Пароль"
              autoComplete="new-password"
              {...form.getInputProps("password")}
            />
            <PasswordInput
              label="Подтвердите пароль"
              autoComplete="new-password"
              {...form.getInputProps("confirmPassword")}
            />
            <Button type="submit" fullWidth loading={form.submitting}>
              Зарегистрироваться
            </Button>
          </Stack>
        </form>
      </Paper>
    </Container>
  );
};

export default SignupPage;
