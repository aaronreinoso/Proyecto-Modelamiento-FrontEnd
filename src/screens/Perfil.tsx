import { Box, Button, Flex, Heading, Text } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { Colors } from "@/theme/Colors";

const Perfil = () => {
    const navigate = useNavigate();

  return (
    <Box>
      <Heading as="h2" size="xl" mb={6}>
        Perfil de Usuario
      </Heading>
      <Text mb={4}>Aquí puedes ver y editar tu información de perfil.</Text>
      <Button colorScheme="teal">Editar Perfil</Button>
          <Flex justify="flex-start" mb={3} mt={8}>
          <Button
            bg={Colors.primaryColor}
            color="white"
            _hover={{ bg: Colors.hoverColor }}
            onClick={() => navigate(-1)}
          >
            Volver
          </Button>
        </Flex>
   
    </Box>
  );
};

export default Perfil;
