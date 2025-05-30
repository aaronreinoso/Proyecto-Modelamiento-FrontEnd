import { Button } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";

const DashboardCliente = () => {
  const navigate = useNavigate();
  const handleIrAlLogin = () => {
    navigate("/", {});
  };
  return (
    <div
      style={{
        color: "black",
      }}
    >
      DashboardCliente
      <Button onClick={handleIrAlLogin}>Ir a login</Button>
    </div>
  );
};

export default DashboardCliente;
