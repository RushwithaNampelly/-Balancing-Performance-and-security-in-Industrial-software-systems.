import { Navigate } from "react-router-dom";

const ProtectedRoute = ({
  children,
  allowedRole,
}: {
  children: any;
  allowedRole: string;
}) => {
  const token =
    localStorage.getItem("token") || sessionStorage.getItem("token");

  let role =
    localStorage.getItem("role") || sessionStorage.getItem("role");

  if (!token || !role) {
    return <Navigate to="/login" replace />;
  }

  role = role.replace("ROLE_", "").toUpperCase();

  if (role !== allowedRole) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
