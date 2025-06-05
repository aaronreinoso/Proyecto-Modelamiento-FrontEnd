import FeatureCard from "@/components/ui/FeatureCard";
import { Button, Grid } from "@chakra-ui/react";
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
      <Grid templateColumns="repeat(auto-fit, minmax(280px, 1fr))" gap={6}>
        <Grid templateColumns="repeat(auto-fit, minmax(280px, 1fr))" gap={6}>
          <FeatureCard
            title="Gestión Clientes"
            color="pink.100"
            textColor="pink.700"
            route="/gestion-clientes"
          />
        </Grid>
      </Grid>
      <Button onClick={handleIrAlLogin}>Ir a login</Button>
    </div>
  );
};

export default DashboardCliente;
