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
import { useTranslation } from "react-i18next";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { HttpError } from "../api/createHttpClient.js";
import { useAuth } from "../auth/AuthContext.js";
import { useNotifier } from "../notifications/NotifierContext.js";
import { pageRoutes } from "../routes.js";

const LoginPage = () => {
  const { t } = useTranslation();
  const { logIn } = useAuth();
  const notifier = useNotifier();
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
        form.setErrors({ username: true, password: t("login.invalidCredentials") });
        return;
      }
      notifier.error();
    }
  };

  return (
    <Container size="xs" py="xl">
      <Paper withBorder shadow="sm" p="xl" radius="md">
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack>
            <Title order={2} ta="center">
              {t("login.title")}
            </Title>
            <TextInput
              label={t("login.username")}
              autoComplete="username"
              required
              {...form.getInputProps("username")}
            />
            <PasswordInput
              label={t("login.password")}
              autoComplete="current-password"
              required
              {...form.getInputProps("password")}
            />
            <Button type="submit" fullWidth loading={form.submitting}>
              {t("login.submit")}
            </Button>
            <Text ta="center" size="sm">
              {t("login.noAccount")}{" "}
              <Anchor component={Link} to={pageRoutes.signup()}>
                {t("login.signupLink")}
              </Anchor>
            </Text>
          </Stack>
        </form>
      </Paper>
    </Container>
  );
};

export default LoginPage;
