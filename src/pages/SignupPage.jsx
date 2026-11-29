import { Button, Container, Paper, PasswordInput, Stack, TextInput, Title } from "@mantine/core";
import { hasLength, isNotEmpty, matchesField, useForm } from "@mantine/form";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import { HttpError } from "../api/createHttpClient.js";
import { useAuth } from "../auth/AuthContext.js";
import { useNotifier } from "../notifications/NotifierContext.js";
import { pageRoutes } from "../routes.js";

const required = (message, validator) => (value, values) =>
  isNotEmpty(message)(value) ?? validator(value, values);

const SignupPage = () => {
  const { t } = useTranslation();
  const { signUp } = useAuth();
  const notifier = useNotifier();
  const navigate = useNavigate();
  const form = useForm({
    initialValues: { username: "", password: "", confirmPassword: "" },
    validate: {
      username: required(
        t("validation.required"),
        hasLength({ min: 3, max: 20 }, t("validation.length")),
      ),
      password: required(
        t("validation.required"),
        hasLength({ min: 6 }, t("validation.passwordLength")),
      ),
      confirmPassword: matchesField("password", t("validation.passwordsMatch")),
    },
    validateInputOnChange: true,
  });

  const handleSubmit = async ({ username, password }) => {
    try {
      await signUp({ username: username.trim(), password });
      navigate(pageRoutes.root(), { replace: true });
    } catch (error) {
      if (error instanceof HttpError && error.status === 409) {
        form.setErrors({ username: t("signup.userExists") });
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
              {t("signup.title")}
            </Title>
            <TextInput
              label={t("signup.username")}
              autoComplete="username"
              {...form.getInputProps("username")}
            />
            <PasswordInput
              label={t("signup.password")}
              autoComplete="new-password"
              {...form.getInputProps("password")}
            />
            <PasswordInput
              label={t("signup.confirmPassword")}
              autoComplete="new-password"
              {...form.getInputProps("confirmPassword")}
            />
            <Button type="submit" fullWidth loading={form.submitting}>
              {t("signup.submit")}
            </Button>
          </Stack>
        </form>
      </Paper>
    </Container>
  );
};

export default SignupPage;
