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
import { useNavigate, useParams } from "react-router-dom";

interface SeguroFormData {
  nombre: string;
  tipoPago: string;
  valoraPagar: number;
  tipoSeguro: string;
  coberturas: string[];
  beneficios: string[];
  duracion: string;
  valorCobertura: number;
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
  const { seguroId } = useParams();

  const [formData, setFormData] = useState<SeguroFormData>({
    nombre: "",
    tipoPago: "Anual",
    valoraPagar: 0,
    tipoSeguro: "",
    coberturas: [],
    beneficios: [],
    duracion: "",
    valorCobertura: 0,
  });

  const [tiposSeguro] = useState<TipoSeguro[]>([]);
  const [coberturas, setCoberturas] = useState<Cobertura[]>([]);
  const [beneficios, setBeneficios] = useState<Beneficio[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Nuevo estado para almacenar tipos de seguro completos
  const [tiposSeguroCompletos, setTiposSeguroCompletos] = useState<
    TipoSeguro[]
  >([]);
  // Nuevo estado para saber si es edición
  const [isEdit, setIsEdit] = useState(false);

  const isMobile = useBreakpointValue({ base: true, md: false });

  const getDynamicLabel = () => {
    const tipo = tiposSeguroCompletos.find((t) => t.id === formData.tipoSeguro);
    if (!tipo) return "";
    if (tipo.nombre.toLowerCase() === "vida") return "Suma Asegurada";
    if (tipo.nombre.toLowerCase() === "salud") return "Porcentaje Cobertura";
    return "Valor";
  };

  const getDynamicSymbol = () => {
    const tipo = tiposSeguroCompletos.find((t) => t.id === formData.tipoSeguro);
    if (!tipo) return "";
    if (tipo.nombre.toLowerCase() === "vida") return "$";
    if (tipo.nombre.toLowerCase() === "salud") return "%";
    return "";
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const { data } = await ClientAxios.get("/tipo-seguro");

        // Mapear los datos para que los nombres sean consistentes
        const tiposMapeados = data.map((tipo: any) => ({
          id: tipo.id,
          nombre: tipo.nombreTipoSeguro || tipo.nombre, // Asegura compatibilidad
          coberturas: (tipo.coberturas || []).map((c: any) => ({
            id: c.id,
            nombre: c.nombreCobertura || c.nombre,
            descripcion: c.descripcion || "",
          })),
          beneficios: (tipo.beneficios || []).map((b: any) => ({
            id: b.id,
            nombre: b.nombreBeneficio || b.nombre,
            descripcion: b.descripcion || "",
          })),
        }));

        setTiposSeguroCompletos(tiposMapeados);

        if (tiposMapeados.length > 0) {
          const primerId = tiposMapeados[0].id;
          setFormData((prev) => ({
            ...prev,
            tipoSeguro: primerId,
          }));
          setCoberturas(tiposMapeados[0].coberturas || []);
          setBeneficios(tiposMapeados[0].beneficios || []);
        }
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

  useEffect(() => {
    if (formData.tipoSeguro && tiposSeguroCompletos.length > 0) {
      const tipoSeleccionado = tiposSeguroCompletos.find(
        (t) => t.id === formData.tipoSeguro
      );
      if (tipoSeleccionado) {
        setCoberturas(tipoSeleccionado.coberturas);
        setBeneficios(tipoSeleccionado.beneficios);

        // Duración depende del nombre del tipo de seguro
        let duracion = "";
        if (tipoSeleccionado.nombre.toLowerCase() === "vida") {
          duracion = "3 años";
        } else if (tipoSeleccionado.nombre.toLowerCase() === "salud") {
          duracion = "1 año";
        }
        setFormData((prev) => ({
          ...prev,
          coberturas: isEdit ? prev.coberturas : [],
          beneficios: isEdit ? prev.beneficios : [],
          duracion,
        }));
      }
    }
  }, [formData.tipoSeguro, tiposSeguroCompletos, isEdit]);

  // Actualizar coberturas/beneficios al cambiar tipo de seguro
  useEffect(() => {
    if (formData.tipoSeguro && tiposSeguroCompletos.length > 0) {
      const tipoSeleccionado = tiposSeguroCompletos.find(
        (t) => t.id === formData.tipoSeguro
      );

      if (tipoSeleccionado) {
        setCoberturas(tipoSeleccionado.coberturas);
        setBeneficios(tipoSeleccionado.beneficios);

        // Solo resetea si NO estamos en modo edición
        if (!isEdit) {
          setFormData((prev) => ({
            ...prev,
            coberturas: [],
            beneficios: [],
          }));
        }
      }
    }
  }, [formData.tipoSeguro, tiposSeguroCompletos, isEdit]);

  // Al cargar seguro en edición, también setea la duración
  useEffect(() => {
    if (seguroId) {
      setIsEdit(true);
      const fetchSeguro = async () => {
        setLoading(true);
        try {
          const { data } = await ClientAxios.get(`/seguros/${seguroId}`);
          setFormData({
            nombre: data.nombre,
            tipoPago: data.tipoPago,
            valoraPagar: data.valoraPagar,
            tipoSeguro: data.tipoSeguro.id,
            coberturas: data.coberturas.map((c: any) => c.id),
            beneficios: data.beneficios.map((b: any) => b.id),
            duracion: data.duracion,
            valorCobertura: data.valorCobertura,
          });
        } catch (err: any) {
          setError("Error al cargar el seguro");
        } finally {
          setLoading(false);
        }
      };
      fetchSeguro();
    }
    // eslint-disable-next-line
  }, [seguroId]);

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
      if (formData.coberturas.length === 0) {
        setError("Debe seleccionar al menos una cobertura");
        return;
      }

      if (formData.beneficios.length === 0) {
        setError("Debe seleccionar al menos un beneficio");
        return;
      }
      const tipo = tiposSeguroCompletos.find(
        (t) => t.id === formData.tipoSeguro
      );

      if (
        tipo &&
        tipo.nombre.toLowerCase() === "vida" &&
        formData.valorCobertura <= 0
      ) {
        setError("La suma asegurada debe ser mayor a cero");
        return;
      }

      if (
        tipo &&
        tipo.nombre.toLowerCase() === "salud" &&
        (formData.valorCobertura <= 0 || formData.valorCobertura > 100)
      ) {
        setError("El porcentaje de cobertura debe ser entre 1 y 100");
        return;
      }
      if (isEdit) {
        // Llama a tu servicio de editar
        await ClientAxios.patch(`/seguros/${seguroId}`, formData);
        alert("Seguro actualizado exitosamente!");
      } else {
        // ...existing create logic...
        const response = await ClientAxios.post("/seguros/crear", formData);
        if (response.status === 201) {
          alert("Seguro creado exitosamente!");
          if (response.status === 201) {
            setFormData({
              nombre: "",
              tipoPago: "Anual",
              valoraPagar: 0,
              tipoSeguro: tiposSeguro[0]?.id || "",
              coberturas: [],
              beneficios: [],
              duracion: "12",
              valorCobertura: 0,
            });
          }
        }
      }

      navigate("/gestion-seguros");
    } catch (err: any) {
      setError(err.response?.data?.message || "Error al crear el seguro");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (seguroId) {
      setIsEdit(true);
      // Llama a tu servicio para obtener el seguro por id
      const fetchSeguro = async () => {
        setLoading(true);
        try {
          const { data } = await ClientAxios.get(`/seguros/${seguroId}`);
          setFormData({
            nombre: data.nombre,
            tipoPago: data.tipoPago,
            valoraPagar: data.valoraPagar,
            tipoSeguro: data.tipoSeguro.id, // O el campo correcto
            coberturas: data.coberturas.map((c: any) => c.id),
            beneficios: data.beneficios.map((b: any) => b.id),
            duracion: data.duracion,
            valorCobertura: data.valorCobertura,
          });
        } catch (err: any) {
          setError("Error al cargar el seguro");
        } finally {
          setLoading(false);
        }
      };
      fetchSeguro();
    }
  }, [seguroId]);

