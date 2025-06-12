import GenericDialog from "@/components/ui/dialog";
import GenericSelect from "@/components/ui/select";
import ClientAxios from "@/config/axios";
import { Colors } from "@/theme/Colors";
import {
  Box,
  Button,
  Flex,
  Heading,
  Image,
  Input,
  Table,
  Text,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Uploader from "../Uploader";
import {
  Document,
  Page,
  Text as PDFText,
  View,
  StyleSheet,
  PDFViewer,
  BlobProvider,
} from "@react-pdf/renderer";
interface SeguroCliente {
  id: string;
  nombre: string;
  tipo: string;
  pago: string;
  duracion: string;
  primerPago: string;
  fechaProximoPago: string;
  fechaInicioContrato: string;
  fechaFinContrato: string;
  seguro: {
    id: string;
    nombre: string;
    tipoPago: string;
    valorPagar: number;
  };
}

const ClienteSeguros = () => {
  const idCliente = localStorage.getItem("idCliente");
  const [clienteSeguro, setSeguros] = useState<SeguroCliente[]>([]);
  const [seguroAfirmar, setSeguroAfirmar] = useState<SeguroCliente | null>(
    null
  );

  const [clienteSeguroIdSeleccionado, setClienteSeguroIdSeleccionado] =
    useState<any>(null);
  const navigate = useNavigate();
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);
  const [isContratoDialogOpen, setIsContratoDialogOpen] = useState(false);
  const [isPagoDialogOpen, setIsPagoDialogOpen] = useState(false);
  const [seguroSeleccionado, setSeguroSeleccionado] = useState("");
  const [numeroTarjeta, setNumeroTarjeta] = useState("");

  useEffect(() => {
    const fetchSeguros = async () => {
      try {
        const response = await ClientAxios.get(`/cliente-seguros/${idCliente}`);
        setSeguros(response.data);
      } catch (error) {
        console.error("Error al cargar seguros", error);
      }
    };

    fetchSeguros();
  }, []);

  const handleUploadFiles = (clienteSeguroId: string) => {
    console.log("Cargando archivos para el seguro:", clienteSeguroId);
    setIsUploadDialogOpen(true);
    setClienteSeguroIdSeleccionado(clienteSeguroId);
  };

  const handleEnviarContrato = () => {
    console.log("Contrato firmado y enviado.");

    setIsContratoDialogOpen(false);
  };

  const handlePago = () => {
    console.log("Pagando seguro:", seguroSeleccionado, numeroTarjeta);
    setIsPagoDialogOpen(false);
  };

  const ContratoPDF = ({ seguro }: { seguro: SeguroCliente }) => (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.section}>
          <PDFText style={styles.title}>Contrato de Seguro</PDFText>
          <PDFText>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
            {"\n\n"}
            Este contrato es entre el cliente y la aseguradora{" "}
            {seguro.seguro.nombre}, con tipo de pago: {seguro.seguro.tipoPago} y
            valor a pagar: ${seguro.seguro.valorPagar}.{"\n\n"}
            Fecha de inicio del contrato: {seguro.fechaInicioContrato}.{"\n"}
            Fecha de finalización del contrato: {seguro.fechaFinContrato}.{"\n"}
            Duración estimada: {seguro.duracion} meses.
          </PDFText>
        </View>
        <View style={styles.firma}>
          <Text>Firma del Cliente</Text>
        </View>
      </Page>
    </Document>
  );

  const styles = StyleSheet.create({
    page: {
      padding: 30,
      fontSize: 12,
      fontFamily: "Helvetica",
      lineHeight: 1.6,
    },
    section: {
      marginBottom: 10,
    },
    title: {
      fontSize: 16,
      marginBottom: 10,
      fontWeight: "bold",
    },
    firma: {
      marginTop: 50,
      borderTop: "1px solid black",
      width: "200px",
      textAlign: "center",
      alignSelf: "center",
      paddingTop: 5,
    },
  });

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
              "Primer Pago",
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
                "Primer Pago",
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
            {clienteSeguro.map((item) => (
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
                  {item.pago ? "Pagado" : "Por Pagar"}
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
                        new Date(item.fechaInicioContrato).getMonth()) +
                      1
                    : "N/A"}
                </Table.Cell>
                <Table.Cell
                  textAlign="center"
                  border="1px solid #fbb6ce"
                  color="black"
                >
                  {item.fechaProximoPago}
                </Table.Cell>
                <Table.Cell
                  textAlign="center"
                  border="1px solid #fbb6ce"
                  color="black"
                >
                  <Flex justifyContent="center" gap={2}>
                    <Button
                      bg={Colors.primaryColor}
                      color="white"
                      _hover={{ bg: Colors.hoverColor }}
                      onClick={() => {
                        setSeguroAfirmar(item);
                        setIsContratoDialogOpen(true);
                      }}
                    >
                      Firmar Contrato
                    </Button>
                    <Button
                      bg={Colors.primaryColor}
                      color="white"
                      _hover={{ bg: Colors.hoverColor }}
                      onClick={() => handleUploadFiles(item.id)}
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
          <Button
            onClick={() => setIsUploadDialogOpen(false)}
            bg={Colors.primaryColor}
            color="white"
            _hover={{ bg: Colors.hoverColor }}
          >
            Cerrar
          </Button>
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
        isOpen={isContratoDialogOpen}
        onClose={() => {
          setIsContratoDialogOpen(false);
          setSeguroAfirmar(null);
        }}
        title="Firmar Contrato"
        footer={
          <Flex justifyContent="flex-end" gap={4}>
            {seguroAfirmar && (
              <BlobProvider document={<ContratoPDF seguro={seguroAfirmar} />}>
                {({ url }) =>
                  url ? (
                    <iframe
                      src={url}
                      width="100%"
                      height="100%"
                      style={{ border: "none" }}
                    />
                  ) : (
                    <Text>Cargando contrato...</Text>
                  )
                }
              </BlobProvider>
            )}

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
              Firmar
            </Button>
          </Flex>
        }
      >
        <Box
          borderRadius="2xl"
          p={4}
          mb={4}
          boxShadow="sm"
          height="80vh"
          overflow="hidden"
        >
          {clienteSeguro.length > 0 && clienteSeguro[0] && (
            <PDFViewer width="100%" height="100%">
              <ContratoPDF seguro={clienteSeguro[0]} />
            </PDFViewer>
          )}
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
              items={clienteSeguro.map((seguro) => ({
                label: seguro.nombre,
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
    </Box>
  );
};

export default ClienteSeguros;
