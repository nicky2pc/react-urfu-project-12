import { Anchor, Button, Container, Group } from "@mantine/core";
import { Link } from "react-router-dom";

import { useAuth } from "../auth/AuthContext.js";
import { pageRoutes } from "../routes.js";

const Header = () => {
  const { user, logOut } = useAuth();

  return (
    <Container fluid h="100%">
      <Group h="100%" justify="space-between">
        <Anchor component={Link} to={pageRoutes.root()} fw={700} size="lg" underline="never">
          Hexlet Chat
        </Anchor>
        {user && (
          <Button variant="default" onClick={logOut}>
            Выйти
          </Button>
        )}
      </Group>
    </Container>
  );
};

export default Header;
