import GenericDialog from "@/components/ui/dialog";
import GenericSelect from "@/components/ui/select";
import ClientAxios from "@/config/axios";
import { Colors } from "@/theme/Colors";
import {
  Box,
  Button,
  Flex,
  Heading,
  Input,
  Stack,
  Table,
  Text,
  Textarea,
} from "@chakra-ui/react";
import { BlobProvider } from "@react-pdf/renderer";
import { useEffect, useState } from "react";
import Uploader from "../Uploader";
import ContratoPDF from "@/screens/ContratoPDF";
import SignaturePad from "@/components/SignaturePad";

interface SeguroCliente {
  id: string;
  nombre: string;
  tipo: string;
  pago: boolean | string;
  duracion: string;
  primerPago: string;
  fechaProximoPago: string;
  fechaInicioContrato: string;
  fechaFinContrato: string;
  archivosAprobados?: boolean; // Nueva propiedad opcional
  seguro: {
    id: string;
    nombre: string;
    tipoPago: string;
    valoraPagar: number;
    duracion: string;
  };
  firma: boolean | string | null; // Puede ser boolean, string (base64), o null
}

interface Cliente {
  nombreCompleto: string;
  usuario: { correo: string };
  celular: string;
  cedula: string;
}

const ClienteSeguros = () => {
  const idCliente = localStorage.getItem("idCliente");
  const [cliente, setCliente] = useState<Cliente | null>(null); // <--- NUEVO
  const [clienteSeguro, setSeguros] = useState<SeguroCliente[]>([]);
  const [seguroAfirmar, setSeguroAfirmar] = useState<SeguroCliente | null>(
    null
  );
  const [isSendingReembolso, setIsSendingReembolso] = useState(false); // Nuevo estado
  const [firmaDataUrl] = useState<string | null>(null);
  const [clienteSeguroIdSeleccionado, setClienteSeguroIdSeleccionado] =
    useState<any>(null);
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);
  const [isContratoDialogOpen, setIsContratoDialogOpen] = useState(false);
  const [isPagoDialogOpen, setIsPagoDialogOpen] = useState(false);
  const [seguroSeleccionado, setSeguroSeleccionado] = useState("");
  const [numeroTarjeta, setNumeroTarjeta] = useState("");
  const [isReembolsoDialogOpen, setIsReembolsoDialogOpen] = useState(false);
  const [motivo, setMotivo] = useState("");
  const [monto, setMonto] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [seguroReembolso, setSeguroReembolso] = useState("");
  const [facturas, setFacturas] = useState<File[]>([]); // Archivos seleccionados

  const [isHistorialPagoDialogOpen, setIsHistorialPagoDialogOpen] = useState(false);
  const [historialPagos, setHistorialPagos] = useState<any[]>([]);
  const [historialPagoSeguroNombre, setHistorialPagoSeguroNombre] = useState<string>("");
  const [historialPagoValor, setHistorialPagoValor] = useState<number>(0);

  // Función para determinar el estado de los botones
  const getButtonStates = (item: SeguroCliente) => {
    // Si archivosAprobados no viene del backend, asumimos false para todos
    const archivosAprobados = item.archivosAprobados === true;

    // Verificar si está firmado - cualquier valor que no sea null, undefined, false, o "null" (string)
    const estaFirmado =
      item.firma &&
      item.firma !== null &&
      item.firma !== undefined &&
      item.firma !== "null" &&
      item.firma !== "";

    console.log(`Seguro ${item.id}:`, {
      archivosAprobados,
      estaFirmado,
      valorFirma: item.firma,
      tipoFirma: typeof item.firma,
    }); // Para debug

    // Si no hay archivosAprobados en la respuesta, habilitamos "Cargar Archivos"
    if (item.archivosAprobados === undefined) {
      return {
        cargarArchivos: !estaFirmado, // Habilitado si no está firmado
        firmarContrato: false, // Deshabilitado hasta que se aprueben archivos
      };
    }

    return {
      cargarArchivos: !archivosAprobados && !estaFirmado,
      firmarContrato: archivosAprobados && !estaFirmado,
    };
  };

  // Función para obtener seguros (reutilizable)
  const fetchSeguros = async () => {
    try {
      const response = await ClientAxios.get(`/cliente-seguros/${idCliente}`);
      console.log("Respuesta completa del backend:", response.data);
      // Convertir pago a string para asegurar compatibilidad de tipos
      setSeguros(
        response.data.map((item: any) => ({
          ...item,
          pago: String(item.pago),
        }))
      );
    } catch (error) {
      console.error("Error al cargar seguros", error);
    }
  };

  const fetchHistorialPagos = async (idClienteSeguro: string, seguroNombre: string, valor: number) => {
    try {
      const response = await ClientAxios.get(`/pago/${idClienteSeguro}`);
      setHistorialPagos(response.data?.pagos || []);
      setHistorialPagoSeguroNombre(seguroNombre);
      setHistorialPagoValor(valor);
      setIsHistorialPagoDialogOpen(true);
    } catch (error) {
      setHistorialPagos([]);
      setHistorialPagoSeguroNombre(seguroNombre);
      setHistorialPagoValor(valor);
      setIsHistorialPagoDialogOpen(true);
      alert("Error al obtener el historial de pagos");
    }
  };

  // Obtener datos del cliente
  useEffect(() => {
    if (idCliente) {
      ClientAxios.get(`/clientes/${idCliente}`).then((res) => {
        setCliente(res.data);
      });
    }
  }, [idCliente]);

  // Efecto para cargar seguros inicialmente
  useEffect(() => {
    if (idCliente) {
      fetchSeguros();
    }
  }, [idCliente]);

  // Efecto para polling automático (actualización cada 10 segundos)
  useEffect(() => {
    if (!idCliente) return;

    const interval = setInterval(() => {
      fetchSeguros();
      console.log("🔄 Actualizando seguros automáticamente...");
    }, 10000); // 10 segundos

    return () => clearInterval(interval);
  }, [idCliente]);

  const handleUploadFiles = (clienteSeguroId: string) => {
    console.log("Cargando archivos para el seguro:", clienteSeguroId);
    setIsUploadDialogOpen(true);
    setClienteSeguroIdSeleccionado(clienteSeguroId);
  };

  const handlePago = async () => {
    const numero = numeroTarjeta.replace(/\s+/g, "");
    if (!numero) {
      alert("El número de tarjeta es obligatorio.");
      return;
    }
    if (numero.length < 15 || numero.length > 16) {
      alert("El número de tarjeta debe tener entre 15 y 16 dígitos.");
      return;
    }
    if (!seguroSeleccionado) {
      alert("Seleccione un seguro para pagar.");
      return;
    }

    try {
      await ClientAxios.post("/pago", {
        idCliente: idCliente, // <-- Agrega este campo
        idClienteSeguro: seguroSeleccionado,
        fecha: new Date().toISOString(), // <-- Agrega este campo
        // numeroTarjeta: numero, // Puedes enviarlo si lo necesitas para validación, pero tu backend no lo usa
      });
      alert("Pago realizado correctamente.");
      setIsPagoDialogOpen(false);
      setNumeroTarjeta("");
      setSeguroSeleccionado("");
      fetchSeguros();
    } catch (error: any) {
      // Muestra el error real del backend si existe
      if (
        error.response &&
        error.response.data &&
        error.response.data.message
      ) {
        alert("Error al realizar el pago: " + error.response.data.message);
      } else {
        alert("Error al realizar el pago.");
      }
      console.error(error);
    }
  };

  const handleFirmarContrato = async (dataUrl: string) => {
    if (!dataUrl) {
      console.error("No se ha guardado la firma.");
      return;
    }
    console.log("Firma guardada:", dataUrl);
    console.log("Contrato firmado y enviado.");
    try {
      const response = await ClientAxios.patch(
        `/cliente-seguros/firmar/${seguroAfirmar?.id}`,
        {
          imagenFirma: dataUrl,
        }
      );
      console.log("🚀 ~ handleFirmarContrato ~ response:", response);

      // Actualizar el estado local para reflejar que está firmado
      setSeguros((prev) =>
        prev.map((item) =>
          item.id === seguroAfirmar?.id
            ? { ...item, firma: dataUrl } // Guardar el dataUrl en lugar de true
            : item
        )
      );
    } catch (error) {
      console.error("Error al firmar el contrato:", error);
    }
    setIsContratoDialogOpen(false);
  };

  const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB

  const handleReembolsoSubmit = async () => {
    if (isSendingReembolso) return; // Evita doble envío
    setIsSendingReembolso(true);
    if (!seguroReembolso || !motivo || !monto) {
      alert("Completa todos los campos obligatorios.");
      setIsSendingReembolso(false);
      return;
    }

    // Validación de archivos (solo PDFs y <= 10MB)
    for (const file of facturas) {
      if (file.type !== "application/pdf") {
        alert(`El archivo "${file.name}" no es un PDF.`);
        setIsSendingReembolso(false);
        return;
      }
      if (file.size > MAX_FILE_SIZE) {
        alert(
          `El archivo "${file.name}" excede el tamaño máximo permitido de 10 MB.`
        );
        setIsSendingReembolso(false);
        return;
      }
    }

    const seguroSeleccionadoObj = clienteSeguro.find(
      (s) => s.id === seguroReembolso
    );

    const formData = new FormData();
    formData.append("idClienteSeguro", seguroReembolso);
    formData.append("idSeguro", seguroSeleccionadoObj?.seguro.id ?? "");
    formData.append("motivo", motivo);
    formData.append("monto", monto);
    formData.append("descripcion", descripcion);

    facturas.forEach((file) => {
      formData.append("archivos", file);
    });

    try {
      await ClientAxios.post("/reembolzos", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("Reembolso solicitado correctamente");
      setIsReembolsoDialogOpen(false);
      setFacturas([]);
      setMotivo("");
      setMonto("");
      setDescripcion("");
      setSeguroReembolso("");
    } catch (error) {
      alert("Error al solicitar reembolso");
      console.error(error);
    } finally {
      setIsSendingReembolso(false);
    }
  };

  const handleCloseReembolsoDialog = () => {
    setIsReembolsoDialogOpen(false);
    setFacturas([]);
    setMotivo("");
    setMonto("");
    setDescripcion("");
    setSeguroReembolso("");
  };

  return (
    <Box bg="#ffe6ee" minH="100vh" p={4}>
      <Flex justifyContent="space-between" alignItems="center" mb={4}>
        <Heading color={Colors.primaryColor}>Lista de Seguros Activos</Heading>
        <Flex gap={4}>
          <Button
            bg="#87CEFA"
            color="white"
            _hover={{ bg: "#76bfe9" }}
            onClick={() => setIsPagoDialogOpen(true)}
            disabled={
              clienteSeguro.filter(
                (seguro) =>
                  seguro.firma &&
                  seguro.firma !== null &&
                  seguro.firma !== undefined &&
                  seguro.firma !== "null" &&
                  seguro.firma !== "" &&
                  (seguro.pago === false || seguro.pago === "false")
              ).length === 0
            }
          >
            Pagar Seguro
          </Button>
          <Button
            bg={Colors.primaryColor}
            color="white"
            _hover={{ bg: Colors.hoverColor }}
            onClick={() => setIsReembolsoDialogOpen(true)}
          >
            Solicitar Reembolso
          </Button>
        </Flex>
      </Flex>

      <Box
        borderRadius="xl"
        border="1px solid #fbb6ce"
        overflowX="auto"
        bg="white"
      >
        <Table.Root width="100%">
          <Table.ColumnGroup>
            {[
              "Nombre",
              "Tipo",
              "Estado",
              "Duración (meses)",
              "Siguiente Pago",
              "Acciones",
            ].map((col) => (
              <Table.Column key={col} textAlign="center" />
            ))}
          </Table.ColumnGroup>
          <Table.Header>
            <Table.Row>
              {[
                "Nombre",
                "Tipo de Pago",
                "Estado",
                "Duración (meses)",
                "Siguiente Pago",
                "Acciones",
              ].map((header) => (
                <Table.ColumnHeader
                  key={header}
                  textAlign="center"
                  border="1px solid #fbb6ce"
                  bg="#ffe0ec"
                  color="black"
                >
                  {header}
                </Table.ColumnHeader>
              ))}
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {clienteSeguro.map((item) => {
              const buttonStates = getButtonStates(item);

              return (
                <Table.Row key={item.id} bg="white" _hover={{ bg: "pink.50" }}>
                  <Table.Cell
                    textAlign="center"
                    border="1px solid #fbb6ce"
                    color="black"
                  >
                    {item.seguro.nombre}
                  </Table.Cell>
                  <Table.Cell
                    textAlign="center"
                    border="1px solid #fbb6ce"
                    color="black"
                  >
                    {item.seguro.tipoPago}
                  </Table.Cell>
                  <Table.Cell
                    textAlign="center"
                    border="1px solid #fbb6ce"
                    color="black"
                  >
                    {(() => {
                      const estaFirmado =
                        item.firma &&
                        item.firma !== null &&
                        item.firma !== undefined &&
                        item.firma !== "null" &&
                        item.firma !== "";
                      if (!estaFirmado) return "Por Firmar";
                      if (estaFirmado && (item.pago === true || item.pago === "true")) return "Pagado";
                      if (estaFirmado && (item.pago === false || item.pago === "false")) return "Por Pagar";
                      return "Por Firmar";
                    })()}
                  </Table.Cell>
                  <Table.Cell
                    textAlign="center"
                    border="1px solid #fbb6ce"
                    color="black"
                  >
                    {item.fechaFinContrato && item.fechaInicioContrato
                      ? (new Date(item.fechaFinContrato).getFullYear() -
                        new Date(item.fechaInicioContrato).getFullYear()) *
                      12 +
                      (new Date(item.fechaFinContrato).getMonth() -
                        new Date(item.fechaInicioContrato).getMonth())
                      : "N/A"}
                  </Table.Cell>
                  <Table.Cell
                    textAlign="center"
                    border="1px solid #fbb6ce"
                    color="black"
                  >
                    {(() => {
                      // Si no hay fecha o la fecha de inicio y fin son iguales, o si ya está pagado y no hay fecha próxima, mostrar mensaje
                      if (
                        !item.fechaProximoPago ||
                        item.fechaProximoPago === "" ||
                        (item.pago === true || item.pago === "true") && (
                          !item.fechaProximoPago ||
                          item.fechaProximoPago === item.fechaFinContrato
                        )
                      ) {
                        return "Pagado todo el contrado";
                      }
                      return item.fechaProximoPago;
                    })()}
                  </Table.Cell>
                  <Table.Cell
                    textAlign="center"
                    border="1px solid #fbb6ce"
                    color="black"
                  >
                    <Flex justifyContent="center" gap={2}>
                      <Button
                        bg={
                          buttonStates.firmarContrato
                            ? Colors.primaryColor
                            : "gray.300"
                        }
                        color="white"
                        _hover={{
                          bg: buttonStates.firmarContrato
                            ? Colors.hoverColor
                            : "gray.300",
                        }}
                        onClick={() => {
                          setSeguroAfirmar(item);
                          setIsContratoDialogOpen(true);
                        }}
                        disabled={!buttonStates.firmarContrato}
                        cursor={
                          buttonStates.firmarContrato
                            ? "pointer"
                            : "not-allowed"
                        }
                      >
                        Firmar Contrato
                      </Button>
                      <Button
                        bg={
                          buttonStates.cargarArchivos
                            ? Colors.primaryColor
                            : "gray.300"
                        }
                        color="white"
                        _hover={{
                          bg: buttonStates.cargarArchivos
                            ? Colors.hoverColor
                            : "gray.300",
                        }}
                        onClick={() => handleUploadFiles(item.id)}
                        disabled={!buttonStates.cargarArchivos}
                        cursor={
                          buttonStates.cargarArchivos
                            ? "pointer"
                            : "not-allowed"
                        }
                      >
                        Cargar Archivos
                      </Button>
                      <Button
                        bg="purple.400"
                        color="white"
                        _hover={{ bg: "purple.600" }}
                        onClick={async () => {
                          await fetchHistorialPagos(item.id, item.seguro.nombre, item.seguro.valoraPagar);
                        }}
                      >
                        Historial Pagos
                      </Button>
                    </Flex>
                  </Table.Cell>
                </Table.Row>
              );
            })}
          </Table.Body>
        </Table.Root>
        <GenericDialog
          isOpen={isHistorialPagoDialogOpen}
          onClose={() => setIsHistorialPagoDialogOpen(false)}
          title={`Historial de Pagos - ${historialPagoSeguroNombre}`}
          size="lg"
        >
          <Box borderRadius="xl" overflow="hidden" border="1px solid #fbb6ce">
            {historialPagos.length === 0 ? (
              <Text color="gray.500">No hay historial de pagos para este seguro.</Text>
            ) : (
              <Table.Root width="100%">
                <Table.Header>
                  <Table.Row>
                    <Table.ColumnHeader
                      textAlign="center"
                      border="1px solid #fbb6ce"
                      bg="#ffe0ec"
                      color="black"
                    >
                      Fecha de Pago
                    </Table.ColumnHeader>
                    <Table.ColumnHeader
                      textAlign="center"
                      border="1px solid #fbb6ce"
                      bg="#ffe0ec"
                      color="black"
                    >
                      Seguro
                    </Table.ColumnHeader>
                    <Table.ColumnHeader
                      textAlign="center"
                      border="1px solid #fbb6ce"
                      bg="#ffe0ec"
                      color="black"
                    >
                      Valor
                    </Table.ColumnHeader>
                  </Table.Row>
                </Table.Header>
                <Table.Body>
                  {historialPagos.map((pago, idx) => (
                    <Table.Row key={pago.id || idx}>
                      <Table.Cell
                        textAlign="center"
                        border="1px solid #fbb6ce"
                        color="black"
                      >
                        {pago.fecha
                          ? new Date(pago.fecha).toLocaleDateString()
                          : "N/A"}
                      </Table.Cell>
                      <Table.Cell
                        textAlign="center"
                        border="1px solid #fbb6ce"
                        color="black"
                      >
                        {historialPagoSeguroNombre}
                      </Table.Cell>
                      <Table.Cell
                        textAlign="center"
                        border="1px solid #fbb6ce"
                        color="black"
                      >
                        ${historialPagoValor}
                      </Table.Cell>
                    </Table.Row>
                  ))}
                </Table.Body>
              </Table.Root>
            )}
          </Box>
        </GenericDialog>
      </Box>
      <GenericDialog
        isOpen={isReembolsoDialogOpen}
        onClose={() => handleCloseReembolsoDialog()}
        title="Solicitud de Reembolso"
        footer={
          <Flex justifyContent="flex-end" gap={3}>
            <Button
              bg="black"
              color="white"
              _hover={{ bg: "gray.700" }}
              onClick={() => handleCloseReembolsoDialog()}
              disabled={isSendingReembolso}
            >
              Cancelar
            </Button>
            <Button
              color="white"
              _hover={{ bg: Colors.hoverColor }}
              onClick={handleReembolsoSubmit}
              loading={isSendingReembolso}
              disabled={isSendingReembolso}
            >
              Enviar
            </Button>
          </Flex>
        }
      >
        <Box bg="white" p={6} borderRadius="xl">
          <Box mb={4}>
            <Text fontWeight="semibold" mb={2}>
              Seguro
            </Text>
            <GenericSelect
              placeholder="Seleccionar"
              value={seguroReembolso}
              onChange={(value) => setSeguroReembolso(value)}
              items={clienteSeguro
                .filter(
                  (seguro) => seguro.pago === true || seguro.pago === "true"
                ) // Solo seguros pagados
                .map((seguro) => ({
                  label: seguro.seguro.nombre,
                  value: seguro.id,
                }))}
            />
          </Box>

          <Box mb={4}>
            <Text fontWeight="semibold" mb={2}>
              Motivo
            </Text>
            <Input
              placeholder="Ingrese el motivo"
              value={motivo}
              onChange={(e) => setMotivo(e.target.value)}
            />
          </Box>

          <Box mb={4}>
            <Text fontWeight="semibold" mb={2}>
              Monto
            </Text>
            <Input
              placeholder="$0.00"
              type="number"
              value={monto}
              onChange={(e) => setMonto(e.target.value)}
            />
          </Box>

          <Box mb={4}>
            <Text fontWeight="semibold" mb={2}>
              Descripción
            </Text>
            <Textarea
              placeholder="Ingrese una descripción detallada"
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
            />
          </Box>

          <Box>
            <Text fontWeight="semibold" mb={2}>
              Adjuntar facturas (.pdf)
            </Text>
            <Input
              multiple
              type="file"
              accept="application/pdf"
              onChange={(e) => setFacturas(Array.from(e.target.files || []))}
            />
            {facturas.length > 0 && (
              <Text fontSize="sm" color="gray.600" mt={2}>
                Archivos seleccionados: {facturas.map((f) => f.name).join(", ")}
              </Text>
            )}
          </Box>
        </Box>
      </GenericDialog>
      <GenericDialog
        isOpen={isUploadDialogOpen}
        onClose={() => setIsUploadDialogOpen(false)}
        title="Cargar Archivo"
        footer={
          <Flex gap={3} justifyContent="flex-end">
            <Button
              onClick={() => setIsUploadDialogOpen(false)}
              bg="gray.600"
              color="white"
              _hover={{ bg: "gray.500" }}
            >
              Cancelar
            </Button>
            {/* <Button
              bg={Colors.primaryColor}
              color="white"
              _hover={{ bg: Colors.hoverColor }}
              loading={isUploading}
              loadingText="Enviando"
              
              onClick={async () => {
                setIsUploading(true);
                try {
                  // Aquí deberías esperar que Uploader suba los archivos,
                  // si tienes alguna función externa, la llamas aquí.
                  // Por ejemplo: await uploaderRef.current.upload();

                  // Espera unos segundos si no tienes feedback directo:
                  await new Promise((resolve) => setTimeout(resolve, 2000));

                  // Cierra modal si todo va bien
                  setIsUploadDialogOpen(false);
                } catch (error) {
                  console.error("Error al subir archivos:", error);
                } finally {
                  setIsUploading(false);
                }
              }}
              disabled={isUploading}
            >
              Enviar
            </Button> */}
          </Flex>
        }
      >
        <Box
          border="2px dashed #fbb6ce"
          borderRadius="md"
          p={6}
          textAlign="center"
        >
          <Uploader clienteSeguroId={clienteSeguroIdSeleccionado} />
        </Box>
      </GenericDialog>

      <GenericDialog
        isOpen={isPagoDialogOpen}
        onClose={() => setIsPagoDialogOpen(false)}
        title="Pagar Seguro"
        footer={
          <Flex justifyContent="flex-end" gap={4}>
            <Button
              bg="black"
              color="white"
              _hover={{ bg: "gray.500" }}
              onClick={() => setIsPagoDialogOpen(false)}
            >
              Cancelar
            </Button>
            <Button
              bg={Colors.primaryColor}
              color="white"
              _hover={{ bg: Colors.hoverColor }}
              onClick={handlePago}
            >
              Pagar
            </Button>
          </Flex>
        }
      >
        <Box mb={4}>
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
              items={clienteSeguro
                .filter(
                  (seguro) =>
                    seguro.firma &&
                    seguro.firma !== null &&
                    seguro.firma !== undefined &&
                    seguro.firma !== "null" &&
                    seguro.firma !== "" &&
                    (seguro.pago === false || seguro.pago === "false")
                )
                .map((seguro) => ({
                  label: seguro.seguro.nombre,
                  value: seguro.id,
                }))}
              placeholder="Seleccionar"
              value={seguroSeleccionado}
              onChange={(value) => setSeguroSeleccionado(value)}
              width="100%"
            />
          </Box>
        </Box>

        <Box bg="#ffe0ec" borderRadius="2xl" p={6} mb={6} boxShadow="sm">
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
      </GenericDialog>
      {seguroAfirmar && cliente && (
        <BlobProvider
          document={
            <ContratoPDF
              seguro={{
                ...seguroAfirmar,
                pago: String(seguroAfirmar.pago),
                firma:
                  typeof seguroAfirmar.firma === "string" ||
                    seguroAfirmar.firma === null ||
                    seguroAfirmar.firma === undefined
                    ? seguroAfirmar.firma
                    : null,
              }}
              cliente={cliente}
            />
          }
        >
          {({ url }) =>
            url ? (
              <GenericDialog
                sizeRoot="cover"
                size="lg"
                isOpen={isContratoDialogOpen}
                onClose={() => setIsContratoDialogOpen(false)}
                title="Contrato de Seguro"
              >
                <Box maxH="75vh" overflowY="auto" px={2}>
                  <Stack gap={6}>
                    <Box
                      border="1px solid #fbb6ce"
                      borderRadius="md"
                      overflow="hidden"
                      height="60vh"
                    >
                      <iframe
                        src={url}
                        width="100%"
                        height="100%"
                        style={{ border: "none" }}
                        title="Contrato PDF"
                      />
                    </Box>

                    <Box>
                      <Text fontWeight="semibold" mb={2} color="black">
                        Firma electrónica
                      </Text>
                      <SignaturePad
                        onSave={(dataUrl) => handleFirmarContrato(dataUrl)}
                      />
                      {firmaDataUrl && (
                        <Text mt={2} fontSize="sm" color="green.500">
                          Firma guardada correctamente.
                        </Text>
                      )}
                    </Box>
                  </Stack>
                </Box>
              </GenericDialog>
            ) : (
              <Flex justifyContent="center" alignItems="center" minH="300px">
                <Text fontSize="lg" fontWeight="medium" color="gray.600">
                  Cargando contrato...
                </Text>
              </Flex>
            )
          }
        </BlobProvider>
      )}
    </Box>
  );
};

export default ClienteSeguros;
