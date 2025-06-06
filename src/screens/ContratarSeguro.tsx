import {
  Box,
  Button,
  Flex,
  Heading,
  Input,
  Text,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import ClientAxios from "@/config/axios";

interface TipoSeguro {
  id: string;
  nombreTipoSeguro: string;
}

interface Cobertura {
  id: string;
  nombreCobertura: string;
}

interface Beneficio {
  id: string;
  nombreBeneficio: string;
}

interface Seguro {
  id: string;
  nombre: string;
  tipoPago: string;
  valoraPagar: number;
  tipoSeguro: TipoSeguro;
  coberturas: Cobertura[];
  beneficios: Beneficio[];
}

const ContratarSeguro = () => {
  const location = useLocation();
  const cliente = location.state?.cliente;

  const [seguros, setSeguros] = useState<Seguro[]>([]);
  const [seguroSeleccionado, setSeguroSeleccionado] = useState<Seguro | null>(null);
  const [beneficiarios, setBeneficiarios] = useState<string[]>([]);
  const [nuevoBeneficiario, setNuevoBeneficiario] = useState("");
  const [preexistencias, setPreexistencias] = useState<string[]>([]);
  const [nuevaPreexistencia, setNuevaPreexistencia] = useState("");

  useEffect(() => {
    console.log("Cliente recibido:", cliente); // 👈 Esto
    const fetchSeguros = async () => {
      try {
        const { data } = await ClientAxios.get("/seguros");
        setSeguros(data);
      } catch (err) {
        console.error("Error al cargar seguros:", err);
      }
    };
    fetchSeguros();
  }, []);

  const handleAgregarBeneficiario = () => {
    const nombre = nuevoBeneficiario.trim();
    if (nombre && !beneficiarios.includes(nombre)) {
      setBeneficiarios([...beneficiarios, nombre]);
      setNuevoBeneficiario("");
    }
  };

  const handleAgregarPreexistencia = () => {
    const valor = nuevaPreexistencia.trim();
    if (valor && !preexistencias.includes(valor)) {
      setPreexistencias([...preexistencias, valor]);
      setNuevaPreexistencia("");
    }
  };

  const handleEnviar = async () => {
    if (!seguroSeleccionado || beneficiarios.length === 0 || preexistencias.length === 0) {
      alert("Por favor selecciona un seguro, agrega beneficiarios y preexistencias médicas.");
      return;
    }

      // Validaciones más estrictas y seguras
  if (!cliente) {
    console.error('ERROR: cliente es null/undefined');
    alert("Error: No se encontró información del cliente.");
    return;
  }
  
  if (!cliente.id) {
    console.error('ERROR: cliente.id es null/undefined');
    console.error('cliente object:', cliente);
    alert("Error: El cliente no tiene un ID válido.");
    return;
  }

   if (!seguroSeleccionado.id) {
    console.error('ERROR: seguroSeleccionado.id es null/undefined');
    console.error('seguroSeleccionado object:', seguroSeleccionado);
    alert("Error: El seguro seleccionado no tiene un ID válido.");
    return;
  }

    // Preparar los datos según lo que espera el backend
    const formData = {
     idCliente: cliente?.id,
    idSeguro: seguroSeleccionado.id,
    beneficiarios: Array.isArray(beneficiarios) ? beneficiarios : [],
    preexistenciaMedica: Array.isArray(preexistencias) ? preexistencias : [],
    };
    // const formData = new FormData();
    // formData.append("clienteId", cliente?.id || "");
    // formData.append("seguroId", seguroSeleccionado.id);
    // formData.append("beneficiarios", JSON.stringify(beneficiarios));
    // formData.append("preexistencias", JSON.stringify(preexistencias));

    try {
      const res = await ClientAxios.post("/clientes/contratarSeguro", formData, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        }
      });
      if (res.status === 200 || res.status === 201) {
        alert("¡Seguro contratado exitosamente!");
        setBeneficiarios([]);
        setPreexistencias([]);
        setSeguroSeleccionado(null);
      }
    } catch (err) {
      console.error("Error al enviar:", err);
      alert("Ocurrió un error al contratar el seguro.");
    }
  };

  return (
    <Box p={6} maxW="1200px" mx="auto" bg="white" borderRadius="lg">
      <Heading size="lg" mb={6} color="black">Gestionar Contratación Seguro</Heading>

      {/* Lista de seguros */}
      <Box mb={6} border="1px solid #fbb6ce" p={4} borderRadius="lg" bg="pink.100">
        <Heading size="md" mb={4} color="black">Lista de Seguros</Heading>
        {seguros.map((seguro) => (
          <Flex
            key={seguro.id}
            justify="space-between"
            align="center"
            bg={seguroSeleccionado?.id === seguro.id ? "pink.200" : "white"}
            border="1px solid #fbb6ce"
            borderRadius="md"
            p={3}
            mb={2}
          >
            <Box>
              <Text color="black"><strong>{seguro.nombre}</strong> - {seguro.tipoPago} - ${seguro.valoraPagar}</Text>
              <Text fontSize="sm" color="black">Tipo: {seguro.tipoSeguro.nombreTipoSeguro}</Text>
            </Box>
            <Button
              colorScheme="pink"
              variant={seguroSeleccionado?.id === seguro.id ? "solid" : "outline"}
              onClick={() => setSeguroSeleccionado(seguro)}
              color="black"
            >
              {seguroSeleccionado?.id === seguro.id ? "Seleccionado" : "Seleccionar"}
            </Button>
          </Flex>
        ))}
      </Box>

      <Flex gap={4} direction={{ base: "column", md: "row" }}>
        {/* Beneficiarios */}
        <Box flex={1} border="1px solid #fbb6ce" p={4} borderRadius="lg" bg="pink.100">
          <Heading size="md" mb={2} color="black">Beneficiarios</Heading>
          <Flex mb={2} gap={2}>
            <Input
              placeholder="Nombre del beneficiario"
              value={nuevoBeneficiario}
              onChange={(e) => setNuevoBeneficiario(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAgregarBeneficiario()}
              bg="white"
              color="black"
            />
            <Button
              onClick={handleAgregarBeneficiario}
              colorScheme="pink"
              px={4}
              color="black"
            >
              +
            </Button>
          </Flex>
          {beneficiarios.map((b, i) => (
            <Box key={i} bg="white" p={2} borderRadius="md" mt={i > 0 ? 2 : 0} color="black">
              {b}
            </Box>
          ))}
        </Box>

        {/* Preexistencias médicas */}
        <Box flex={1} border="1px solid #fbb6ce" p={4} borderRadius="lg" bg="pink.100">
          <Heading size="md" mb={2} color="black">Preexistencias Médicas</Heading>
          <Flex mb={2} gap={2}>
            <Input
              placeholder="Preexistencia médica"
              value={nuevaPreexistencia}
              onChange={(e) => setNuevaPreexistencia(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAgregarPreexistencia()}
              bg="white"
              color="black"
            />
            <Button
              onClick={handleAgregarPreexistencia}
              colorScheme="pink"
              px={4}
              color="black"
            >
              +
            </Button>
          </Flex>
          {preexistencias.map((p, i) => (
            <Box key={i} bg="white" p={2} borderRadius="md" mt={i > 0 ? 2 : 0} color="black">
              {p}
            </Box>
          ))}
        </Box>
      </Flex>

      <Box mt={6} textAlign="center">
        <Button colorScheme="pink" onClick={handleEnviar} color="black">
          Enviar
        </Button>
      </Box>
    </Box>
  );
};

export default ContratarSeguro;
