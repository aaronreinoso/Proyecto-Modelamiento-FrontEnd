import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import ProtectedRoute from "./components/ProtectedRoute";
import { AccesoDenegado } from "./screens/AccesoDenegado";
import GestionClientes from "./screens/GestionClientes";
import { GestionSeguros } from "./screens/GestionSeguros";

import DashboardCliente from "./screens/DashboardCliente";
import GestionAdmin from "./screens/GestionAdmin";
import Home from "./screens/Home";
import Login from "./screens/Login";
import Perfil from "./screens/Perfil";
import CrearSeguroFormScreen from "./screens/CrearSeguroFormScreen";
import CrearClienteFormScreen from "./screens/CrearClienteFormScreen";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/acceso-denegado" element={<AccesoDenegado />} />
        {/* Rutas protegidas */}
        <Route
          path="/home"
          element={
            <ProtectedRoute
              allowedRoles={["Administrador", "Agente", "cliente"]}
            >
              {/* Todos los roles */}
              <Home />
            </ProtectedRoute>
          }
        />

        <Route
          path="/gestion-admin"
          element={
            <ProtectedRoute allowedRoles={["Administrador"]}>
              {/* Solo admin */}
              <GestionAdmin />
            </ProtectedRoute>
          }
        />

        <Route
          path="/crear-seguro"
          element={
            <ProtectedRoute allowedRoles={["Administrador"]}>
              {/* Admin y gestor */}
              <CrearSeguroFormScreen />
            </ProtectedRoute>
          }
        />

        <Route
          path="/crear-cliente"
          element={
            <ProtectedRoute allowedRoles={["Agente", "Administrador"]}>
              {/* Admin y gestor */}
              <CrearClienteFormScreen />
            </ProtectedRoute>
          }
        />

        <Route
          path="/gestion-seguros"
          element={
            <ProtectedRoute allowedRoles={["Administrador", "Agente"]}>
              {/* Admin y gestor */}
              <GestionSeguros />
            </ProtectedRoute>
          }
        />

        <Route
          path="/gestion-clientes"
          element={
            <ProtectedRoute allowedRoles={["Administrador", "Cliente"]}>
              {/* Admin y cliente */}
              <GestionClientes />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard-cliente"
          element={
            <ProtectedRoute allowedRoles={["Cliente"]}>
              {/* Admin y cliente */}
              <DashboardCliente />
            </ProtectedRoute>
          }
        />

        <Route
          path="/perfil"
          element={
            <ProtectedRoute allowedRoles={[]}>
              {/* Solo requiere autenticación, cualquier rol */}
              <Perfil />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
