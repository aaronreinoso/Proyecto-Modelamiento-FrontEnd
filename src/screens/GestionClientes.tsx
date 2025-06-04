import logo from "@/assets/logo.png";
import { ProfileIcon } from "@/components/ui/icons";
import ListClientes from "@/components/ui/Clientes/listClientes";
import TopActionButton from "@/components/ui/TopActionButton";
import ClientAxios from "@/config/axios";
import { Colors } from "@/theme/Colors";
import { Box, Button, Flex, Heading, Image } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const GestionClientes = () => {
  const [clientes, setClientes] = useState([]);
  const navigate = useNavigate();

  const handleCerrarSesion = () => {
    localStorage.clear();
    navigate("/");
  };

  useEffect(() => {
    const fetchClientes = async () => {
      ClientAxios.get("/Clientes")
        .then((response) => {
          const data = response.data;
          setClientes(data);
        });
    };
    fetchClientes();
  }, []);

  return (
    <Box bg={Colors.pageBgColor} minH="100vh" p={8} position="relative">
      <Flex
        direction={{ base: "column", md: "row" }}
        justifyContent="space-between"
        alignItems="center"
        mb={6}
        gap={4}
      >
        <Flex alignItems="center" gap={2} wrap="wrap">
          <Heading size={{ base: "md", md: "xl" }} color="black">
            Nombre aplicacion
          </Heading>
          <Image
            src={logo}
            alt="Logo"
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

      <Flex alignItems="center" gap={4} mb={6} wrap="wrap">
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
      </Flex>

      <Flex justifyContent="space-between" alignItems="center" mb={4}>
        <Heading size="md" color="black">
          Lista Clientes
        </Heading>
        <Button
          bg={Colors.primaryColor}
          color="white"
          onClick={() => navigate("/crear-cliente")}
          _hover={{ bg: Colors.hoverColor }}
        >
          Crear Cliente
        </Button>
      </Flex>

      <ListClientes items={clientes} />
    </Box>
  );
};

export default GestionClientes;
