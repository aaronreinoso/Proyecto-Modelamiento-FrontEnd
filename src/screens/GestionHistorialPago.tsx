import HistorialPago from "@/components/ui/Clientes/HistorialPago";
import { Colors } from "@/theme/Colors";
import { Box } from "@chakra-ui/react";

const GestionHistorialPago = () => {
  return (
    <Box bg={Colors.pageBgColor} minH="100vh" p={8} position="relative">
      <HistorialPago />
    </Box>
  );
};

export default GestionHistorialPago;
