import { Button } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";

export const AccesoDenegado = () => {
  const navigate = useNavigate();

  const handleIrAlLogin = () => {
    navigate("/", {});
  };
  return (
    <div>
      AccesoDenegado
      <Button onClick={handleIrAlLogin}>Ir a login</Button>
    </div>
  );
};
