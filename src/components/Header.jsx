import { Anchor, Button, Container, Group } from "@mantine/core";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

import { useAuth } from "../auth/AuthContext.js";
import { pageRoutes } from "../routes.js";

const Header = () => {
  const { t } = useTranslation();
  const { user, logOut } = useAuth();

  return (
    <Container fluid h="100%">
      <Group h="100%" justify="space-between">
        <Anchor component={Link} to={pageRoutes.root()} fw={700} size="lg" underline="never">
          {t("header.brand")}
        </Anchor>
        {user && (
          <Button variant="default" onClick={logOut}>
            {t("header.logOut")}
          </Button>
        )}
      </Group>
    </Container>
  );
};

export default Header;
