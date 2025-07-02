import ListClientes from "@/components/ui/Clientes/listClientes";
import { Colors } from "@/theme/Colors";
import { Box } from "@chakra-ui/react";

const GestionClientes = () => {
  return (
    <Box bg={Colors.pageBgColor} minH="100vh">
      <ListClientes />
    </Box>
  );
};

export default GestionClientes;