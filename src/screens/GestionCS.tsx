import ClienteSeguros from "@/components/ui/Clientes/ClienteSeguros";
import { Colors } from "@/theme/Colors";
import { Box } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";

const GestionCS = () => {
  const navigate = useNavigate();

  const handleCerrarSesion = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <Box bg={Colors.pageBgColor} minH="100vh" mt={10} position="relative">
      <ClienteSeguros />
    </Box>
  );
};

export default GestionCS;
