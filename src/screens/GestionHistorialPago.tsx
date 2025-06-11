import HistorialPago from "@/components/ui/Clientes/HistorialPago";
import { Colors } from "@/theme/Colors";
import { Box } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";

const GestionHistorialPago = () => {
  const navigate = useNavigate();

  const handleCerrarSesion = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <Box bg={Colors.pageBgColor} minH="100vh" p={8} position="relative">
      <HistorialPago />
    </Box>
  );
};

export default GestionHistorialPago;
