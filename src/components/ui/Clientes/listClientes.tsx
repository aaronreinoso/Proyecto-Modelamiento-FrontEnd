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

interface Cliente {
  id: string;
  nombreCompleto: string;
  celular: string;
  usuario: {
    correo: string;
  };
  segurosCliente: {
    id: string;
    seguro: {
      id: string;
      nombre: string;
      tipo: string;
    } | null;
  }[];
}

const ListClientes = () => {
  const navigate = useNavigate();
  const [clientes, setClientes] = useState<Cliente[]>([]);

  const [error, setError] = useState<string | null>(null);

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
  const [archivosCliente, setArchivosCliente] = useState<string[]>([]);
  const [openModalArchivos, setOpenModalArchivos] = useState(false);

  const handleRevisarArchivos = async (clienteId: string) => {
    try {
      const { data } = await ClientAxios.get(`/${clienteId}/archivos`);
      setArchivosCliente(data);
      setOpenModalArchivos(true);
    } catch (error) {
      console.error("Error al obtener archivos del cliente:", error);
      setArchivosCliente([]);
      setOpenModalArchivos(true);
    }
  };

  useEffect(() => {
    const fetchClientes = async () => {
      ClientAxios.get("/Clientes").then((response) => {
        const data = response.data;
        console.log("🚀 ~ ClientAxios.get ~ data:", data);
        setClientes(data);
      });
    };
    fetchClientes();
  }, []);

  return (
    <Box bg={Colors.pageBgColor} minH="100vh" p={8} position="relative">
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
                      onClick={() => handleRevisarArchivos(item.id)}
                    >
                      Archivos        
                    </Button>
                    <GenericDialog
                      isOpen={openModalArchivos}
                      onClose={() => {
                        setOpenModalArchivos(false);
                        setArchivosCliente([]);
                      }}
                      title="Archivos del Cliente"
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
                              // Aquí puedes enviar los archivos si es necesario
                              console.log(
                                "Archivos enviados:",
                                archivosCliente
                              );
                              setOpenModalArchivos(false);
                              setArchivosCliente([]);
                            }}
                          >
                            Aceptar
                          </Button>
                        </Flex>
                      }
                      size="md"
                    >
                      {archivosCliente.length > 0 ? (
                        <Stack gap={2}>
                          {archivosCliente.map((archivo, index) => (
                            <Box
                              key={index}
                              p={2}
                              border="1px solid #fbb6ce"
                              borderRadius="md"
                              bg="pink.50"
                            >
                              {archivo}
                            </Box>
                          ))}
                        </Stack>
                      ) : (
                        <Text>
                          No hay archivos disponibles para este cliente.
                        </Text>
                      )}
                    </GenericDialog>
                  </Flex>
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Root>
      </Box>
    </Box>
  );
};

export default ListClientes;
