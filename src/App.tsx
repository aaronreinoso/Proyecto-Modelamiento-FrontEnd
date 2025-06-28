import { BrowserRouter, Route, Routes } from "react-router-dom";

import ProtectedRoute from "./components/ProtectedRoute";
import { AccesoDenegado } from "./screens/AccesoDenegado";
import GestionClientes from "./screens/GestionClientes";

import ClienteSeguros from "./components/ui/Clientes/ClienteSeguros";
import Nav from "./components/ui/nav";
import NavClientes from "./components/ui/navClientes";
import PagarSeguro from "./components/ui/Seguros/PagarSeguro";
import ContratarSeguro from "./screens/ContratarSeguro";
import CrearClienteFormScreen from "./screens/CrearClienteFormScreen";
import CrearSeguroFormScreen from "./screens/CrearSeguroFormScreen";
import DashboardCliente from "./screens/DashboardCliente";
import GestionCS from "./screens/GestionCS";
import GestionHistorialPago from "./screens/GestionHistorialPago";
import GestionSeguros from "./screens/GestionSeguros";
import GestionUsuarios from "./screens/GestionUsuarios";
import Home from "./screens/Home";
import Login from "./screens/Login";
import Perfil from "./screens/Perfil";
import GestionReembolsos from "./screens/GestionReembolso";
import GestionHistorialReembolsos from "./screens/GestionHistorialReembolsos";
import GestionReportes from "./screens/GestionReportes";
import GenerarReportes from "./screens/GenerarReportes";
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
            <ProtectedRoute allowedRoles={["Administrador", "Agente"]}>
              {/* Todos los roles */}
              <Home />
            </ProtectedRoute>
          }
        />

        <Route
          path="/gestion-usuarios"
          element={
            <ProtectedRoute allowedRoles={["Administrador"]}>
              {/* Solo admin */}
              <Nav />
              <GestionUsuarios />
            </ProtectedRoute>
          }
        />

        <Route
          path="/gestion-seguros"
          element={
            <ProtectedRoute allowedRoles={["Administrador"]}>
              {/* Solo admin */}
              <Nav />
              <GestionSeguros />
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
          path="/crear-seguro/:seguroId"
          element={
            <ProtectedRoute allowedRoles={["Administrador"]}>
              {/* Admin y gestor */}
              <CrearSeguroFormScreen />
            </ProtectedRoute>
          }
        />

        <Route
          path="/contratar-seguro"
          element={
            <ProtectedRoute allowedRoles={["Administrador", "Agente"]}>
              {/* Admin y gestor */}
              <ContratarSeguro />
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
          path="/dashboard-cliente"
          element={
            <ProtectedRoute allowedRoles={["Cliente"]}>
              {/* Admin y cliente */}
              <DashboardCliente />
            </ProtectedRoute>
          }
        />
        <Route
          path="/gestion-clientes"
          element={
            <ProtectedRoute allowedRoles={["Administrador", "Agente"]}>
              {/* Admin y agente */}
              <Nav />
              <GestionClientes />
            </ProtectedRoute>
          }
        />
        <Route
          path="/crear-cliente"
          element={
            <ProtectedRoute allowedRoles={["Administrador", "Agente"]}>
              {/* Admin y gestor */}
              <CrearClienteFormScreen />
            </ProtectedRoute>
          }
        />

        <Route
          path="/crear-cliente/:clienteId"
          element={
            <ProtectedRoute allowedRoles={["Administrador", "Agente"]}>
              {/* Admin y gestor */}
              <CrearClienteFormScreen />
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
        <Route
          path="/ClienteSeguros"
          element={
            <ProtectedRoute allowedRoles={["Cliente"]}>
              {/* Solo cliente*/}
              <ClienteSeguros />
            </ProtectedRoute>
          }
        />
        <Route
          path="/gestionCS"
          element={
            <ProtectedRoute allowedRoles={["Cliente"]}>
              {/* Solo cliente */}
              <NavClientes />

              <GestionCS />
            </ProtectedRoute>
          }
        />
        <Route
          path="/gestionHistorialPago"
          element={
            <ProtectedRoute allowedRoles={["Cliente"]}>
              {/* Solo cliente */}
              <NavClientes />
              <GestionHistorialPago />
            </ProtectedRoute>
          }
        />
        <Route
          path="/PagarSeguro"
          element={
            <ProtectedRoute allowedRoles={["Cliente"]}>
              {/* Solo cliente */}
              <NavClientes />
              <PagarSeguro />
            </ProtectedRoute>
          }
        />
         <Route
          path="/GestionReembolsos"
          element={
            <ProtectedRoute allowedRoles={["Agente","Administrador"]}>
              {/* Solo cliente */}
              <Nav />
              <GestionReembolsos />
            </ProtectedRoute>
          }
        />
        <Route
          path="/GestionHistorialReembolsos"
          element={
            <ProtectedRoute allowedRoles={["Cliente"]}>
              {/* Solo cliente */}
              <NavClientes />
              <GestionHistorialReembolsos />
            </ProtectedRoute>
          }
        />
         <Route
          path="/GestionReportes"
          element={
            <ProtectedRoute allowedRoles={["Agente","Administrador"]}>
              {/* Solo agente y administrador */}
              <Nav />
              <GestionReportes />
            </ProtectedRoute>
          }
        />
          <Route
          path="/GenerarReportes"
          element={
            <ProtectedRoute allowedRoles={["Agente","Administrador"]}>
              {/* Solo agente y administrador */}
              <GenerarReportes />
            </ProtectedRoute>
          }
        />
      

      </Routes>
    </BrowserRouter>
  );
}

export default App;
