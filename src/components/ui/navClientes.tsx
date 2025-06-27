import logo from "@/assets/logo.png";
import { ProfileIcon } from "@/components/ui/icons";
import TopActionButton from "@/components/ui/TopActionButton";
import { Colors } from "@/theme/Colors";
import { Box, Button, Flex, Heading, Image } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";

const NavClientes = () => {
  const roleName = localStorage.getItem("roleName");

  const navigate = useNavigate();

  const handleCerrarSesion = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <Box>
      <Flex
        direction={{ base: "column", md: "row" }}
        justifyContent="space-between"
        alignItems="center"
        mb={6}
        gap={4}
      >
        <Flex alignItems="center" gap={2} wrap="wrap">
          <Heading size={{ base: "md", md: "xl" }} color="black">
            {/* mostrar el nombre del usuario */}
            {`Hola, ${localStorage.getItem("userName") || "Usuario"}.`}
          </Heading>
          <Image
            src={logo}
            alt="Hello Kitty Icon"
            boxSize="50px"
            borderRadius="full"
          />
        </Flex>
        <Flex alignItems="center" gap={2} wrap="wrap">
          <TopActionButton
            ariaLabel="Perfil"
            fontSize="2xl"
            onClick={() => navigate("/perfil")}
          >
            <ProfileIcon />
          </TopActionButton>
          <Button
            onClick={handleCerrarSesion}
            bg="black"
            color="white"
            _hover={{ bg: "gray.700" }}
          >
            Cerrar sesión
          </Button>
        </Flex>
      </Flex>

      {/* Botones de navegación */}
      <Flex alignItems="center" gap={4} mb={1} wrap="wrap" justifyContent="flex-start" px={4}>
        {roleName === "Cliente" && (
          <>
            <Button
              onClick={() => navigate("/GestionCS")}
              bg={window.location.pathname === "/GestionCS" ? Colors.primaryColor : "white"}
              color={window.location.pathname === "/GestionCS" ? "white" : "black"}
              borderRadius="md"
              _hover={{ bg: Colors.hoverColor }}
            >
              Seguros
            </Button>

            <Button
              onClick={() => navigate("/GestionHistorialPago")}
              bg={window.location.pathname === "/GestionHistorialPago" ? Colors.primaryColor : "white"}
              color={window.location.pathname === "/GestionHistorialPago" ? "white" : "black"}
              borderRadius="md"
              _hover={{ bg: Colors.hoverColor }}
            >
              Historial de Pago
            </Button>
        <Button 
          onClick={() => navigate("/GestionHistorialReembolsos")}
          bg={
            window.location.pathname === "/GestionHistorialReembolsos"
              ? Colors.primaryColor
              : "white"
          }
          color={
            window.location.pathname === "/GestionHistorialReembolsos"
              ? "white"
              : "black"
          }
          borderRadius="md"
          _hover={{ bg: Colors.hoverColor }}
        >
          Historial Reembolso
        </Button>
      </>
    )}
      </Flex>
    </Box>
  );
};

export default NavClientes;
