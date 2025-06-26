import ListReembolsos from "@/components/ui/Seguros/listReembolsos";
import { Colors } from "@/theme/Colors";
import { Box } from "@chakra-ui/react";

const GestionReembolsos = () => {
  return (
    <Box bg={Colors.pageBgColor} minH="100vh" p={8}>
      <ListReembolsos />
    </Box>
  );
};

export default GestionReembolsos;
