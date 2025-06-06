import GenericCheckbox from "@/components/ui/checkbox";
import GenericSelect from "@/components/ui/select";
import ClientAxios from "@/config/axios";
import {
  Box,
  Button,
  Field,
  Flex,
  Heading,
  Input,
  Stack,
  useBreakpointValue,
} from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

interface SeguroFormData {
  nombre: string;
  tipoPago: string;
  valoraPagar: number;
  tipoSeguro: string;
  coberturas: string[];
  beneficios: string[];
}

interface TipoSeguro {
  id: string;
  nombre: string;
  coberturas: Cobertura[];
  beneficios: Beneficio[];
}

interface Cobertura {
  id: string;
  nombre: string;
  descripcion: string;
}

interface Beneficio {
  id: string;
  nombre: string;
  descripcion: string;
}

const CrearSeguroFormScreen = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState<SeguroFormData>({
    nombre: "",
    tipoPago: "Anual",
    valoraPagar: 0,
    tipoSeguro: "",
    coberturas: [],
    beneficios: [],
  });

  const [tiposSeguro, setTiposSeguro] = useState<TipoSeguro[]>([]);
  const [coberturas, setCoberturas] = useState<Cobertura[]>([]);
  const [beneficios, setBeneficios] = useState<Beneficio[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Nuevo estado para almacenar tipos de seguro completos
  const [tiposSeguroCompletos, setTiposSeguroCompletos] = useState<
    TipoSeguro[]
  >([]);

  const isMobile = useBreakpointValue({ base: true, md: false });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const { data } = await ClientAxios.get("/tipo-seguro");

        // 1. Guardar datos en tiposSeguroCompletos
        setTiposSeguroCompletos(data); // ESTA LÍNEA FALTABA

        // 2. Depuración: Verificar estructura de datos
        console.log("Datos recibidos de /tipo-seguro:", data);

        if (data.length > 0) {
          const primerId = data[0].id;
          setFormData((prev) => ({
            ...prev,
            tipoSeguro: primerId,
            // // Inicializar con coberturas/beneficios del primer tipo
            // coberturas: [],
            // beneficios: [],
          }));

          // 3. Actualizar listas con el primer tipo
        setCoberturas(data[0].coberturas || []);
        setBeneficios(data[0].beneficios || []);
        }
        // const coberturasAsociadas = data
        //   .flatMap((tipo: TipoSeguro) => tipo.coberturas)
        //   .filter((cobertura: Cobertura) => cobertura.id);
        // setCoberturas(coberturasAsociadas);
        // const beneficiosAsociados = data
        //   .flatMap((tipo: TipoSeguro) => tipo.beneficios)
        //   .filter((beneficio: Beneficio) => beneficio.id);
        // setBeneficios(beneficiosAsociados);
      } catch (err: any) {
        console.error("Error detallado:", err);
        setError("Error al cargar los datos iniciales");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Actualizar coberturas/beneficios al cambiar tipo de seguro
  useEffect(() => {
    if (formData.tipoSeguro && tiposSeguroCompletos.length > 0) {
      const tipoSeleccionado = tiposSeguroCompletos.find(
        (t) => t.id === formData.tipoSeguro
      );

      if (tipoSeleccionado) {
        setCoberturas(tipoSeleccionado.coberturas);
        setBeneficios(tipoSeleccionado.beneficios);

        // Resetear selecciones al cambiar tipo
        setFormData((prev) => ({
          ...prev,
          coberturas: [],
          beneficios: [],
        }));
      }
    }
  }, [formData.tipoSeguro, tiposSeguroCompletos]);

  // Cambiar handler para actualizar tipoSeguro
  const handleTipoSeguroChange = (value: string) => {
    setFormData((prev) => ({ ...prev, tipoSeguro: value }));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === "valoraPagar" ? parseFloat(value) || 0 : value,
    });
  };

  const handleCheckboxChange = (
    type: "coberturas" | "beneficios",
    id: string,
    isChecked: boolean
  ) => {
    setFormData((prev) => {
      const currentItems = prev[type];
      const newItems = isChecked
        ? [...currentItems, id]
        : currentItems.filter((item) => item !== id);
      return { ...prev, [type]: newItems };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/gestion-admin");
    setError(null);
    setLoading(true);

    try {
      if (!formData.nombre.trim()) {
        setError("El nombre del seguro es requerido");
        return;
      }
      if (formData.valoraPagar <= 0) {
        setError("El valor a pagar debe ser mayor a cero");
        return;
      }
      if (!formData.tipoSeguro) {
        setError("Debe seleccionar un tipo de seguro");
        return;
      }
      const response = await ClientAxios.post("/seguros", formData);
      if (response.status === 201) {
        setFormData({
          nombre: "",
          tipoPago: "Anual",
          valoraPagar: 0,
          tipoSeguro: tiposSeguro[0]?.id || "",
          coberturas: [],
          beneficios: [],
        });
        alert("Seguro creado exitosamente!");
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "Error al crear el seguro");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box p={4} maxW="1200px" mx="auto" bg="white" color="black">
      <Heading as="h1" size="xl" mb={6} textAlign="center">
        Crear Nuevo Seguro
      </Heading>
      {error && (
        <Box color="red.500" mb={4} textAlign="center">
          {error}
        </Box>
      )}
      <form onSubmit={handleSubmit}>
        <Flex
          direction={isMobile ? "column" : "row"}
          gap={6}
          align="flex-start"
        >
          <Box flex={1} w="100%">
            <Stack margin={4}>
              <Field.Root>
                <Field.Label>Nombre del Seguro</Field.Label>
                <Input
                  bg="pink.100"
                  borderColor="#fbb6ce"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleInputChange}
                  placeholder="Ej: Seguro de Vida Familiar"
                />
              </Field.Root>
              <Field.Root>
                <Field.Label>Tipo de Pago</Field.Label>
                <GenericSelect
                  items={[
                    { value: "Anual", label: "Anual" },
                    { value: "Mensual", label: "Mensual" },
                  ]}
                  value={formData.tipoPago}
                  onChange={(value) =>
                    setFormData({ ...formData, tipoPago: value })
                  }
                  placeholder="Seleccione tipo de pago"
                />
              </Field.Root>
              <Field.Root>
                <Field.Label>Valor a Pagar</Field.Label>
                <Input
                  bg="pink.100"
                  borderColor="#fbb6ce"
                  type="number"
                  name="valoraPagar"
                  value={formData.valoraPagar}
                  onChange={handleInputChange}
                  min="0"
                  step="0.01"
                />
              </Field.Root>
              <Field.Root>
                <Field.Label>Tipo de Seguro</Field.Label>
                <GenericSelect
                  items={tiposSeguroCompletos.map((tipo) => ({
                    value: tipo.id,
                    label: tipo.nombre,
                  }))}
                  value={formData.tipoSeguro}
                  onChange={handleTipoSeguroChange} // Usar nuevo handler
                  placeholder="Seleccione tipo de seguro"
                />
              </Field.Root>
            </Stack>
          </Box>

          <Box flex={1} w="100%">
            <Stack margin={6}>
              <Box
                border="1px solid #fbb6ce"
                borderRadius="xl"
                p={4}
                bg="pink.100"
              >
                <Heading size="md" mb={4}>
                  Coberturas
                </Heading>
                <Box maxH="300px" overflowY="auto" p={2}>
                  <Stack margin={3}>
                    {coberturas.map((cobertura) => (
                      <GenericCheckbox
                        key={cobertura.id}
                        id={`cobertura-${cobertura.id}`}
                        name="coberturas"
                        value={cobertura.id}
                        label={cobertura.nombre}
                        isChecked={formData.coberturas.includes(cobertura.id)}
                        onChange={(checked: any) =>
                          handleCheckboxChange(
                            "coberturas",
                            cobertura.id,
                            checked
                          )
                        }
                        description={cobertura.descripcion}
                      />
                    ))}
                  </Stack>
                </Box>
              </Box>
              <Box
                border="1px solid #fbb6ce"
                borderRadius="xl"
                p={4}
                bg="pink.100"
              >
                <Heading size="md" mb={4}>
                  Beneficios
                </Heading>
                <Box maxH="300px" overflowY="auto" p={2}>
                  <Stack margin={3}>
                    {beneficios.map((beneficio) => (
                      <GenericCheckbox
                        key={beneficio.id}
                        id={`beneficio-${beneficio.id}`}
                        name="beneficios"
                        value={beneficio.id}
                        label={beneficio.nombre}
                        isChecked={formData.beneficios.includes(beneficio.id)}
                        onChange={(checked: any) =>
                          handleCheckboxChange(
                            "beneficios",
                            beneficio.id,
                            checked
                          )
                        }
                        description={beneficio.descripcion}
                      />
                    ))}
                  </Stack>
                </Box>
              </Box>
            </Stack>
          </Box>
        </Flex>
        <Box mt={8} textAlign="center">
          <Button
            type="submit"
            bg="pink.400"
            color="white"
            _hover={{ bg: "pink.500" }}
            size="lg"
            loading={loading}
            loadingText="Guardando..."
          >
            Guardar Seguro
          </Button>
        </Box>
      </form>
    </Box>
  );
};

export default CrearSeguroFormScreen;
