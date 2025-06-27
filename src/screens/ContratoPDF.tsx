import { Document, Image, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import logo from "@/assets/logo.png";
interface Cliente {
  nombreCompleto: string;
  usuario: { correo: string };
  celular: string;
  cedula: string;
}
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
  firma?: string | null;
  seguro: {
    id: string;
    nombre: string;
    tipoPago: string;
    valoraPagar: number;
    duracion: string;
  };
}

// Props SIMPLIFICADOS: SIEMPRE recibe ambos
interface ContratoPDFProps {
  seguro: SeguroCliente;
  cliente?: Cliente;
}

// Componente
const ContratoPDF = ({ seguro, cliente }: ContratoPDFProps) => {
  const firmaSrc = seguro.firma?.startsWith("data:image")
    ? seguro.firma
    : `data:image/png;base64,${seguro.firma}`;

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
            Nombre del cliente: {cliente?.nombreCompleto}
            {"\n"}Correo: {cliente?.usuario.correo}
            {"\n"}Cedula: {cliente?.cedula}
          </Text>
          <Text>
            Seguro contratado: {seguro.seguro.nombre}
            {"\n"}Tipo de pago: {seguro.seguro.tipoPago}
            {"\n"}Valor mensual a pagar: ${seguro.seguro.valoraPagar}
            {"\n"}Inicio de vigencia: {seguro.fechaInicioContrato}
            {"\n"}Fin de vigencia: {seguro.fechaFinContrato}
            {"\n"}Duración estimada: {seguro.seguro.duracion}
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
          {/* Mostrar imagen de la firma si existe */}
          {seguro.firma && (
            <Image
              src={firmaSrc}
              style={{ width: 120, height: 60, alignSelf: "center", marginBottom: 5 }}
            />
          )}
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
  title: {
    fontSize: 18,
    fontWeight: "bold",
    textDecoration: "underline",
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
  firma: {
    marginTop: 50,
    borderTop: "1px solid black",
    width: "200px",
    textAlign: "center",
    alignSelf: "center",
    paddingTop: 5,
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
