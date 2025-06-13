import ListClientes from "@/components/ui/Clientes/listClientes";
import { Colors } from "@/theme/Colors";
import { Box } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";

const GestionClientes = () => {
  const navigate = useNavigate();

  const handleCerrarSesion = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <Box bg={Colors.pageBgColor} minH="100vh">
      <ListClientes />
    </Box>
  );
};

export default GestionClientes;
