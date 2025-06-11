import {
  Box,
  Button,
  Flex,
  Heading,
  Image,
} from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { Colors } from "@/theme/Colors";

const FirmarContrato = () => {
  const navigate = useNavigate();

  const handleEnviar = () => {
    console.log("Contrato firmado y enviado.");
  };

  const handleCancelar = () => {
    navigate(-1);
  };

  return (
    <Box bg="#ffe6ee" minH="100vh" p={8} display="flex" justifyContent="center">
      <Box bg="white" borderRadius="xl" p={8} w="100%" maxW="700px" boxShadow="lg">
        {/* Título */}
        <Heading size="lg" color={Colors.primaryColor} mb={6}>
          Firmar Contrato
        </Heading>

        {/* Área del contrato */}
        <Box
          bg="#e5e5e5"
          borderRadius="2xl"
          p={6}
          mb={6}
          boxShadow="sm"
          display="flex"
          justifyContent="center"
        >
          <Image
            src="/contrato.svg" // asegúrate de tener esta imagen
            alt="Contrato a firmar"
            maxW="100%"
            maxH="400px"
            objectFit="contain"
          />
        </Box>

        {/* Botones */}
        <Flex justifyContent="flex-end" gap={4}>
          <Button
            bg="black"
            color="white"
            _hover={{ bg: "gray.500" }}
            onClick={handleCancelar}
          >
            Cancelar
          </Button>
          <Button
            bg={Colors.primaryColor}
            color="white"
            _hover={{ bg: Colors.hoverColor }}
            onClick={handleEnviar}
          >
            Enviar
          </Button>
        </Flex>
      </Box>
    </Box>
  );
};

export default FirmarContrato;
