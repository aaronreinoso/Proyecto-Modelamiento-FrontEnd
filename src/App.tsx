import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Login from "./screens/Login";
import GestionAdmin from "./screens/GestionUsuarios";
import { AccesoDenegado } from "./screens/AccesoDenegado";
import ProtectedRoute from "./components/ProtectedRoute";
import { GestionSeguros } from "./screens/GestionSeguros";
import { GestionClientes } from "./screens/GestionClientes";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/gestion-admin" element={<GestionAdmin />} />
        <Route path="/acceso-denegado" element={<AccesoDenegado />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
