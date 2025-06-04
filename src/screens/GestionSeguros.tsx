import ListSeguros from "@/components/ui/Seguros/listSeguros";
import ClientAxios from "@/config/axios";
import { Colors } from "@/theme/Colors";
import { Box } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const GestionSeguros = () => {
  const [seguros, setSeguros] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    
    const fetchSeguros = async () => {
      ClientAxios.get("/seguros") //Conecta a backend
        .then((response) => {
          const data = response.data;
          console.log("🚀 ~ .then ~ data:", data);
          setSeguros(data);
        });
    };

    fetchSeguros();
  }, []);

  return (
    <Box bg={Colors.pageBgColor} minH="100vh" p={8} position="relative">
      <ListSeguros items={seguros} />
    </Box>
  );
};

export default GestionSeguros;
