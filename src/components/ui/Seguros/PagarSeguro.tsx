import {
  Box,
  Button,
  Flex,
  Heading,
  Input,
  Text,
} from "@chakra-ui/react";
import { Colors } from "@/theme/Colors";
import GenericSelect from "@/components/ui/select"; // Asegúrate de que la ruta sea correcta
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const PagarSeguro = () => {
 const navigate = useNavigate();

  const [seguroSeleccionado, setSeguroSeleccionado] = useState("");
  const [numeroTarjeta, setNumeroTarjeta] = useState("");

  const seguros = [
    { label: "Seguro Vida", value: "vida" },
    { label: "Seguro Médico", value: "medico" },
    { label: "Seguro Vehículo", value: "vehiculo" },
  ];

  
  const handleCancelar = () => {
    navigate(-1);
  };


  const handlePago = () => {
    console.log("Pagando seguro:", seguroSeleccionado, numeroTarjeta);
    // Aquí va la lógica para enviar los datos
  };

  return (
    <Box bg="#ffe6ee" minH="100vh" p={8} display="flex" justifyContent="center">
      <Box bg="white" borderRadius="xl" p={8} w="100%" maxW="700px" boxShadow="lg">
        {/* Título */}
        <Heading size="lg" color={Colors.primaryColor} mb={6}>
          Pagar Seguro
        </Heading>

        {/* Select de seguros */}
        <Box mb={6}>
          <Text fontWeight="semibold" mb={2} color="black">
            Seleccione el Seguro para realizar el pago
          </Text>
          <Box
            border="1px solid"
            borderColor={Colors.primaryColor}
            borderRadius="md"
            p={2}
            bg="#ffe0ec"
          >
            <GenericSelect
              items={seguros}
              placeholder="Seleccionar"
              value={seguroSeleccionado}
              onChange={(value) => setSeguroSeleccionado(value)}
              width="100%"
              size="md"
            />
          </Box>
        </Box>

        {/* Número de tarjeta */}
        <Box
          bg="#ffe0ec"
          borderRadius="2xl"
          p={6}
          mb={6}
          boxShadow="sm"
        >
          <Text fontWeight="semibold" mb={2} color="black">
            Número de tarjeta
          </Text>
          <Input
            placeholder="1234 5678 9012 3456"
            borderColor={Colors.primaryColor}
            value={numeroTarjeta}
            onChange={(e) => setNumeroTarjeta(e.target.value)}
            bg="white"
          />
        </Box>

        {/* Botón pagar */}
        <Flex justifyContent="flex-end" gap={4}>
         <Button
            bg="black"
            color="white"
            _hover={{ bg: "gray.500" }}
            onClick={handleCancelar}
          >
            Cancelar
          </Button>
        
          <Button
            onClick={handlePago}
            bg={Colors.primaryColor}
            color="white"
            _hover={{ bg: Colors.hoverColor }}
          >
            Pagar
          </Button>
        </Flex>
      </Box>
    </Box>
  );
};

export default PagarSeguro;
