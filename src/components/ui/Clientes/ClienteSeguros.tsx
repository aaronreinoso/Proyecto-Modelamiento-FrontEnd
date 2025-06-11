import {
  Box,
  Button,
  Flex,
  Heading,
  Table,
  Text,
  Input,
} from "@chakra-ui/react";
import ClientAxios from "@/config/axios";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Colors } from "@/theme/Colors";

interface SeguroCliente {
  id: string;
  nombre: string;
  tipo: string;
  estado: string;
  duracion: string;
  primerPago: string;
}

const ClienteSeguros = () => {
  const [seguros, setSeguros] = useState<SeguroCliente[]>([]);
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleCargarArchivo = () => {
    fileInputRef.current?.click();
  };

  const handleArchivoSeleccionado = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      console.log("Archivo seleccionado:", file.name);
      // Aquí podrías hacer un POST a tu backend si lo necesitas
    }
  };

  useEffect(() => {
    const fetchSeguros = async () => {
      try {
        const response = await ClientAxios.get("/seguros");
        setSeguros(response.data);
      } catch (error) {
        console.error("Error al cargar seguros", error);
      }
    };

    fetchSeguros();
  }, []);

  return (
    <Box bg="#ffe6ee" minH="100vh" p={4}>
      {/* Título a la izquierda, botones a la derecha */}
      <Flex justifyContent="space-between" alignItems="center" mb={4}>
        <Heading size="lg" color={Colors.primaryColor}>
          Lista de Seguros Activos
        </Heading>
        <Flex gap={4}>
          <Button
            bg="#87CEFA"
            color="white"
            _hover={{ bg: "#76bfe9" }}
            onClick={() => navigate("/PagarSeguro")}
          >
            Pagar Seguro
          </Button>
          <Button
            bg={Colors.primaryColor}
            color="white"
            _hover={{ bg: Colors.hoverColor }}
            onClick={() => navigate("/solicitar-reembolso")}
          >
            Solicitar Reembolso
          </Button>
        </Flex>
      </Flex>

      {/* Tabla de seguros */}
      <Box borderRadius="xl" border="1px solid #fbb6ce" overflowX="auto" bg="white">
        <Table.Root size="sm" width="100%">
          <Table.ColumnGroup>
            {["Nombre", "Tipo", "Estado", "Duración", "Primer Pago", "Acciones"].map((col) => (
              <Table.Column key={col} textAlign="center" />
            ))}
          </Table.ColumnGroup>
          <Table.Header>
            <Table.Row>
              {["Nombre", "Tipo", "Estado", "Duración", "Primer Pago", "Acciones"].map((header) => (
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
            {seguros.map((seguro) => (
              <Table.Row key={seguro.id} bg="white" _hover={{ bg: "pink.50" }}>
                <Table.Cell textAlign="center" border="1px solid #fbb6ce">{seguro.nombre}</Table.Cell>
                <Table.Cell textAlign="center" border="1px solid #fbb6ce">{seguro.tipo}</Table.Cell>
                <Table.Cell textAlign="center" border="1px solid #fbb6ce">{seguro.estado}</Table.Cell>
                <Table.Cell textAlign="center" border="1px solid #fbb6ce">{seguro.duracion}</Table.Cell>
                <Table.Cell textAlign="center" border="1px solid #fbb6ce">{seguro.primerPago}</Table.Cell>
                <Table.Cell textAlign="center" border="1px solid #fbb6ce">
                  <Flex justifyContent="center" gap={2}>
                    <Button
                      size="sm"
                      bg={Colors.primaryColor}
                      color="white"
                      _hover={{ bg: Colors.hoverColor }}
                      onClick={() => navigate("/FirmarContrato")}
                    >
                      Firmar Contrato
                    </Button>
                    <Button
                      size="sm"
                      bg={Colors.primaryColor}
                      color="white"
                      _hover={{ bg: Colors.hoverColor }}
                      onClick={handleCargarArchivo}
                    >
                      Cargar Archivos
                    </Button>
                    <input
                      type="file"
                      ref={fileInputRef}
                      style={{ display: "none" }}
                      onChange={handleArchivoSeleccionado}
                    />
                  </Flex>
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Root>
      </Box>

      {/* Documentos adicionales */}
      <Box mt={10} p={4} borderRadius="xl" border="1px solid #fbb6ce" bg="white">
        <Text fontWeight="bold" mb={2} color={Colors.primaryColor} textAlign="center">
          Documentos Adicionales
        </Text>
        <Flex flexDir="column" align="start" gap={4}>
          <Input type="file" borderColor={Colors.inputBorder} />
          <Button bg={Colors.primaryColor} color="white" _hover={{ bg: Colors.hoverColor }}>
            Enviar
          </Button>
        </Flex>
      </Box>
    </Box>
  );
};

export default ClienteSeguros;
