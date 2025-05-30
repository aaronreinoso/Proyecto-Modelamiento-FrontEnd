import { Navigate } from "react-router-dom";

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles: string[]; // Array de roleIds permitidos (ej: ['admin', 'user'])
}

const ProtectedRoute = ({ children, allowedRoles }: ProtectedRouteProps) => {
  // Obtener datos simples del localStorage
  const roleId = localStorage.getItem("roleId");
  const roleName = localStorage.getItem("roleName");
  console.log("🚀 ~ ProtectedRoute ~ roleName:", roleName)
  const userId = localStorage.getItem("userId");

  // 1. Verificar si el usuario no está autenticado
  if (!userId) {
    return <Navigate to="/login" replace />;
  }

  // 2. Verificar si el rol del usuario está entre los permitidos
  if (
    allowedRoles.length > 0 &&
    (!roleName || !allowedRoles.includes(roleName))
  ) {
    return <Navigate to="/acceso-denegado" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
