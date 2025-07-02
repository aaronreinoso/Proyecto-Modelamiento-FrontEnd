import { Colors } from "@/theme/Colors";
import { Box } from "@chakra-ui/react";
import GenerarReportes from "@/screens/GenerarReportes";

const GestionReportes = () => {
  return (
    <Box bg={Colors.pageBgColor} minH="100vh" p={8}>
      <GenerarReportes />
    </Box>
  );
};

export default GestionReportes ;
