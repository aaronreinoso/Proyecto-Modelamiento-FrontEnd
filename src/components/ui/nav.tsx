import logo from "@/assets/logo.png";
import { ProfileIcon } from "@/components/ui/icons";
import TopActionButton from "@/components/ui/TopActionButton";
import { Colors } from "@/theme/Colors";
import { Box, Button, Flex, Heading, Image } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";

const Nav = () => {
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
        my={10}
        gap={4}
      >
        <Flex alignItems="center" gap={2} wrap="wrap">
          <Heading size={{ base: "md", md: "xl" }} color="black">
            Gestion Admin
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
      <Flex alignItems="center" gap={4} mb={6}>
        {roleName === "Administrador" && (
          <Button
            onClick={() => navigate("/gestion-usuarios")}
            bg={
              window.location.pathname === "/gestion-usuarios"
                ? Colors.primaryColor
                : "white"
            }
            color={
              window.location.pathname === "/gestion-usuarios"
                ? "white"
                : "black"
            }
            borderRadius="md"
            _hover={{ bg: Colors.hoverColor }}
          >
            Usuarios
          </Button>
        )}
        {roleName === "Administrador" && (
          <Button
            onClick={() => navigate("/gestion-seguros")}
            bg={
              window.location.pathname === "/gestion-seguros"
                ? Colors.primaryColor
                : "white"
            }
            color={
              window.location.pathname === "/gestion-seguros"
                ? "white"
                : "black"
            }
            borderRadius="md"
            _hover={{ bg: Colors.hoverColor }}
          >
            Seguros
          </Button>
        )}
        {roleName === "Administrador" || roleName === "Agente" ? (
          <Button
            onClick={() => navigate("/gestion-clientes")}
            bg={
              window.location.pathname === "/gestion-clientes"
                ? Colors.primaryColor
                : "white"
            }
            color={
              window.location.pathname === "/gestion-clientes"
                ? "white"
                : "black"
            }
            borderRadius="md"
            _hover={{ bg: Colors.hoverColor }}
          >
            Clientes
          </Button>
        ) : null}
        {/*<Button
          onClick={() => navigate("/gestion-contratos")}
          bg={
            window.location.pathname === "/gestion-contratos"
              ? Colors.primaryColor
              : "white"
          }
          color={
            window.location.pathname === "/gestion-contratos"
              ? "white"
              : "black"
          }
          borderRadius="md"
          _hover={{ bg: Colors.hoverColor }}
        >
          Contratar Seguro
        </Button>

        {/* <Flex alignItems="center" gap={4} mb={6} wrap="wrap">
        <Button bg="white" color="black" borderRadius="md">
          Clientes
        </Button>
        <Button bg="white" color="black" borderRadius="md">
          Contratador Seguro
        </Button>
        <Button bg="white" color="black" borderRadius="md">
          Aceptar Reembolso
        </Button>
        <Button bg="white" color="black" borderRadius="md">
          Reportar
        </Button>
      </Flex> */}
      </Flex>
    </Box>
  );
};

export default Nav;
