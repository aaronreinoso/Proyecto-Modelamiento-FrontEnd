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
import GenericSelect from "../select";
import ContratoPDF from "@/screens/ContratoPDF";
import { BlobProvider } from "@react-pdf/renderer";

interface Cliente {
  id: string;
  nombreCompleto: string;
  celular: string;
  cedula: string;
  usuario: {
    correo: string;
  };

  segurosCliente: {
    id: string;
    archivosAprobados: boolean;
    firma?: string | null;
    fechaInicioContrato: string;
    fechaFinContrato: string;
    seguro: {
      id: string;
      nombre: string;
      tipoPago: string;
      valoraPagar: number;
      duracion: string;
    };
  }[];
}

interface ArchivoCliente {
  id: string;
  nombreArchivo: string;
  url: string; // Asumiendo que la URL del archivo es un string
}

const ListClientes = () => {
  const navigate = useNavigate();
  const [clientes, setClientes] = useState<Cliente[]>([]);

  const [error, setError] = useState<string | null>(null);
  const [clienteParaContrato, setClienteParaContrato] = useState<Cliente | null>(null);
  const [clienteSeguroContrato, setClienteSeguroContrato] = useState<any>(null);


  const handleEliminarCliente = async (id: string) => {
    try {
      const { status } = await ClientAxios.delete(`/clientes/${id}`);
      if (status === 200) {
        setClientes(clientes.filter((cliente) => cliente.id !== id));
      }
    } catch (error) {
      console.error("Error al eliminar cliente:", error);
      setError("Error al eliminar el cliente");
    }
  };

  const [archivosCliente, setArchivosCliente] = useState<ArchivoCliente[]>([]);
  const [openModalArchivos, setOpenModalArchivos] = useState(false);
  const [clienteSeleccionado, setClienteSeleccionado] =
    useState<Cliente | null>(null);
  const [clienteSeguroSeleccionado, setClienteSeguroSeleccionado] = useState<
    string | null
  >(null);

  const [openContratoModal, setOpenContratoModal] = useState(false);
  const [seguroContratoSeleccionado, setSeguroContratoSeleccionado] =
    useState<any>(null);

  const handleRevisarArchivos = async (clienteSeguro: any) => {
    try {
      const { data } = await ClientAxios.get(
        `/cliente-seguros/obtenerArchivos/${clienteSeguro.id}`
      );
      setClienteSeguroSeleccionado(clienteSeguro.id);
      setArchivosCliente(data);
    } catch (error: any) {
      console.error("Error al obtener archivos del cliente:", error);
      setError(
        error?.response?.data.message ?? "Error al obtener archivos del cliente"
      );
      setArchivosCliente([]);
      setOpenModalArchivos(false);
    }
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
    const fetchClientes = async () => {
      ClientAxios.get("/clientes").then((response) => {
        const data = response.data;
        setClientes(data);
      });
    };
    fetchClientes();
  }, []);

  return (
    <Box bg={Colors.pageBgColor} minH="100vh">
      <Box height="1px" bg={Colors.inputBorder} mb={6} />
      <Heading size="lg" mb={4} color={Colors.labelColor} textAlign="center">
        Lista de Clientes
      </Heading>

      <Flex justifyContent="flex-end" mb={4}>
        <Button
          bg={Colors.primaryColor}
          color="white"
          onClick={() => navigate("/crear-cliente")}
          _hover={{ bg: Colors.hoverColor }}
        >
          Crear Cliente
        </Button>
      </Flex>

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
          </Table.ColumnGroup>

          <Table.Header>
            <Table.Row>
              <Table.ColumnHeader
                textAlign="center"
                border="1px solid #fbb6ce"
                bg="#ffe0ec"
                color="black"
              >
                Nombre
              </Table.ColumnHeader>
              <Table.ColumnHeader
                textAlign="center"
                border="1px solid #fbb6ce"
                bg="#ffe0ec"
                color="black"
              >
                Correo
              </Table.ColumnHeader>
              <Table.ColumnHeader
                textAlign="center"
                border="1px solid #fbb6ce"
                bg="#ffe0ec"
                color="black"
              >
                Teléfono
              </Table.ColumnHeader>
              <Table.ColumnHeader
                textAlign="center"
                border="1px solid #fbb6ce"
                bg="#ffe0ec"
                color="black"
              >
                Seguros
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
            {clientes?.map((item: Cliente) => (
              <Table.Row key={item.id} bg="white" _hover={{ bg: "pink.50" }}>
                <Table.Cell
                  textAlign="center"
                  py={3}
                  border="1px solid #fbb6ce"
                  color="black"
                >
                  {item.nombreCompleto}
                </Table.Cell>
                <Table.Cell
                  textAlign="center"
                  py={3}
                  border="1px solid #fbb6ce"
                  color="black"
                >
                  {item.usuario.correo}
                </Table.Cell>
                <Table.Cell
                  textAlign="center"
                  py={3}
                  border="1px solid #fbb6ce"
                  color="black"
                >
                  {item.celular}
                </Table.Cell>
                <Table.Cell
                  textAlign="center"
                  py={3}
                  border="1px solid #fbb6ce"
                  color="black"
                >
                  {item.segurosCliente.length > 0
                    ? item.segurosCliente
                      .map((sc) => sc.seguro?.nombre)
                      .join(", ")
                    : "No asignado"}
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
                      onClick={() => navigate(`/crear-cliente/${item.id}`)}
                    >
                      Editar
                    </Button>

                    <Button
                      size="sm"
                      bg={Colors.primaryColor}
                      color="white"
                      _hover={{ bg: Colors.hoverColor }}
                      borderRadius="md"
                      onClick={() => handleEliminarCliente(item.id)}
                    >
                      Eliminar
                    </Button>
                    <Button
                      size="sm"
                      bg={Colors.primaryColor}
                      color="white"
                      _hover={{ bg: Colors.hoverColor }}
                      borderRadius="md"
                      onClick={() => {
                        navigate("/contratar-seguro", {
                          state: { cliente: item },
                        });
                      }}
                    >
                      Asignar Seguro
                    </Button>
                    <Button
                      size="sm"
                      bg={Colors.primaryColor}
                      color="white"
                      _hover={{ bg: Colors.hoverColor }}
                      borderRadius="md"
                      onClick={() => {
                        setClienteSeleccionado(item); // Guarda cliente actual
                        setOpenModalArchivos(true); // Abre el modal
                      }}
                    >
                      Archivos
                    </Button>
                    <Button
                      size="sm"
                      bg={Colors.primaryColor}
                      color="white"
                      _hover={{ bg: Colors.hoverColor }}
                      borderRadius="md"
                      onClick={() => {
                        if (item.segurosCliente.length > 0) {
                          setClienteParaContrato(item);
                          setClienteSeguroContrato(item.segurosCliente[0]);
                          setOpenContratoModal(true);
                        }
                      }}
                    >
                      Ver Contrato
                    </Button>
                  </Flex>
                </Table.Cell>
              </Table.Row>
            ))}
            {clienteSeleccionado && (
              <GenericDialog
                isOpen={openModalArchivos}
                onClose={() => {
                  setOpenModalArchivos(false);
                  setClienteSeleccionado(null);
                }}
                title="Seguros del Cliente"
                footer={
                  <Flex gap={3} justifyContent="flex-end">
                    <Button
                      variant="outline"
                      onClick={() => {
                        setOpenModalArchivos(false);
                        setArchivosCliente([]);
                      }}
                    >
                      Cancelar
                    </Button>
                    <Button
                      bg={Colors.primaryColor}
                      color="white"
                      _hover={{ bg: Colors.hoverColor }}
                      onClick={() => {
                        handleAprobarArchivos(
                          clienteSeguroSeleccionado as string
                        );
                      }}
                    >
                      Aceptar
                    </Button>
                  </Flex>
                }
                size="md"
              >
                <GenericSelect
                  label="Seguros del Cliente"
                  items={clienteSeleccionado.segurosCliente.map((sc) => ({
                    value: sc.id,
                    label: sc.seguro?.nombre ?? "No asignado",
                  }))}
                  placeholder="Selecciona un seguro"
                  onChange={(value) => {
                    handleRevisarArchivos(
                      clienteSeleccionado.segurosCliente.find(
                        (sc) => sc.id === value
                      )
                    );
                  }}
                />
                {archivosCliente.length > 0 ? (
                  <Stack gap={2}>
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
                            link.href = archivo.url; // Asigna la URL del archivo
                            link.download = archivo.nombreArchivo; // Opcional: sugiere nombre de descarga
                            link.target = "_blank"; // Opcional: abre en nueva pestaña si es necesario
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
                  <Text>No hay archivos disponibles para este cliente.</Text>
                )}
              </GenericDialog>
            )}
          </Table.Body>
        </Table.Root>
        {openContratoModal && clienteParaContrato && clienteSeguroContrato && clienteSeguroContrato.seguro && (
          <GenericDialog
            isOpen={openContratoModal}
            onClose={() => setOpenContratoModal(false)}
            title="Contrato de Seguro"
            size="lg"
          >
            <Box mb={4}>
              <Text fontSize="sm" color="gray.600" mb={2}>
                Solo aparecen los seguros que ya han sido firmados.
              </Text>
              <GenericSelect
                label="Seleccione un seguro"
                items={clienteParaContrato.segurosCliente
                  .filter(
                    (sc) =>
                      sc.firma &&
                      sc.firma !== null &&
                      sc.firma !== undefined &&
                      sc.firma !== "" &&
                      sc.firma !== "null"
                  )
                  .map((sc) => ({
                    value: sc.id,
                    label: sc.seguro?.nombre ?? "No asignado",
                  }))}
                value={clienteSeguroContrato.id}
                onChange={(value) => {
                  const seguroSel = clienteParaContrato.segurosCliente.find((sc) => sc.id === value);
                  if (seguroSel) setClienteSeguroContrato(seguroSel);
                }}
                placeholder="Selecciona un seguro"
              />
            </Box>
            {/* Solo renderiza el PDF si hay datos válidos */}
            {clienteSeguroContrato && clienteSeguroContrato.seguro && (
              <>
                {console.log("clienteSeguroContrato:", clienteSeguroContrato)}
                <BlobProvider
                  document={
                    <ContratoPDF seguro={clienteSeguroContrato} cliente={clienteParaContrato} />
                  }
                >
                  {({ url }) =>
                    url ? (
                      <Box maxH="75vh" overflowY="auto" px={2}>
                        <iframe
                          src={url}
                          width="100%"
                          height="600px"
                          style={{ border: "none" }}
                          title="Contrato PDF"
                        />
                      </Box>
                    ) : (
                      <Flex justifyContent="center" alignItems="center" minH="300px">
                        <Text fontSize="lg" fontWeight="medium" color="gray.600">
                          Cargando contrato...
                        </Text>
                      </Flex>
                    )
                  }
                </BlobProvider>
              </>
            )}
          </GenericDialog>
        )}
      </Box>
    </Box>
  );
};

export default ListClientes;
