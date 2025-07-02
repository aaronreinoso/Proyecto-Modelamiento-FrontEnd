import ListClientes from "@/components/ui/Clientes/listClientes";
import { Colors } from "@/theme/Colors";
import { Box } from "@chakra-ui/react";

const GestionClientes = () => {
  return (
    <Box bg={Colors.pageBgColor} minH="100vh" p={8} position="relative">
      <ListClientes />
    </Box>
  );
};

export default GestionClientes;