  return (
    <Box p={4} maxW="1200px" mx="auto" bg="white" color="black">
      <Heading as="h1" size="xl" mb={6} textAlign="center">
        {seguroId ? "Editar Seguro" : "Crear Seguro"}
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
                <Field.Label>Monto de la Cuota</Field.Label>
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
                {isEdit ? (
                  <Input
                    bg="pink.100"
                    borderColor="#fbb6ce"
                    value={
                      tiposSeguroCompletos.find(
                        (t) => t.id === formData.tipoSeguro
                      )?.nombre || ""
                    }
                    readOnly
                    disabled
                  />
                ) : (
                  <GenericSelect
                    items={tiposSeguroCompletos.map((tipo) => ({
                      value: tipo.id,
                      label: tipo.nombre,
                    }))}
                    value={formData.tipoSeguro}
                    onChange={handleTipoSeguroChange}
                    placeholder="Seleccione tipo de seguro"
                  />
                )}
              </Field.Root>
              <Field.Root>
                <Field.Label>Duración</Field.Label>
                <Input
                  bg="pink.100"
                  borderColor="#fbb6ce"
                  name="duracion"
                  value={formData.duracion}
                  readOnly
                  disabled
                  placeholder="Duración"
                />
              </Field.Root>
              <Field.Root>
                <Field.Label>{getDynamicLabel()}</Field.Label>
                <Flex align="center">
                  {getDynamicSymbol() === "$" && (
                    <Box mr={2} fontWeight="bold">
                      $
                    </Box>
                  )}
                  <Input
                    type="number"
                    name="sumaAseguradaOPorcentaje"
                    value={formData.valorCobertura}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        valorCobertura:
                          e.target.value === ""
                            ? 0
                            : parseFloat(e.target.value),
                      })
                    }
                    min="0"
                    step="0.01"
                    placeholder={getDynamicLabel()}
                  />
                  {getDynamicSymbol() === "%" && (
                    <Box ml={2} fontWeight="bold">
                      %
                    </Box>
                  )}
                </Flex>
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
        <Flex mt={8} justify="center" gap={4}>
          <Button
            type="submit"
            bg="pink.400"
            color="white"
            _hover={{ bg: "pink.500" }}
            size="lg"
            loading={loading}
            loadingText={isEdit ? "Actualizando..." : "Creando..."}
          >
            {isEdit ? "Actualizar Seguro" : "Guardar Seguro"}
          </Button>

          <Button
            type="button"
            bg="gray.400"
            color="white"
            _hover={{ bg: "gray.500" }}
            size="lg"
            onClick={() => navigate("/gestion-seguros")}
          >
            Cancelar
          </Button>
        </Flex>
      </form>
    </Box>
  );
};

export default CrearSeguroFormScreen;
