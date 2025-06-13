import { Document, Page, StyleSheet, Text, View, Image } from "@react-pdf/renderer";
import logo from "@/assets/logo.png"; // Asegúrate que esté accesible vía bundler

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
  firma: boolean | string | null;
}

const ContratoPDF = ({ seguro }: { seguro: SeguroCliente }) => {
  const {
    seguro: datosSeguro,
    fechaInicioContrato,
    fechaFinContrato,
    duracion,
  } = seguro;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Image src={logo} style={styles.logo} />
          <Text style={styles.company}>Kitty Seguros S.A.</Text>
          <Text style={styles.title}>Contrato de Seguro</Text>
        </View>

        <View style={styles.section}>
          <Text>
            Este contrato es celebrado entre el cliente y Kitty Seguros S.A., representado
            en esta página por su mascota institucional Hello Kitty.
          </Text>
          <Text>
            Seguro contratado: {datosSeguro?.nombre || "N/A"}
            {"\n"}Tipo de pago: {datosSeguro?.tipoPago || "N/A"}
            {"\n"}Valor mensual a pagar: ${datosSeguro?.valorPagar?.toFixed(2) || "0.00"}
            {"\n"}Inicio de vigencia: {fechaInicioContrato || "N/A"}
            {"\n"}Fin de vigencia: {fechaFinContrato || "N/A"}
            {"\n"}Duración estimada: {duracion || "0"} meses
          </Text>
        </View>

        <View style={styles.section}>
          <Text>
            Kitty Seguros se compromete a brindar una cobertura dulce, confiable y de calidad. El asegurado
            se compromete a mantener el pago mensual al día para conservar todos los beneficios.
          </Text>
          <Text>
            En caso de consultas, reclamaciones o solicitudes de reembolso, el cliente podrá comunicarse con
            nuestra sucursal o plataforma digital.
          </Text>
        </View>

        <View style={styles.signatureContainer}>
          <Text style={styles.signatureLabel}>Firma del Cliente</Text>
          <View style={styles.signatureLine} />
        </View>

        <View style={styles.footer}>
          <Text>Gracias por confiar en Kitty Seguros. Tu tranquilidad es nuestra prioridad.</Text>
        </View>
      </Page>
    </Document>
  );
};

export default ContratoPDF;

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 12,
    fontFamily: "Helvetica",
    lineHeight: 1.6,
    border: "4px solid #fbb6ce",
  },
  header: {
    textAlign: "center",
    marginBottom: 20,
  },
  logo: {
    width: 80,
    height: 80,
    marginBottom: 5,
    alignSelf: "center",
  },
  company: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#d63384",
    marginBottom: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    textDecoration: "underline",
  },
  section: {
    marginBottom: 15,
  },
  signatureContainer: {
    marginTop: 40,
    textAlign: "center",
  },
  signatureLabel: {
    marginBottom: 10,
  },
  signatureLine: {
    borderTop: "1px solid black",
    width: "60%",
    marginHorizontal: "auto",
    alignSelf: "center",
    marginTop: 5,
  },
  footer: {
    position: "absolute",
    bottom: 30,
    fontSize: 10,
    textAlign: "center",
    width: "100%",
    color: "gray",
  },
});
