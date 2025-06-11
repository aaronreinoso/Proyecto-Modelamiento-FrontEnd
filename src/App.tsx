import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import ProtectedRoute from "./components/ProtectedRoute";
import { AccesoDenegado } from "./screens/AccesoDenegado";
import GestionClientes from "./screens/GestionClientes";

import DashboardCliente from "./screens/DashboardCliente";
import GestionUsuarios from "./screens/GestionUsuarios";
import Home from "./screens/Home";
import Login from "./screens/Login";
import Perfil from "./screens/Perfil";
import CrearSeguroFormScreen from "./screens/CrearSeguroFormScreen";
import CrearClienteFormScreen from "./screens/CrearClienteFormScreen";
import GestionSeguros from "./screens/GestionSeguros";
import Nav from "./components/ui/nav";
import ContratarSeguro from "./screens/ContratarSeguro";
import ClienteSeguros from "./components/ui/Clientes/ClienteSeguros";
import GestionCS from "./screens/GestionCS";
import NavClientes from "./components/ui/navClientes";
import GestionHistorialPago from "./screens/GestionHistorialPago";
import PagarSeguro from "./components/ui/Seguros/PagarSeguro";
import FirmarContrato from "./components/ui/Clientes/FirmarContrato";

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
              allowedRoles={["Administrador", "Agente"]}
            >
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
              <NavClientes/>
              <GestionCS />
            </ProtectedRoute>
          }
        />
        <Route
          path="/gestionHistorialPago"
          element={
            <ProtectedRoute allowedRoles={["Cliente"]}>
              {/* Solo cliente */}
              <NavClientes/>
              <GestionHistorialPago />
            </ProtectedRoute>
          }
        />
         <Route
          path="/PagarSeguro"
          element={
            <ProtectedRoute allowedRoles={["Cliente"]}>
              {/* Solo cliente */}
              <NavClientes/>
              <PagarSeguro />
            </ProtectedRoute>
          }
        />
        <Route
          path="/FirmarContrato"
          element={
            <ProtectedRoute allowedRoles={["Cliente"]}>
              {/* Solo cliente */}
              <NavClientes/>
              <FirmarContrato />
            </ProtectedRoute>
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
