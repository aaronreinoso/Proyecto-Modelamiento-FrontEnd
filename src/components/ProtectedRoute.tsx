import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, allowedRole }:any) => {
  const roleId = localStorage.getItem("roleId");
  console.log("🚀 ~ ProtectedRoute ~ roleId:", roleId)
  console.log("🚀 ~ ProtectedRoute ~ allowedRole:", allowedRole)

  if (roleId !== allowedRole) {
    return <Navigate to="/acceso-denegado" replace />;
  }

  return children;
};

export default ProtectedRoute;