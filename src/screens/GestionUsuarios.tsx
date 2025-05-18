import { Colors } from "@/theme/Colors";
import { Button } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";

const GestionUsuarios = () => {
  const navigate = useNavigate(); // ← hook de navegación
  const navigateSeguros = () => {
    navigate("/gestion-seguros");
  };

  const navigateClientes = () => {
    navigate("/gestion-clientes");
  };
  return (
    <div>
      GestionUsuarios
      <Button
        // bg={Colors.primaryColor}
        color="white"
        // _hover={{ bg: Colors.hoverColor }}
        width="full"
        onClick={navigateSeguros}
        size="lg"
        mt={2}
      >
        Iniciar Sesión
      </Button>
      <Button
        bg={Colors.primaryColor}
        color="white"
        _hover={{ bg: Colors.hoverColor }}
        width="full"
        onClick={navigateClientes}
        size="lg"
        mt={2}
      >
        Iniciar Sesión
      </Button>
    </div>
  );
};

export default GestionUsuarios;
