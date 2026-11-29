import {
  Anchor,
  Button,
  Container,
  Paper,
  PasswordInput,
  Stack,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { HttpError } from "../api/createHttpClient.js";
import { useAuth } from "../auth/AuthContext.js";
import { pageRoutes } from "../routes.js";

const LoginPage = () => {
  const { logIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const form = useForm({
    initialValues: { username: "", password: "" },
  });

  const handleSubmit = async (values) => {
    try {
      await logIn(values);
      navigate(location.state?.from?.pathname ?? pageRoutes.root(), { replace: true });
    } catch (error) {
      if (error instanceof HttpError && error.status === 401) {
        form.setErrors({ username: true, password: "Неверные имя пользователя или пароль" });
        return;
      }
      form.setErrors({ password: "Ошибка соединения" });
    }
  };

  return (
    <Container size="xs" py="xl">
      <Paper withBorder shadow="sm" p="xl" radius="md">
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack>
            <Title order={2} ta="center">
              Войти
            </Title>
            <TextInput
              label="Ваш ник"
              autoComplete="username"
              required
              {...form.getInputProps("username")}
            />
            <PasswordInput
              label="Пароль"
              autoComplete="current-password"
              required
              {...form.getInputProps("password")}
            />
            <Button type="submit" fullWidth loading={form.submitting}>
              Войти
            </Button>
            <Text ta="center" size="sm">
              Нет аккаунта?{" "}
              <Anchor component={Link} to={pageRoutes.signup()}>
                Регистрация
              </Anchor>
            </Text>
          </Stack>
        </form>
      </Paper>
    </Container>
  );
};

export default LoginPage;
