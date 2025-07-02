import { Box, Button, Flex, Heading, Input, Text } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import ClientAxios from "@/config/axios";
import {
  AlertContent,
  AlertDescription,
  AlertIndicator,
  AlertRoot, // Use AlertRoot as the main wrapper
} from "@chakra-ui/react";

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
  const [seguroSeleccionado, setSeguroSeleccionado] = useState<Seguro | null>(
    null
  );

  const [beneficiarios, setBeneficiarios] = useState<
    { nombre: string; parentezco: string }[]
  >([]);
  const [nuevoBeneficiario, setNuevoBeneficiario] = useState("");
  const [nuevoParentezco, setNuevoParentezco] = useState("");

  const [preexistencias, setPreexistencias] = useState<string[]>([]);
  const [nuevaPreexistencia, setNuevaPreexistencia] = useState("");
  const [fechaInicio, setFechaInicio] = useState<string>("");
  const [fechaFin, setFechaFin] = useState<string>("");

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

  // Setea la fecha de inicio al cargar el componente (hoy)
  useEffect(() => {
    const hoy = new Date();
    const hoyStr = hoy.toISOString().slice(0, 10); // yyyy-mm-dd
    setFechaInicio(hoyStr);
  }, []);

  // Calcula la fecha de fin cuando cambia el seguro seleccionado o la fecha de inicio
  useEffect(() => {
    if (!seguroSeleccionado || !fechaInicio) {
      setFechaFin("");
      return;
    }
    let aniosASumar = 1;
    if (
      seguroSeleccionado.tipoSeguro.nombreTipoSeguro.toLowerCase() === "vida"
    ) {
      aniosASumar = 3;
    }
    if (
      seguroSeleccionado.tipoSeguro.nombreTipoSeguro.toLowerCase() === "salud"
    ) {
      aniosASumar = 1;
    }
    const fechaIni = new Date(fechaInicio);
    const fechaFinDate = new Date(fechaIni);
    fechaFinDate.setFullYear(fechaIni.getFullYear() + aniosASumar);
    // Si quieres que sea el mismo día, solo cambia el año
    setFechaFin(fechaFinDate.toISOString().slice(0, 10));
  }, [seguroSeleccionado, fechaInicio]);

  const handleAgregarBeneficiario = () => {
    const nombre = nuevoBeneficiario.trim();
    const parentezco = nuevoParentezco.trim();
    if (
      nombre &&
      parentezco &&
      !beneficiarios.some((b) => b.nombre === nombre)
    ) {
      setBeneficiarios([...beneficiarios, { nombre, parentezco }]);
      setNuevoBeneficiario("");
      setNuevoParentezco("");
    }
  };

  const handleAgregarPreexistencia = () => {
    const valor = nuevaPreexistencia.trim();
    if (valor && !preexistencias.includes(valor)) {
      setPreexistencias([...preexistencias, valor]);
      setNuevaPreexistencia("");
    }
  };

  const navigate = useNavigate();
  const [error, setError] = useState<string>("");
  const handleEnviar = async () => {
    if (!seguroSeleccionado || beneficiarios.length === 0) {
      alert("Por favor selecciona un seguro y al menos agrega beneficiarios.");
      return;
    }

    // Validaciones más estrictas y seguras
    if (!cliente) {
      console.error("ERROR: cliente es null/undefined");
      alert("Error: No se encontró información del cliente.");
      return;
    }

    if (!cliente.id) {
      console.error("ERROR: cliente.id es null/undefined");
      console.error("cliente object:", cliente);
      alert("Error: El cliente no tiene un ID válido.");
      return;
    }

    if (!seguroSeleccionado.id) {
      console.error("ERROR: seguroSeleccionado.id es null/undefined");
      console.error("seguroSeleccionado object:", seguroSeleccionado);
      alert("Error: El seguro seleccionado no tiene un ID válido.");
      return;
    }

    // Preparar los datos según lo que espera el backend
    const formData = {
      idCliente: cliente?.id,
      idSeguro: seguroSeleccionado.id,
      beneficiarios: beneficiarios.map((b) => b.nombre), // solo nombres
      preexistenciaMedica: Array.isArray(preexistencias) ? preexistencias : [],
    };
    // const formData = new FormData();
    // formData.append("clienteId", cliente?.id || "");
    // formData.append("seguroId", seguroSeleccionado.id);
    // formData.append("beneficiarios", JSON.stringify(beneficiarios));
    // formData.append("preexistencias", JSON.stringify(preexistencias));

    try {
      const res = await ClientAxios.post(
        "/clientes/contratarSeguro",
        formData,
        {
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
        }
      );
      if (res.status === 200 || res.status === 201) {
        alert("¡Seguro contratado exitosamente!");
        setBeneficiarios([]);
        setPreexistencias([]);
        setSeguroSeleccionado(null);
      }
      navigate("/gestion-clientes");
    } catch (err) {
      console.error("Error al enviar:", err);
      const mensaje = error || "ya tiene  el seguro contratado";
      setError(mensaje);
    }
  };

  return (
    <Box p={6} maxW="1200px" mx="auto" bg="white" borderRadius="lg">
      <Heading size="lg" mb={6} color="black">
        Gestionar Contratación Seguro
      </Heading>

      {/* Lista de seguros */}
      <Box
        mb={6}
        border="1px solid #fbb6ce"
        p={4}
        borderRadius="lg"
        bg="pink.100"
      >
        <Heading size="md" mb={4} color="black">
          Lista de Seguros
        </Heading>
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
              <Text color="black">
                <strong>{seguro.nombre}</strong> - {seguro.tipoPago} - $
                {seguro.valoraPagar}
              </Text>
              <Text fontSize="sm" color="black">
                Tipo: {seguro.tipoSeguro.nombreTipoSeguro}
              </Text>
            </Box>
            <Button
              bg={seguroSeleccionado?.id === seguro.id ? "#fbb6ce" : "white"}
              color={seguroSeleccionado?.id === seguro.id ? "white" : "black"}
              border="1px solid #f687b3"
              _hover={{
                bg: "#fbb6ce",
                color: "white",
              }}
              onClick={() => setSeguroSeleccionado(seguro)}
            >
              {seguroSeleccionado?.id === seguro.id
                ? "Seleccionado"
                : "Seleccionar"}
            </Button>
          </Flex>
        ))}
      </Box>

      <Flex gap={4} direction={{ base: "column", md: "row" }}>
        {/* Columna 1: Fechas */}
        <Box
          flex={1}
          border="1px solid #fbb6ce"
          p={4}
          borderRadius="lg"
          bg="pink.100"
          mb={6}
        >
          <Heading size="md" mb={4} color="black">
            Fechas del Contrato
          </Heading>
          <Box mb={4}>
            <Text fontWeight="bold" color="black">
              Fecha de Inicio:
            </Text>
            <Input
              value={fechaInicio}
              bg="white"
              color="black"
              readOnly
              cursor={"not-allowed"}
            />
          </Box>
          <Box>
            <Text fontWeight="bold" color="black">
              Fecha Fin Contrato:
            </Text>
            <Input
              value={fechaFin}
              bg="white"
              color="black"
              readOnly
              cursor={"not-allowed"}
            />
          </Box>
        </Box>
      </Flex>

      <Flex gap={4} direction={{ base: "column", md: "row" }}>
        {/* Beneficiarios */}
        <Box
          flex={1}
          border="1px solid #fbb6ce"
          p={4}
          borderRadius="lg"
          bg="pink.100"
        >
          <Heading size="md" mb={2} color="black">
            Beneficiarios
          </Heading>
          <Flex mb={2} gap={2}>
            <Input
              placeholder="Nombre del beneficiario"
              value={nuevoBeneficiario}
              onChange={(e) => setNuevoBeneficiario(e.target.value)}
              bg="white"
              color="black"
            />
            <Input
              placeholder="Parentezco"
              value={nuevoParentezco}
              onChange={(e) => setNuevoParentezco(e.target.value)}
              bg="white"
              color="black"
              width="160px"
            />
            <Button
              onClick={handleAgregarBeneficiario}
              px={4}
              bg="#fbb6ce"
              color="black"
              border="1px solid #fbb6ce"
              _hover={{ bg: "#f687b3" }}
            >
              +
            </Button>
          </Flex>
          {beneficiarios.map((b, i) => (
            <Box
              key={i}
              bg="white"
              p={2}
              borderRadius="md"
              mt={i > 0 ? 2 : 0}
              color="black"
            >
              {b.nombre}{" "}
              <span style={{ color: "#888", fontSize: "0.9em" }}>
                ({b.parentezco})
              </span>
            </Box>
          ))}
        </Box>

        {/* Preexistencias médicas */}
        <Box
          flex={1}
          border="1px solid #fbb6ce"
          p={4}
          borderRadius="lg"
          bg="pink.100"
        >
          <Heading size="md" mb={2} color="black">
            Preexistencias Médicas
          </Heading>
          <Flex mb={2} gap={2}>
            <Input
              placeholder="Preexistencia médica"
              value={nuevaPreexistencia}
              onChange={(e) => setNuevaPreexistencia(e.target.value)}
              onKeyDown={(e) =>
                e.key === "Enter" && handleAgregarPreexistencia()
              }
              bg="white"
              color="black"
            />
            <Button
              onClick={handleAgregarPreexistencia}
              px={4}
              bg="#fbb6ce"
              color="black"
              border="1px solid #fbb6ce"
              _hover={{ bg: "#f687b3" }}
            >
              +
            </Button>
          </Flex>
          {preexistencias.map((p, i) => (
            <Box
              key={i}
              bg="white"
              p={2}
              borderRadius="md"
              mt={i > 0 ? 2 : 0}
              color="black"
            >
              {p}
            </Box>
          ))}
        </Box>
      </Flex>

      <Flex mt={8} justify="center" gap={4}>
        {error && (
          // Use AlertRoot as the main Alert component
          <AlertRoot status="error" mb={4}>
            <AlertIndicator /> {/* This replaces the old AlertIcon */}
            <AlertContent>
              {/* Optional: Add a title for the alert */}
              {/* <AlertTitle>Error de envío</AlertTitle> */}
              <AlertDescription>{error}</AlertDescription>
            </AlertContent>
          </AlertRoot>
        )}
        <Button
          bg="#f687b3" // rosado pastel
          color="white" // texto blanco
          _hover={{ bg: "#fbb6ce" }} // rosado más fuerte al pasar el mouse
          size="lg"
          width="200px"
          onClick={handleEnviar}
        >
          Enviar
        </Button>

        <Button
          type="button"
          bg="gray.400"
          color="white"
          _hover={{ bg: "gray.500" }}
          size="lg"
          width="200px"
          onClick={() => navigate("/gestion-clientes")}
        >
          Cancelar
        </Button>
      </Flex>
    </Box>
  );
};

export default ContratarSeguro;
