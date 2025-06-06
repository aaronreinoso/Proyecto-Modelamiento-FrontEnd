import ListContratarSeguros from "@/components/ui/Seguros/listContratarSeguros";
import { Colors } from "@/theme/Colors";
import { Box } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";

const GestionContratos = () => {
  const navigate = useNavigate();

  const handleCerrarSesion = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <Box bg={Colors.pageBgColor} minH="100vh" p={8} position="relative">
      <ListContratarSeguros />
    </Box>
  );
};

export default GestionContratos;
