import { Colors } from "@/theme/Colors";
import { AlertRoot, Box, Button, Flex, Heading, Table } from "@chakra-ui/react";
import { useState } from "react";

import ClientAxios from "@/config/axios";
import { useNavigate } from "react-router-dom";

// [
//     {
//         "id": "c66dbeb9-5cd5-4fc7-90e0-f2aa490cc34c",
//         "nombre": "Seguro de Vida Familiar",
//         "tipoPago": "Anual",
//         "valoraPagar": 350.75,
//         "tipoSeguro": {
//             "id": "6a344a60-a38a-4902-ac40-d6324623e361",
//             "nombreTipoSeguro": "Vida"
//         },
//         "coberturas": [
//             {
//                 "id": "fff416ea-7218-4b28-9fb0-37b485d70474",
//                 "nombreCobertura": "Por fallecimiento"
//             },
//             {
//                 "id": "ebf4adb9-af7c-4f79-8f8a-304caec1f1f3",
//                 "nombreCobertura": "Enfermedades graves"
//             }
//         ],
//         "beneficios": [
//             {
//                 "id": "2b890f0e-3a81-4ea1-8150-e7c36ead72c2",
//                 "nombreBeneficio": "Protección económica para la familia"
//             },
//             {
//                 "id": "467c6e32-36b0-4f7c-9949-cb42506af285",
//                 "nombreBeneficio": "Pago de deudas"
//             }
//         ]
//     }
// ]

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

interface ListSegurosProps {
  items: Seguro[];
}

const ListSeguros = ({ items }: ListSegurosProps) => {
  const navigate = useNavigate();
  const [seguros, setSeguros] = useState<Seguro[]>(items);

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

  return (
    <Box bg={Colors.pageBgColor} minH="100vh" p={8} position="relative">
      <Box height="1px" bg={Colors.inputBorder} mb={6} />
      <Heading size="lg" mb={4} color={Colors.labelColor} textAlign="center">
        Lista de Usuarios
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
        overflow="hidden"
        border="1px solid #fbb6ce"
        bg="white"
        position="relative"
      >
        <Table.Root size="sm" width="100%" margin="0 auto">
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
            {seguros?.map((item: any) => (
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

export default ListSeguros;
