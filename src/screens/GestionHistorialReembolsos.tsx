import ListHReembolsos from "@/components/ui/Seguros/listHReembolsos";
import { Colors } from "@/theme/Colors";
import { Box } from "@chakra-ui/react";

const GestionHistorialReembolsos = () => {
  return (
    <Box bg={Colors.pageBgColor} minH="100vh">
      <ListHReembolsos />
    </Box>
  );
};

export default GestionHistorialReembolsos;
