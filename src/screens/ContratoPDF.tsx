import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";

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

const ContratoPDF = ({ seguro }: { seguro: SeguroCliente }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.section}>
        <Text style={styles.title}>Contrato de Seguro</Text>
        <Text>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
          {"\n\n"}
          Este contrato es entre el cliente y la aseguradora{" "}
          {seguro.seguro.nombre}, con tipo de pago: {seguro.seguro.tipoPago} y
          valor a pagar: ${seguro.seguro.valorPagar}.{"\n\n"}
          Fecha de inicio del contrato: {seguro.fechaInicioContrato}.{"\n"}
          Fecha de finalización del contrato: {seguro.fechaFinContrato}.{"\n"}
          Duración estimada: {seguro.duracion} meses.
        </Text>
      </View>
      <View style={styles.firma}>
        <Text>Firma del Cliente</Text>
      </View>
    </Page>
  </Document>
);

export default ContratoPDF;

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
