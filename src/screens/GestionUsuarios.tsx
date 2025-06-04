import ListSeguros from "@/components/ui/Seguros/listSeguros";
import ListUsuarios from "@/components/ui/Usuarios/listUsuarios";
import ClientAxios from "@/config/axios";
import { Colors } from "@/theme/Colors";
import { Box } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const GestionUsuarios = () => {
  const [usuarios, setUsuarios] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchUsuarios = async () => {
      ClientAxios.get("/usuarios") //Conecta a backend
        .then((response) => {
          const data = response.data;
          setUsuarios(data);
        });
    };

    fetchUsuarios();
  }, []);

  return (
    <Box bg={Colors.pageBgColor} minH="100vh" p={8} position="relative">
      <ListUsuarios items={usuarios} />
    </Box>
  );
};

export default GestionUsuarios;
