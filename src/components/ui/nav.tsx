import logo from "@/assets/logo.png";
import { ProfileIcon } from "@/components/ui/icons";
import TopActionButton from "@/components/ui/TopActionButton";
import { Colors } from "@/theme/Colors";
import { Box, Button, Flex, Heading, Image } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";

const Nav = () => {
  const navigate = useNavigate();
  // get actual path
  console.log("Current path:", window.location.pathname);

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
        <Button
          onClick={() => navigate("/gestion-usuarios")}
          bg={
            window.location.pathname === "/gestion-usuarios"
              ? Colors.primaryColor
              : "white"
          }
          color={
            window.location.pathname === "/gestion-usuarios" ? "white" : "black"
          }
          borderRadius="md"
          _hover={{ bg: Colors.hoverColor }}
        >
          Usuarios
        </Button>
        <Button
          onClick={() => navigate("/gestion-seguros")}
          bg={
            window.location.pathname === "/gestion-seguros"
              ? Colors.primaryColor
              : "white"
          }
          color={
            window.location.pathname === "/gestion-seguros" ? "white" : "black"
          }
          borderRadius="md"
          _hover={{ bg: Colors.hoverColor }}
        >
          Seguros
        </Button>
      </Flex>
    </Box>
  );
};

export default Nav;
