import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet
} from "@react-pdf/renderer";

// Estilos básicos
const styles = StyleSheet.create({
  page: {
    padding: 20,
    fontSize: 10
  },
  title: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 10
  },
  sectionTitle: {
    fontSize: 12,
    marginTop: 10,
    marginBottom: 5,
    textDecoration: "underline"
  },
  table: {
    width: "auto",
    borderStyle: "solid",
    borderWidth: 1,
    borderRightWidth: 0,
    borderBottomWidth: 0
  },
  tableRow: {
    flexDirection: "row"
  },
  tableColHeader: {
    borderStyle: "solid",
    borderBottomWidth: 1,
    borderRightWidth: 1,
    padding: 2,
    backgroundColor: "#fbb6ce",
    fontWeight: "bold"
  },
  tableCol: {
    borderStyle: "solid",
    borderBottomWidth: 1,
    borderRightWidth: 1,
    padding: 2
  }
});

interface ReportePDFProps {
  tipoReporte: string;
  detalleReporte: string;
}

// Puedes reemplazar los datos estáticos por los que vengan de tu backend
const contratosData = [
  { cliente: "Juan Perez", seguro: "Seguro Vida", estado: "Activo" },
  { cliente: "Maria Gomez", seguro: "Seguro Auto", estado: "Inactivo" }
];

const segurosData = [
  { nombre: "Seguro Vida", tipo: "Anual", estado: "Activo" },
  { nombre: "Seguro Auto", tipo: "Mensual", estado: "Inactivo" }
];

const reembolsosData = [
  { cliente: "Juan Perez", seguro: "Seguro Vida", monto: "$100", estado: "Aceptado" },
  { cliente: "Maria Gomez", seguro: "Seguro Auto", monto: "$200", estado: "Pendiente" }
];

const ReportePDF: React.FC<ReportePDFProps> = ({ tipoReporte, detalleReporte }) => {
  return (
    <Document>
      <Page style={styles.page}>
        <Text style={styles.title}>Reporte Generado</Text>
        <Text>Tipo de Reporte: {tipoReporte}</Text>
        <Text>Detalle: {detalleReporte}</Text>

        {/* CONTRATOS */}
        <Text style={styles.sectionTitle}>Contratos</Text>
        <View style={styles.table}>
          <View style={styles.tableRow}>
            <Text style={[styles.tableColHeader, { width: "33%" }]}>Cliente</Text>
            <Text style={[styles.tableColHeader, { width: "33%" }]}>Seguro</Text>
            <Text style={[styles.tableColHeader, { width: "34%" }]}>Estado</Text>
          </View>
          {contratosData.map((item, idx) => (
            <View style={styles.tableRow} key={idx}>
              <Text style={[styles.tableCol, { width: "33%" }]}>{item.cliente}</Text>
              <Text style={[styles.tableCol, { width: "33%" }]}>{item.seguro}</Text>
              <Text style={[styles.tableCol, { width: "34%" }]}>{item.estado}</Text>
            </View>
          ))}
        </View>

        {/* SEGUROS */}
        <Text style={styles.sectionTitle}>Seguros</Text>
        <View style={styles.table}>
          <View style={styles.tableRow}>
            <Text style={[styles.tableColHeader, { width: "33%" }]}>Nombre</Text>
            <Text style={[styles.tableColHeader, { width: "33%" }]}>Tipo</Text>
            <Text style={[styles.tableColHeader, { width: "34%" }]}>Estado</Text>
          </View>
          {segurosData.map((item, idx) => (
            <View style={styles.tableRow} key={idx}>
              <Text style={[styles.tableCol, { width: "33%" }]}>{item.nombre}</Text>
              <Text style={[styles.tableCol, { width: "33%" }]}>{item.tipo}</Text>
              <Text style={[styles.tableCol, { width: "34%" }]}>{item.estado}</Text>
            </View>
          ))}
        </View>

        {/* REEMBOLSOS */}
        <Text style={styles.sectionTitle}>Reembolsos</Text>
        <View style={styles.table}>
          <View style={styles.tableRow}>
            <Text style={[styles.tableColHeader, { width: "25%" }]}>Cliente</Text>
            <Text style={[styles.tableColHeader, { width: "25%" }]}>Seguro</Text>
            <Text style={[styles.tableColHeader, { width: "25%" }]}>Monto</Text>
            <Text style={[styles.tableColHeader, { width: "25%" }]}>Estado</Text>
          </View>
          {reembolsosData.map((item, idx) => (
            <View style={styles.tableRow} key={idx}>
              <Text style={[styles.tableCol, { width: "25%" }]}>{item.cliente}</Text>
              <Text style={[styles.tableCol, { width: "25%" }]}>{item.seguro}</Text>
              <Text style={[styles.tableCol, { width: "25%" }]}>{item.monto}</Text>
              <Text style={[styles.tableCol, { width: "25%" }]}>{item.estado}</Text>
            </View>
          ))}
        </View>
      </Page>
    </Document>
  );
};

export default ReportePDF;
