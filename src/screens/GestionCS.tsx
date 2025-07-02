import ClienteSeguros from "@/components/ui/Clientes/ClienteSeguros";
import { Colors } from "@/theme/Colors";
import { Box } from "@chakra-ui/react";

const GestionCS = () => {
  return (
    <Box bg={Colors.pageBgColor} minH="100vh" mt={10} position="relative">
      <ClienteSeguros />
    </Box>
  );
};

export default GestionCS;
