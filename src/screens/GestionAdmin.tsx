import logo from "@/assets/logo.png";
import { ProfileIcon } from "@/components/ui/icons";
import ListSeguros from "@/components/ui/Seguros/listSeguros";
import TopActionButton from "@/components/ui/TopActionButton";
import ListUsuarios from "@/components/ui/Usuarios/listUsuarios";
import ClientAxios from "@/config/axios";
import { Colors } from "@/theme/Colors";
import { Box, Button, Flex, Heading, Image } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const GestionAdmin = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [seguros, setSeguros] = useState([]);

  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("usuarios");

  const handleCerrarSesion = () => {
    localStorage.clear();
    navigate("/");
  };

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
    if (tab === "seguros") {
      setActiveTab("seguros");
    }
  };

  useEffect(() => {
    const fetchUsuarios = async () => {
      ClientAxios.get("/usuarios") //Conecta a backend
        .then((response) => {
          const data = response.data;
          console.log("🚀 ~ .then ~ data:", data);
          setUsuarios(data);
        });
    };

    const fetchSeguros = async () => {
      ClientAxios.get("/seguros") //Conecta a backend
        .then((response) => {
          const data = response.data;
          setSeguros(data);
        });
    };

    fetchUsuarios();
    fetchSeguros();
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
            {activeTab === "seguros"
              ? "Gestión de Seguros"
              : "Gestión de Usuarios"}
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
          onClick={() => handleTabClick("usuarios")}
          bg={activeTab === "usuarios" ? Colors.primaryColor : "white"}
          color={activeTab === "usuarios" ? "white" : "black"}
          borderRadius="md"
          _hover={{ bg: Colors.hoverColor }}
        >
          Usuarios
        </Button>
        <Button
          onClick={() => handleTabClick("seguros")}
          bg={activeTab === "seguros" ? Colors.primaryColor : "white"}
          color={activeTab === "seguros" ? "white" : "black"}
          borderRadius="md"
          _hover={{ bg: Colors.hoverColor }}
        >
          Seguros
        </Button>
      </Flex>
      {activeTab === "seguros" ? (
        // <ListaSeguros items={seguros} />
        <ListSeguros items={seguros} />
      ) : (
        <ListUsuarios items={usuarios} />
      )}
    </Box>
  );
};

export default GestionAdmin;
