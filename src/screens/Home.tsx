import { Box, Flex, Text, Grid, Button } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { BellIcon, EnvelopeIcon, ProfileIcon } from "@/components/ui/icons";
import FeatureCard from "@/components/ui/FeatureCard";
import TopActionButton from "../components/ui/TopActionButton";

const Home = () => {
  const navigate = useNavigate();

  const handleCerrarSesion = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <Box bg="gray.50" minH="100vh" p={6}>
      {/* Encabezado */}
      <Flex justify="space-between" align="center" mb={6}>
        <Text fontSize="lg" fontWeight="bold">
          Página Principal
        </Text>
        <Flex align="center" gap={4}>
          {/*<TopActionButton ariaLabel="Notificaciones" count={4} fontSize="xl">
            <BellIcon />
          </TopActionButton>

          <TopActionButton ariaLabel="Mensajes" count={1} fontSize="lg">
            <EnvelopeIcon />
          </TopActionButton>
          }

          <TopActionButton
            ariaLabel="Perfil"
            fontSize="2xl"
            onClick={() => navigate("/perfil")}
          >
            <ProfileIcon />
          </TopActionButton>
          */}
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

      {/* Vista general */}
      <Text fontSize="xl" fontWeight="bold" mb={4}>
        Vista general
      </Text>
      <Box height="1px" bg="gray.200" mb={6} />

      {/* Casilla: Gestión de Usuarios */}
      <Grid templateColumns="repeat(auto-fit, minmax(280px, 1fr))" gap={6}>
        <Grid templateColumns="repeat(auto-fit, minmax(280px, 1fr))" gap={6}>
          <FeatureCard
            title="Gestión de Usuarios"
            color="pink.100"
            textColor="pink.700"
            route="/gestion-usuarios"
          />
        </Grid>
      </Grid>
      <Grid templateColumns="repeat(auto-fit, minmax(280px, 1fr))" gap={6}>
        <Grid templateColumns="repeat(auto-fit, minmax(280px, 1fr))" gap={6}>
          <FeatureCard
            title="Gestión Clientes"
            color="pink.100"
            textColor="pink.700"
            route="/gestion-clientes"
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default Home;
