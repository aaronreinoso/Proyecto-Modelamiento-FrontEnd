
import { useNavigate } from "react-router-dom";

const HistorialPago = () => {
  const navigate = useNavigate();

  const handleCerrarSesion = () => {
    localStorage.clear();
    navigate("/");
  };
    return (
        <div
        style={{
            color: "black",
        }}
        >
        Historial de Pagos
        <button onClick={handleCerrarSesion}>Cerrar sesión</button>
        </div>
    );

}
export default HistorialPago;

