import ListUsuarios from "@/components/ui/Usuarios/listUsuarios";
import ClientAxios from "@/config/axios";
import { Colors } from "@/theme/Colors";
import { Button } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const GestionUsuarios = () => {
const [usuarios, setUsuarios] = useState([])

  const navigate = useNavigate(); // ← hook de navegación
  const navigateSeguros = () => {
    navigate("/gestion-seguros");
  };

  const navigateClientes = () => {
    navigate("/gestion-clientes");
  };

useEffect(() => {
  const fetchUsuarios = async () => {
    ClientAxios.get("/usuarios",{
      
    })//Conecta a backend
      .then((response) => {
        const data = response.data;
        console.log("🚀 ~ fetchUsuarios ~ data:", data);
        setUsuarios(data);
      });
  };

  fetchUsuarios();
}, []);

  return (
    <div>      
      <ListUsuarios items={usuarios} />
    </div>
  );
};

export default GestionUsuarios;
