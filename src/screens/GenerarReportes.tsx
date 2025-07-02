import { Box, Button, Flex, Heading, Text } from "@chakra-ui/react";
import { useState } from "react";
import { BlobProvider } from "@react-pdf/renderer";
import GenericSelect from "@/components/ui/select";
import GenericDialog from "@/components/ui/dialog";
import { Colors } from "@/theme/Colors";
import ReportePDF from "@/screens/ReportePDF"; // Tu componente React-PDF del reporte
import ClientAxios from "@/config/axios";

const detallesPorTipo: Record<string, { label: string; value: string }[]> = {
  seguros: [
    { label: "Todo", value: "todo" }, // Solo esta opción para seguros
  ],
  reembolsos: [
    { label: "Aprobado", value: "aprobado" },
    { label: "Rechazados", value: "rechazados" },
    { label: "Pendiente", value: "pendiente" },
    { label: "Todo", value: "todo" },
  ],
  contratos: [
    { label: "Pagados", value: "pagados" },
    { label: "Impagos", value: "impagos" },
    { label: "Todo", value: "todo" },
  ],
  general: [
    { label: "Todo", value: "todo" },
  ],
};

const tiposReporte = [
  { label: "Seguros", value: "seguros" },
  { label: "Reembolsos", value: "reembolsos" },
  { label: "Seguros Contratados", value: "contratos" },
  { label: "Reporte General", value: "general" },
];

const GenerarReportes = () => {
  const [tipoReporte, setTipoReporte] = useState<string>("");
  const [detalleReporte, setDetalleReporte] = useState<string>("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [reporteData, setReporteData] = useState<any>(null);


  // Actualiza el detalle cuando cambia el tipo de reporte
  const handleTipoReporteChange = (val: string) => {
    setTipoReporte(val);
    setDetalleReporte(""); // Reinicia el detalle seleccionado
  };

  const handleGenerarReporte = async () => {
    if (!tipoReporte || !detalleReporte) {
      alert("Seleccione un tipo de reporte y un detalle");
      return;
    }

    let data = null;

    try {
      if (tipoReporte === "contratos") {
        const response = await ClientAxios.get(
          `/reportes/contratos?estado=${detalleReporte || "todo"}`
        );
        data = response.data;
      } else if (tipoReporte === "seguros") {
        const response = await ClientAxios.get(
          `/reportes/seguros?estado=${detalleReporte || "todo"}`
        );
        data = response.data;
      } else if (tipoReporte === "reembolsos") {
        const response = await ClientAxios.get(
          `/reportes/reembolsos?estado=${detalleReporte || "todo"}`
        );
        data = response.data;
      } else if (tipoReporte === "general") {
        const response = await ClientAxios.get(`/reportes/general`);
        data = response.data;
      }
      setReporteData(data);
      setIsDialogOpen(true);
    } catch (error) {
      console.error("Error al generar el reporte:", error);
      alert("Error al generar el reporte");
    }
  };

  // Obtiene las opciones del segundo combo box según el tipo seleccionado
  const detallesReporte = tipoReporte ? detallesPorTipo[tipoReporte] : [];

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
              onChange={handleTipoReporteChange}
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
            disabled={!tipoReporte || !detalleReporte} // Deshabilita si falta alguno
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
                data={reporteData} // Nuevo prop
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