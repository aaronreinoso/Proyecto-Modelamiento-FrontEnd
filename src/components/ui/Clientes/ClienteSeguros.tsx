import {
  Box,
  Button,
  Flex,
  Heading,
  Table,
  Text,
  Image,
  Input
} from "@chakra-ui/react";
import ClientAxios from "@/config/axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Colors } from "@/theme/Colors";
import GenericDialog from "@/components/ui/dialog";
import GenericSelect from "@/components/ui/select";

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
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);
  const [isContratoDialogOpen, setIsContratoDialogOpen] = useState(false);
  const [isPagoDialogOpen, setIsPagoDialogOpen] = useState(false);
  const [seguroSeleccionado, setSeguroSeleccionado] = useState("");
  const [numeroTarjeta, setNumeroTarjeta] = useState("");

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

  const handleEnviarContrato = () => {
    console.log("Contrato firmado y enviado.");
    setIsContratoDialogOpen(false);
  };

  const handlePago = () => {
    console.log("Pagando seguro:", seguroSeleccionado, numeroTarjeta);
    setIsPagoDialogOpen(false);
  };

  return (
    <Box bg="#ffe6ee" minH="100vh" p={4}>
      <Flex justifyContent="space-between" alignItems="center" mb={4}>
        <Heading color={Colors.primaryColor}>
          Lista de Seguros Activos
        </Heading>
        <Flex gap={4}>
          <Button
            bg="#87CEFA"
            color="white"
            _hover={{ bg: "#76bfe9" }}
            onClick={() => setIsPagoDialogOpen(true)}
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

      <Box borderRadius="xl" border="1px solid #fbb6ce" overflowX="auto" bg="white">
        <Table.Root width="100%">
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
                      bg={Colors.primaryColor}
                      color="white"
                      _hover={{ bg: Colors.hoverColor }}
                      onClick={() => setIsContratoDialogOpen(true)}
                    >
                      Firmar Contrato
                    </Button>
                    <Button
                      bg={Colors.primaryColor}
                      color="white"
                      _hover={{ bg: Colors.hoverColor }}
                      onClick={() => setIsUploadDialogOpen(true)}
                    >
                      Cargar Archivos
                    </Button>
                  </Flex>
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Root>
      </Box>

      <GenericDialog
        isOpen={isUploadDialogOpen}
        onClose={() => setIsUploadDialogOpen(false)}
        title="Cargar Archivo"
        footer={
          <Button onClick={() => setIsUploadDialogOpen(false)} bg={Colors.primaryColor} color="white" _hover={{ bg: Colors.hoverColor }}>
            Cerrar
          </Button>
        }
      >
        <Box border="2px dashed #fbb6ce" borderRadius="md" p={6} textAlign="center">
          <Button variant="outline" onClick={() => document.getElementById('fileUploadArea')?.click()}>
            Seleccionar archivo
          </Button>
          <input id="fileUploadArea" type="file" style={{ display: 'none' }} />
        </Box>
      </GenericDialog>

      <GenericDialog
        isOpen={isContratoDialogOpen}
        onClose={() => setIsContratoDialogOpen(false)}
        title="Firmar Contrato"
        footer={
          <Flex justifyContent="flex-end" gap={4}>
            <Button
              bg="black"
              color="white"
              _hover={{ bg: "gray.500" }}
              onClick={() => setIsContratoDialogOpen(false)}
            >
              Cancelar
            </Button>
            <Button
              bg={Colors.primaryColor}
              color="white"
              _hover={{ bg: Colors.hoverColor }}
              onClick={handleEnviarContrato}
            >
              Enviar
            </Button>
          </Flex>
        }
      >
        <Box bg="#e5e5e5" borderRadius="2xl" p={6} mb={6} boxShadow="sm" display="flex" justifyContent="center">
          <Image
            src="/contrato.svg"
            alt="Contrato a firmar"
            maxW="100%"
            maxH="400px"
            objectFit="contain"
          />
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
              items={seguros.map((seguro) => ({
                label: seguro.nombre,
                value: seguro.id
              }))}
              placeholder="Seleccionar"
              value={seguroSeleccionado}
              onChange={(value) => setSeguroSeleccionado(value)}
              width="100%"
            />
          </Box>
        </Box>

        <Box
          bg="#ffe0ec"
          borderRadius="2xl"
          p={6}
          mb={6}
          boxShadow="sm"
        >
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
    </Box>
  );
};

export default ClienteSeguros;