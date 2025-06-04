import ListUsuarios from "@/components/ui/Usuarios/listUsuarios";
import { Colors } from "@/theme/Colors";
import { Box } from "@chakra-ui/react";

const GestionUsuarios = () => {
  return (
    <Box bg={Colors.pageBgColor} minH="100vh" p={8} position="relative">
      <ListUsuarios />
    </Box>
  );
};

export default GestionUsuarios;
