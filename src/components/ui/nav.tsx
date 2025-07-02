import logo from "@/assets/logo.png";
import { ProfileIcon } from "@/components/ui/icons";
import TopActionButton from "@/components/ui/TopActionButton";
import { Colors } from "@/theme/Colors";
import { Box, Button, Flex, Heading, Image } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";

const Nav = () => {
  const roleName = localStorage.getItem("roleName");
  // Obtener solo la parte antes del @ del correo
  const userEmail = localStorage.getItem("userName") || "Usuario";
  const userNameOnly = userEmail.includes("@") ? userEmail.split("@")[0] : userEmail;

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
        textAlign="center"
        flexWrap="wrap"
      >
        {/* Saludo e icono a la izquierda */}
        <Flex alignItems="center" gap={2} wrap="wrap">
          <Heading size={{ base: "md", md: "xl" }} color="black">
            {`Hola, ${userNameOnly}.`}
          </Heading>
          <Image
            src={logo}
            alt="Hello Kitty Icon"
            boxSize="50px"
            borderRadius="full"
          />
        </Flex>
        {/* Gestion Admin centrado */}
        <Flex flex="1" justifyContent="center">
          <Heading size={{ base: "md", md: "xl" }} color="black">
            Gestion Admin
          </Heading>
        </Flex>
        {/* Perfil y cerrar sesión a la derecha */}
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

      {/* Menú de navegación */}
      <Flex
        wrap="wrap"
        gap={3}
        justify={{ base: "center", md: "flex-start" }}
        textAlign="center"
        mb={6}
      >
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

        {(roleName === "Administrador" || roleName === "Agente") && (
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
        {roleName === "Administrador" && (
          <Button
            onClick={() => navigate("/GestionReembolsos")}
            bg={
              window.location.pathname === "/GestionReembolsos"
                ? Colors.primaryColor
                : "white"
            }
            color={
              window.location.pathname === "/GestionReembolsos"
                ? "white"
                : "black"
            }
            borderRadius="md"
            _hover={{ bg: Colors.hoverColor }}
          >
            Aceptar Reembolso
          </Button>
        )}
         {roleName === "Administrador" && (
          <Button
            onClick={() => navigate("/GestionReportes")}
            bg={
              window.location.pathname === "/GestionReportes"
                ? Colors.primaryColor
                : "white"
            }
            color={
              window.location.pathname === "/GestionReportes"
                ? "white"
                : "black"
            }
            borderRadius="md"
            _hover={{ bg: Colors.hoverColor }}
          >
            Reportes
          </Button>
        )}
      </Flex>
    </Box>
  );
};

export default Nav;