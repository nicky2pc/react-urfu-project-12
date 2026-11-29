import { Anchor, Container, Stack, Text, Title } from "@mantine/core";
import { Link } from "react-router-dom";

import { pageRoutes } from "../routes.js";

const NotFoundPage = () => (
  <Container py="xl">
    <Stack align="center">
      <Title order={1}>Страница не найдена</Title>
      <Text>
        Но вы можете перейти{" "}
        <Anchor component={Link} to={pageRoutes.root()}>
          на главную страницу
        </Anchor>
      </Text>
    </Stack>
  </Container>
);

export default NotFoundPage;
