import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Login from "./screens/Login";
import GestionAdmin from "./screens/GestionUsuarios";
import { AccesoDenegado } from "./screens/AccesoDenegado";
import ProtectedRoute from "./components/ProtectedRoute";
import { GestionSeguros } from "./screens/GestionSeguros";
import { GestionClientes } from "./screens/GestionClientes";
import Home from "./screens/Home";
import Perfil from "./screens/Perfil";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/gestion-admin" element={<GestionAdmin />} />
        <Route path="/home" element={<Home />} />
        <Route path="/acceso-denegado" element={<AccesoDenegado />} />
        <Route path="/perfil" element={<Perfil/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
