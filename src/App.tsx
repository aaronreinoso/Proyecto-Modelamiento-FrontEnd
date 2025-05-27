import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Login from "./screens/Login";
import GestionUsuarios from "./screens/GestionUsuarios";
import { AccesoDenegado } from "./screens/AccesoDenegado";
import ProtectedRoute from "./components/ProtectedRoute";
import { GestionSeguros } from "./screens/GestionSeguros";
import { GestionClientes } from "./screens/GestionClientes";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/Login" element={<Login />} />
        <Route
          path="/gestion-usuarios"
          element={
            <>
              {/* <ProtectedRoute allowedRole="8e2f6af5-8c43-4fc9-8665-daef4f93a260"> */}
                <GestionUsuarios />
              {/* </ProtectedRoute> */}
            </>
          }
        />
        <Route path="/acceso-denegado" element={<AccesoDenegado />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

