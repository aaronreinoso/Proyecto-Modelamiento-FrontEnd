import { Box, Button, Flex, Heading, Text } from "@chakra-ui/react";
import { useState } from "react";
import { BlobProvider } from "@react-pdf/renderer";
import GenericSelect from "@/components/ui/select";
import GenericDialog from "@/components/ui/dialog";
import { Colors } from "@/theme/Colors";
import ReportePDF from "@/screens/ReportePDF"; // Tu componente React-PDF del reporte

const GenerarReportes = () => {
  const [tipoReporte, setTipoReporte] = useState<string>("");
  const [detalleReporte, setDetalleReporte] = useState<string>("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const tiposReporte = [
    { label: "Seguros", value: "seguros" },
    { label: "Reembolsos", value: "reembolsos" },
    { label: "Prueba (Seguro/Reembolso)", value: "prueba" },
    { label: "Otros Contratos (Clientes/Seguros)", value: "contratos" }
  ];

  const detallesReporte = [
    { label: "Activo/General/Sancionados", value: "activo" },
    { label: "General/Replijados/Rechazado/Pendiente", value: "replijados" },
    { label: "No hay detalle", value: "nohay" },
    { label: "General/Pagados/No pagados", value: "pagados" }
  ];

  const handleGenerarReporte = () => {
    if (!tipoReporte) {
      alert("Seleccione un tipo de reporte");
      return;
    }
    setIsDialogOpen(true);
  };

  return (
    <Box bg="#ffe0ec" minH="100vh" p={4}>
      <Flex justifyContent="center" alignItems="center" mb={4}>
        <Heading size="md" color="black">Generar Reportes</Heading>
      </Flex>

      <Box height="1px" bg="#fbb6ce" mb={6} />

      <Box bg="white" borderRadius="xl" p={6}>
        <Flex gap={8} flexWrap="wrap" justifyContent="center">
          <Box minW="250px">
            <Text fontWeight="bold" color={Colors.labelColor} mb={2}>Tipo de Reporte</Text>
            <GenericSelect
              placeholder="Seleccione"
              value={tipoReporte}
              onChange={(val) => setTipoReporte(val)}
              items={tiposReporte}
            />
          </Box>

          <Box minW="250px">
            <Text fontWeight="bold" color={Colors.labelColor} mb={2}>Detalle</Text>
            <GenericSelect
              placeholder="Seleccione"
              value={detalleReporte}
              onChange={(val) => setDetalleReporte(val)}
              items={detallesReporte}
            />
          </Box>
        </Flex>

        <Flex justifyContent="center" mt={6}>
          <Button
            bg={Colors.primaryColor}
            color="white"
            _hover={{ bg: Colors.hoverColor }}
            borderRadius="md"
            onClick={handleGenerarReporte}
          >
            Generar Reporte
          </Button>
        </Flex>
      </Box>

      {isDialogOpen && (
        <GenericDialog
          isOpen={isDialogOpen}
          onClose={() => setIsDialogOpen(false)}
          title="Reporte Generado"
          size="lg"
        >
          <BlobProvider
            document={
              <ReportePDF
                tipoReporte={tipoReporte}
                detalleReporte={detalleReporte}
              />
            }
          >
            {({ url }) =>
              url ? (
                <Box maxH="75vh" overflowY="auto">
                  <iframe
                    src={url}
                    width="100%"
                    height="600px"
                    style={{ border: "none" }}
                    title="Reporte PDF"
                  />
                </Box>
              ) : (
                <Flex justifyContent="center" alignItems="center" minH="300px">
                  <Text fontSize="lg" color="gray.600">
                    Generando reporte...
                  </Text>
                </Flex>
              )
            }
          </BlobProvider>
        </GenericDialog>
      )}
    </Box>
  );
};

export default GenerarReportes;
