import { Colors } from "@/theme/Colors";
import {
  AlertRoot,
  Box,
  Button,
  Flex,
  Heading,
  Stack,
  Table,
  Text,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";

import ClientAxios from "@/config/axios";
import { useNavigate } from "react-router-dom";
import GenericDialog from "../dialog";

interface Reembolso {
  id: string;
  motivo: string;
  monto: number;
  descripcion: string;
  archivos: ArchivoCliente[];
  nombreCompletoCliente: string;
  correoCliente: string;
  nombreSeguro: string;
  estado: string;
}

interface ArchivoCliente {
  id: string;
  nombreArchivo: string;
  url: string;
}

const ListHReembolsos = () => {
  const navigate = useNavigate();
  const [firmaDataUrl, setFirmaDataUrl] = useState<string | null>(null);
  const idCliente = localStorage.getItem("idCliente");
  const [isContratoDialogOpen, setIsContratoDialogOpen] = useState(false);
    const [isPagoDialogOpen, setIsPagoDialogOpen] = useState(false);
  interface SeguroCliente {
    id: string;
    archivosAprobados?: boolean;
    firma?: string | null;
  }

  const [clienteSeguro, setSeguros] = useState<SeguroCliente[]>([]);
  const [seguroAfirmar, setSeguroAfirmar] = useState<SeguroCliente | null>(
    null
  );
const [clienteSeguroIdSeleccionado, setClienteSeguroIdSeleccionado] =
      useState<any>(null);
  const [reembolsos, setReembolsos] = useState<Reembolso[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [mensaje, setMensaje] = useState<string | null>(null);
  const [archivosCliente, setArchivosCliente] = useState<ArchivoCliente[]>([]);
  const [openModalArchivos, setOpenModalArchivos] = useState(false);
  const [clienteSeleccionado, setClienteSeleccionado] =
    useState<Reembolso | null>(null);
      const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);
    
  const [clienteSeguroSeleccionado, setClienteSeguroSeleccionado] = useState<
    string | null
  >(null);

  const handleRevisarArchivos = async (clienteSeguro: any) => {
    try {
      const { data } = await ClientAxios.get(
        `reembolzos/archivo${clienteSeguro.id}`
      );
      console.log("Archivos desde reembolso:", data);
      setClienteSeguroSeleccionado(clienteSeguro.id);
      setArchivosCliente(data);
    } catch (error: any) {
      console.error("Error al obtener archivos del cliente:", error);
      setError(
        error?.response?.data.message ??
          "Error al obtener archivos del cliente"
      );
      setArchivosCliente([]);
      setOpenModalArchivos(false);
    }
  };
    const handleUploadFiles = (clienteSeguroId: string) => {
    console.log("Cargando archivos para el seguro:", clienteSeguroId);
    setIsUploadDialogOpen(true);
    setClienteSeguroIdSeleccionado(clienteSeguroId);
  };

  const handleAprobarArchivos = async (clienteSeguroId: string) => {
    try {
      const { data } = await ClientAxios.patch(
        `/cliente-seguros/aprobar-archivos/${clienteSeguroId}`,
        {
          estado: true,
        }
      );
      console.log("Archivos aprobados:", data);
      setOpenModalArchivos(false);
    } catch (error) {
      console.error("Error al aprobar archivos:", error);
      setError("Error al aprobar los archivos del cliente");
    }
  };

  useEffect(() => {
    const fetchReembolsos = async () => {
      try {
        const response = await ClientAxios.get("/reembolzos");
        console.log("Reembolsos obtenidos:", response.data);
        setReembolsos(response.data);
      } catch (error) {
        setError("Error al obtener los reembolsos");
      }
    };
    fetchReembolsos();
  }, []);

  return (
    <Box bg={Colors.pageBgColor} minH="100vh">
      <Box height="1px" bg={Colors.inputBorder} mb={6} />
      <Heading size="lg" mb={4} color={Colors.labelColor} textAlign="center">
        Lista de Reembolsos
      </Heading>

      <Flex justifyContent="flex-end" mb={4}></Flex>

      {error && (
        <AlertRoot status="error" mb={4}>
          {error}
        </AlertRoot>
      )}

      <Box
        borderRadius="xl"
        boxShadow="lg"
        overflow="auto"
        border="1px solid #fbb6ce"
        bg="white"
        position="relative"
      >
        <Table.Root size="sm" width="100%">
          <Table.ColumnGroup>
            <Table.Column textAlign="center" />
            <Table.Column textAlign="center" />
            <Table.Column textAlign="center" />
            <Table.Column textAlign="center" />
            <Table.Column textAlign="center" />
            <Table.Column textAlign="center" />
          </Table.ColumnGroup>

          <Table.Header>
            <Table.Row>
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
                Motivo
              </Table.ColumnHeader>
              <Table.ColumnHeader
                textAlign="center"
                border="1px solid #fbb6ce"
                bg="#ffe0ec"
                color="black"
              >
                Monto
              </Table.ColumnHeader>
              <Table.ColumnHeader
                textAlign="center"
                border="1px solid #fbb6ce"
                bg="#ffe0ec"
                color="black"
              >
                Estado
              </Table.ColumnHeader>
              <Table.ColumnHeader
                textAlign="center"
                border="1px solid #fbb6ce"
                bg="#ffe0ec"
                color="black"
              >
                Acciones
              </Table.ColumnHeader>
            </Table.Row>
          </Table.Header>

          <Table.Body>
            {reembolsos.map((item) => {
              // If you want to use getButtonStates, you need to pass an object with the expected structure.
              // Since your reembolsos items may not have archivosAprobados or firma, you may need to adapt this.
              // For now, let's assume you want to disable the buttons for reembolsos (since they don't have those fields).
              // If you want to enable/disable based on other logic, adjust accordingly.
              const buttonStates = {
                firmarContrato: false,
                cargarArchivos: false,
              };
              return (
              <Table.Row key={item.id} bg="white" _hover={{ bg: "pink.50" }}>
                <Table.Cell
                  textAlign="center"
                  py={3}
                  border="1px solid #fbb6ce"
                  color="black"
                >
                  {item.nombreSeguro || "No asignado"}
                </Table.Cell>
                <Table.Cell
                  textAlign="center"
                  py={3}
                  border="1px solid #fbb6ce"
                  color="black"
                >
                  {item.motivo}
                </Table.Cell>
                <Table.Cell
                  textAlign="center"
                  py={3}
                  border="1px solid #fbb6ce"
                  color="black"
                >
                  ${item.monto}
                </Table.Cell>
                <Table.Cell
                  textAlign="center"
                  py={3}
                  border="1px solid #fbb6ce"
                  color="black"
                >
                  {item.estado}
                </Table.Cell>
                <Table.Cell
                  textAlign="right"
                  py={3}
                  border="1px solid #fbb6ce"
                  color="black"
                >
                  <Flex justifyContent="center" gap={2}>
                    <Button
                      size="sm"
                      bg={Colors.primaryColor}
                      color="white"
                      _hover={{ bg: Colors.hoverColor }}
                      borderRadius="md"
                      onClick={() => {
                        setClienteSeleccionado(item);
                        setArchivosCliente(item.archivos);
                        console.log("Archivos del cliente:", item.archivos);
                        setOpenModalArchivos(true);
                      }}
                      disabled={
                        item.estado?.toLowerCase() === "aprobado" ||
                        item.estado?.toLowerCase() === "rechazado"
                      } // <--- Agregado
                    >
                      Ver Archivos
                    </Button>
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
                  </Flex>
                </Table.Cell>
              </Table.Row>
            )})}
            {/* GenericDialog modificado */}
            <GenericDialog
              isOpen={openModalArchivos}
              onClose={() => {
                setOpenModalArchivos(false);
                setArchivosCliente([]);
                setClienteSeleccionado(null);
              }}
              title="Archivos de Reembolso"
              footer={
                <Flex gap={3} justifyContent="flex-end">
                  {/* <Button
                    variant="outline"
                    onClick={() => {
                      setOpenModalArchivos(false);
                      setArchivosCliente([]);
                      setClienteSeguroSeleccionado(null);
                    }}
                  >
                    Cerrar
                  </Button> */}
                  <Button
                    bg={Colors.primaryColor}
                    color="white"
                    _hover={{ bg: Colors.hoverColor }}
                    onClick={async () => {
                      console.log(
                        "Cliente seleccionado:",
                        clienteSeleccionado?.id
                      );
                      if (!clienteSeleccionado) return;
                      try {
                        await ClientAxios.patch(
                          `/reembolzos/actualizarEstado/${clienteSeleccionado.id}`,
                          { estado: "Aprobado" },
                          { headers: { "Content-Type": "application/json" } }
                        );
                        setOpenModalArchivos(false);
                        setArchivosCliente([]);
                        setClienteSeleccionado(null);
                        setMensaje("Reembolso aprobado correctamente");
                        // Opcional: recarga la lista
                        const response = await ClientAxios.get("/reembolzos");
                        setReembolsos(response.data);
                        setTimeout(() => {
                          setMensaje(null);
                        }, 3000);
                      } catch (error) {
                        setError("Error al aprobar el reembolso");
                      }
                    }}
                  >
                    Aprobar
                  </Button>

                  <Button
                    bg="gray.600"
                    color="white"
                    _hover={{ bg: "gray.800" }}
                    onClick={async () => {
                      if (!clienteSeleccionado) return;
                      try {
                        await ClientAxios.patch(
                          `/reembolzos/actualizarEstado/${clienteSeleccionado.id}`,
                          { estado: "Rechazado" },
                          { headers: { "Content-Type": "application/json" } }
                        );
                        setOpenModalArchivos(false);
                        setArchivosCliente([]);
                        setClienteSeleccionado(null);
                        setMensaje("Reembolso rechazado correctamente");
                        // Opcional: recarga la lista
                        const response = await ClientAxios.get("/reembolzos");
                        setReembolsos(response.data);
                        setTimeout(() => {
                          setMensaje(null);
                        }, 3000);
                      } catch (error) {
                        setError("Error al rechazar el reembolso");
                      }
                    }}
                  >
                    Rechazar
                  </Button>
                </Flex>
              }
              size="md"
            >
              {/* Información de la solicitud */}
              {clienteSeleccionado && (
                <Box mb={4} p={3} borderRadius="md" bg="pink.100">
                  <Text>
                    <b>Cliente:</b> {clienteSeleccionado.nombreCompletoCliente}
                  </Text>
                  <Text>
                    <b>Seguro:</b> {clienteSeleccionado.nombreSeguro}
                  </Text>
                  <Text>
                    <b>Motivo:</b> {clienteSeleccionado.motivo}
                  </Text>
                  <Text>
                    <b>Monto:</b> ${clienteSeleccionado.monto}
                  </Text>
                  <Text>
                    <b>Descripción:</b> {clienteSeleccionado.descripcion}
                  </Text>
                </Box>
              )}

              {/* Archivos */}
              {archivosCliente.length > 0 ? (
                <Stack gap={2} mt={4}>
                  {archivosCliente.map((archivo, index) => (
                    <Box
                      key={index}
                      p={2}
                      border="1px solid #fbb6ce"
                      borderRadius="md"
                      bg="pink.50"
                      color={Colors.labelColor}
                      justifyContent={"space-between"}
                      display="flex"
                    >
                      {archivo?.nombreArchivo}
                      <Button
                        size="xs"
                        ml={2}
                        bg={Colors.primaryColor}
                        color="black"
                        _hover={{ bg: Colors.hoverColor }}
                        onClick={() => {
                          const link = document.createElement("a");
                          link.href = archivo.url;
                          link.download = archivo.nombreArchivo;
                          link.target = "_blank";
                          document.body.appendChild(link);
                          link.click();
                          document.body.removeChild(link);
                        }}
                      >
                        Descargar
                      </Button>
                    </Box>
                  ))}
                </Stack>
              ) : (
                <Text mt={4}>
                  No hay archivos de reembolso disponibles para este seguro.
                </Text>
              )}
            </GenericDialog>
          </Table.Body>
        </Table.Root>
      </Box>
    </Box>
  );
};

export default ListHReembolsos;
