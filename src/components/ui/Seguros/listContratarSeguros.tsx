import { Colors } from "@/theme/Colors";
import { AlertRoot, Box, Button, Flex, Heading, Table } from "@chakra-ui/react";
import { useEffect, useState } from "react";

import ClientAxios from "@/config/axios";
import { useNavigate } from "react-router-dom";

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

const ListContratarSeguros = () => {
  const navigate = useNavigate();

  const [seguros, setSeguros] = useState<Seguro[]>([]);

  const [error, setError] = useState<string | null>(null);

  const handleEliminarSeguro = async (id: string) => {
    try {
      const { status } = await ClientAxios.delete(`/seguro/${id}`);
      if (status === 200) {
        setSeguros(seguros.filter((seguro) => seguro.id !== id));
      }
    } catch (error) {
      console.error("Error al eliminar seguro:", error);
      setError("Error al eliminar el seguro");
    }
  };

  useEffect(() => {
    const fetchSeguros = async () => {
      const { data } = await ClientAxios.get("/seguros");
      setSeguros(data);
    };
    fetchSeguros();
  }, []);

  return (
    <Box bg={Colors.pageBgColor} minH="100vh" p={8} position="relative">
      <Box height="1px" bg={Colors.inputBorder} mb={6} />
      <Heading size="lg" mb={4} color={Colors.labelColor} textAlign="center">
        Lista de Seguros
      </Heading>

      <Flex justifyContent="flex-end" mb={4}>
        <Button
          bg={Colors.primaryColor}
          color="white"
          _hover={{ bg: Colors.hoverColor }}
          borderRadius="md"
          onClick={() => navigate("/crear-seguro")}
        >
          Agregar Seguro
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
        <Table.Root size="sm" width="100%" margin="700">
          <Table.ColumnGroup>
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
                Tipo de Pago
              </Table.ColumnHeader>
              <Table.ColumnHeader
                textAlign="center"
                border="1px solid #fbb6ce"
                bg="#ffe0ec"
                color="black"
              >
                Valor a Pagar
              </Table.ColumnHeader>
              <Table.ColumnHeader
                textAlign="center"
                border="1px solid #fbb6ce"
                bg="#ffe0ec"
                color="black"
              >
                Tipo de Seguro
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
            {seguros?.map((item: Seguro) => (
              <Table.Row key={item.id} bg="white" _hover={{ bg: "pink.50" }}>
                <Table.Cell
                  textAlign="center"
                  py={3}
                  border="1px solid #fbb6ce"
                  color="black"
                >
                  {item.nombre}
                </Table.Cell>
                <Table.Cell
                  textAlign="center"
                  py={3}
                  border="1px solid #fbb6ce"
                  color="black"
                >
                  {item.tipoPago}
                </Table.Cell>
                <Table.Cell
                  textAlign="center"
                  py={3}
                  border="1px solid #fbb6ce"
                  color="black"
                >
                  {item.valoraPagar}
                </Table.Cell>
                <Table.Cell
                  textAlign="center"
                  py={3}
                  border="1px solid #fbb6ce"
                  color="black"
                >
                  {item.tipoSeguro.nombreTipoSeguro}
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
                      onClick={() => {}}
                    >
                      Editar
                    </Button>
                    <Button
                      size="sm"
                      bg={Colors.primaryColor}
                      color="white"
                      _hover={{ bg: Colors.hoverColor }}
                      borderRadius="md"
                      onClick={() => {}}
                    >
                      Eliminar
                    </Button>
                    <Button
                      size="sm"
                      bg={Colors.primaryColor}
                      color="white"
                      _hover={{ bg: Colors.hoverColor }}
                      borderRadius="md"
                      onClick={() => navigate("/contratar-seguro")}                    >
                      Asignar Seguro
                    </Button>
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

export default ListContratarSeguros;
