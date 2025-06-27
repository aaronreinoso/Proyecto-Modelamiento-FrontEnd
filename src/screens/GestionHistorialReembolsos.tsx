import ListHReembolsos from "@/components/ui/Seguros/listHReembolsos";
import { Colors } from "@/theme/Colors";
import { Box } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";

const GestionHistorialReembolsos = () => {
  const navigate = useNavigate();

  const handleCerrarSesion = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <Box bg={Colors.pageBgColor} minH="100vh">
      <ListHReembolsos />
    </Box>
  );
};

export default GestionHistorialReembolsos;
