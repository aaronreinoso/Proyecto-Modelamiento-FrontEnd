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

// Tipos reutilizados de tu lista original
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
  const { state } = useLocation();
  const cliente = state?.cliente;

  const [seguros, setSeguros] = useState<Seguro[]>([]);
  const [seguroSeleccionado, setSeguroSeleccionado] = useState<Seguro | null>(null);
  const [beneficiarios, setBeneficiarios] = useState<string[]>([]);
  const [nuevoBeneficiario, setNuevoBeneficiario] = useState("");
  const [archivo, setArchivo] = useState<File | null>(null);

  useEffect(() => {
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

  const handleEnviar = async () => {
    if (!seguroSeleccionado || !archivo || beneficiarios.length === 0) {
      alert("Por favor selecciona un seguro, agrega beneficiarios y carga el contrato.");
      return;
    }

    const formData = new FormData();
    formData.append("clienteId", cliente?.id || "");
    formData.append("seguroId", seguroSeleccionado.id);
    formData.append("archivo", archivo);
    formData.append("beneficiarios", JSON.stringify(beneficiarios));

    try {
      const res = await ClientAxios.post("/contratar", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (res.status === 200 || res.status === 201) {
        alert("¡Seguro contratado exitosamente!");
        setArchivo(null);
        setBeneficiarios([]);
        setSeguroSeleccionado(null);
      }
    } catch (err) {
      console.error("Error al enviar:", err);
      alert("Ocurrió un error al contratar el seguro.");
    }
  };

  return (
    <Box p={6} maxW="1200px" mx="auto" bg="white" borderRadius="lg">
      <Heading size="lg" mb={6}>Gestionar Contratación Seguro</Heading>

      {/* Lista de seguros */}
      <Box mb={6} border="1px solid #fbb6ce" p={4} borderRadius="lg" bg="pink.100">
        <Heading size="md" mb={4}>Lista de Seguros</Heading>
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
              <Text><strong>{seguro.nombre}</strong> - {seguro.tipoPago} - ${seguro.valoraPagar}</Text>
              <Text fontSize="sm">Tipo: {seguro.tipoSeguro.nombreTipoSeguro}</Text>
            </Box>
            <Button
              colorScheme="pink"
              variant={seguroSeleccionado?.id === seguro.id ? "solid" : "outline"}
              onClick={() => setSeguroSeleccionado(seguro)}
            >
              {seguroSeleccionado?.id === seguro.id ? "Seleccionado" : "Seleccionar"}
            </Button>
          </Flex>
        ))}
      </Box>

      <Flex gap={4} direction={{ base: "column", md: "row" }}>
        {/* Beneficiarios */}
        <Box flex={1} border="1px solid #fbb6ce" p={4} borderRadius="lg" bg="pink.100">
          <Heading size="md" mb={2}>Beneficiarios</Heading>
          <Box>
            {beneficiarios.map((b, i) => (
              <Box key={i} bg="white" p={2} borderRadius="md" mt={i > 0 ? 2 : 0}>{b}</Box>
            ))}
          </Box>
          <Box mt={4}>
            <Input
              placeholder="Nombre del beneficiario"
              value={nuevoBeneficiario}
              onChange={(e) => setNuevoBeneficiario(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAgregarBeneficiario()}
              bg="white"
              mb={2}
            />
            <Button onClick={handleAgregarBeneficiario} colorScheme="pink">
              Agregar
            </Button>
          </Box>
        </Box>

        {/* Carga contrato */}
        <Box flex={1} border="1px solid #fbb6ce" p={4} borderRadius="lg" bg="pink.100">
          <Heading size="md" mb={2}>Carga de Archivos (CONTRATO)</Heading>
          <Input
            type="file"
            accept=".pdf"
            bg="white"
            onChange={(e) => e.target.files?.[0] && setArchivo(e.target.files[0])}
          />
          {archivo && (
            <Text mt={2} fontSize="sm" color="gray.600">
              Archivo seleccionado: {archivo.name}
            </Text>
          )}
        </Box>
      </Flex>

      <Box mt={6} textAlign="center">
        <Button colorScheme="pink" onClick={handleEnviar}>
          Enviar
        </Button>
      </Box>
    </Box>
  );
};

export default ContratarSeguro;
