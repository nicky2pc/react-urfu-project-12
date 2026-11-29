import { Navigate, useLocation } from "react-router-dom";

import { useAuth } from "../auth/AuthContext.js";
import { pageRoutes } from "../routes.js";

const PrivateRoute = ({ children }) => {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    return <Navigate to={pageRoutes.login()} state={{ from: location }} replace />;
  }
  return children;
};

export default PrivateRoute;
