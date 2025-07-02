import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Image
} from "@react-pdf/renderer";
import kittyLogo from "@/assets/logo.png"; // Cambia el path según la ubicación real de tu imagen

const styles = StyleSheet.create({
  page: {
    padding: 20,
    fontSize: 10
  },
  header: {
    textAlign: "center",
    marginBottom: 10,
  },
  logo: {
    width: 60,
    height: 60,
    alignSelf: "center",
    marginBottom: 5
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
  data?: any;
}

const ReportePDF: React.FC<ReportePDFProps> = ({ tipoReporte, detalleReporte, data }) => {
  let contratosData: any[] = [];
  let segurosData: any[] = [];
  let reembolsosData: any[] = [];

  if (tipoReporte === "contratos" && Array.isArray(data)) {
    contratosData = data;
  } else if (tipoReporte === "seguros" && Array.isArray(data)) {
    segurosData = data;
  } else if (tipoReporte === "reembolsos" && Array.isArray(data)) {
    reembolsosData = data;
  } else if (tipoReporte === "general" && data) {
    contratosData = data.contratos || [];
    segurosData = data.seguros || [];
    reembolsosData = data.reembolsos || [];
  }

  return (
    <Document>
      <Page style={styles.page}>
        <View style={styles.header}>
          <Image src={kittyLogo} style={styles.logo} />
          <Text style={styles.title}>Reporte Generado - Kitty Seguros</Text>
        </View>
        
        <Text>Tipo de Reporte: {tipoReporte}</Text>
        <Text>Detalle: {detalleReporte}</Text>

        {/* CONTRATOS */}
        {(tipoReporte === "contratos" || tipoReporte === "general") && (
          <>
            <Text style={styles.sectionTitle}>Contratos</Text>
            <View style={styles.table}>
              <View style={styles.tableRow}>
                <Text style={[styles.tableColHeader, { width: "33%" }]}>Cliente</Text>
                <Text style={[styles.tableColHeader, { width: "33%" }]}>Seguro</Text>
                <Text style={[styles.tableColHeader, { width: "34%" }]}>Estado</Text>
              </View>
              {contratosData.map((item, idx) => (
                <View style={styles.tableRow} key={idx}>
                  <Text style={[styles.tableCol, { width: "33%" }]}>
                    {item.cliente?.nombreCompleto || item.cliente?.nombre || item.clienteNombre || ""}
                  </Text>
                  <Text style={[styles.tableCol, { width: "33%" }]}>
                    {item.seguro?.nombre || item.seguroNombre || ""}
                  </Text>
                  <Text style={[styles.tableCol, { width: "34%" }]}>
                    {item.estado || (item.pago ? "Pagado" : "Impago")}
                  </Text>
                </View>
              ))}
            </View>
          </>
        )}

        {/* SEGUROS */}
        {(tipoReporte === "seguros" || tipoReporte === "general") && (
          <>
            <Text style={styles.sectionTitle}>Seguros</Text>
            <View style={styles.table}>
              <View style={styles.tableRow}>
                <Text style={[styles.tableColHeader, { width: "30%" }]}>Nombre</Text>
                <Text style={[styles.tableColHeader, { width: "25%" }]}>Tipo</Text>
                <Text style={[styles.tableColHeader, { width: "25%" }]}>Tipo de Pago</Text>
                <Text style={[styles.tableColHeader, { width: "20%" }]}>Valor Cobertura</Text>
              </View>
              {segurosData.map((item, idx) => (
                <View style={styles.tableRow} key={item.id || idx}>
                  <Text style={[styles.tableCol, { width: "30%" }]}>{item.nombre}</Text>
                  <Text style={[styles.tableCol, { width: "25%" }]}>{item.tipoSeguro?.nombreTipoSeguro || "-"}</Text>
                  <Text style={[styles.tableCol, { width: "25%" }]}>{item.tipoPago}</Text>
                  <Text style={[styles.tableCol, { width: "20%" }]}>
                    {item.tipoSeguro?.nombreTipoSeguro === "Vida"
                      ? `$${item.valorCobertura}`
                      : item.tipoSeguro?.nombreTipoSeguro === "Salud"
                        ? `${item.valorCobertura}%`
                        : item.valorCobertura}
                  </Text>
                </View>
              ))}
            </View>
          </>
        )}

        {/* REEMBOLSOS */}
        {(tipoReporte === "reembolsos" || tipoReporte === "general") && (
          <>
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
                  <Text style={[styles.tableCol, { width: "25%" }]}>
                    {item.idClienteSeguro?.cliente?.nombreCompleto || item.cliente?.nombre || item.clienteNombre || ""}
                  </Text>
                  <Text style={[styles.tableCol, { width: "25%" }]}>
                    {item.idClienteSeguro?.seguro?.nombre || item.seguro?.nombre || item.seguroNombre || ""}
                  </Text>
                  <Text style={[styles.tableCol, { width: "25%" }]}>
                    ${item.monto || ""}
                  </Text>
                  <Text style={[styles.tableCol, { width: "25%" }]}>
                    {item.estado}
                  </Text>
                </View>
              ))}
            </View>
          </>
        )}

      </Page>
    </Document>
  );
};

export default ReportePDF;
