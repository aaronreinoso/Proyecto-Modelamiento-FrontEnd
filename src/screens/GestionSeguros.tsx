import ListSeguros from "@/components/ui/Seguros/listSeguros";
import { Colors } from "@/theme/Colors";
import { Box } from "@chakra-ui/react";

const GestionSeguros = () => {
  return (
    <Box bg={Colors.pageBgColor} minH="100vh" p={8}>
      <ListSeguros />
    </Box>
  );
};

export default GestionSeguros;
