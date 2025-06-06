import ClientAxios from "@/config/axios";
import GenericSelect from "@/components/ui/select";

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

interface Cliente {
  id?: string;
  cedula?: string;
  celular: string;
  fechaNacimiento?: string;
  genero: string;
  estadoCivil: string;
  nombreCompleto: string;
  correo: string;
  contrasenia?: string;
  direccion: string;
}

const CrearClienteForm = () => {
  const navigate = useNavigate();
  const { clienteId } = useParams();
  console.log("ID del cliente:", clienteId);
  const isMobile = useBreakpointValue({ base: true, md: false });

  const [formData, setFormData] = useState<Cliente>({
    cedula: "",
    celular: "",
    fechaNacimiento: "",
    genero: "",
    estadoCivil: "",
    nombreCompleto: "",
    correo: "",
    contrasenia: "",
    direccion: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // ✅ Validaciones simples
    const camposObligatorios = [
      "cedula",
      "celular",
      "fechaNacimiento",
      "genero",
      "estadoCivil",
      "nombreCompleto",
      "correo",
      "contrasenia",
      "direccion",
    ];

    const camposVacios = camposObligatorios.filter(
      (campo) => !(formData[campo as keyof typeof formData]?.trim())
    );

    const validarCamposVaciosSinContrasenia = camposVacios.filter(
      (campo) => campo !== "contrasenia"
    );

    if (clienteId) {
      if (validarCamposVaciosSinContrasenia.length > 0) {
        alert("Por favor completa todos los campos obligatorios.");
        return;
      }
    } else {
      if (camposVacios.length > 0) {
        alert("Por favor completa todos los campos obligatorios.");
        return;
      }
    }

    // ✅ Validaciones adicionales (correo y celular)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const celularRegex = /^[0-9]{10}$/;

    if (!emailRegex.test(formData.correo)) {
      alert("El correo electrónico no es válido.");
      return;
    }

    if (!celularRegex.test(formData.celular)) {
      alert("El número de celular debe tener 10 dígitos.");
      return;
    }

    try {
      const payloadNuevoCliente = {
        cedula: formData.cedula,
        nombreCompleto: formData.nombreCompleto,
        celular: formData.celular,
        fechaNacimiento: formData.fechaNacimiento,
        direccion: formData.direccion,
        genero: formData.genero,
        estadoCivil: formData.estadoCivil,
        correo: formData.correo,
        contrasenia: formData.contrasenia,
      };

      if (clienteId) {
        const clienteEditado: Cliente = {
          ...payloadNuevoCliente,
          cedula: undefined,
          contrasenia: undefined, // No enviar la contraseña al editar
          fechaNacimiento: undefined, // No enviar la fecha de nacimiento al editar
        };
        // Actualizar cliente existente
        await ClientAxios.patch(`/clientes/${clienteId}`, clienteEditado);
      } else {
        // Crear nuevo cliente
        await ClientAxios.post("/clientes", payloadNuevoCliente);
      }

      navigate("/gestion-clientes");
    } catch (error) {
      console.error("Error:", error);
      alert("Hubo un problema al guardar el cliente.");
    }
  };

  // Si hay id, obtener datos del cliente
  useEffect(() => {
    if (clienteId) {
      console.log(clienteId);

      const fetchCliente = async () => {
        try {
          const { data } = await ClientAxios.get(`/clientes/${clienteId}`);
          console.log(data);

          setFormData({
            celular: data.celular || "",
            genero: data.genero || "",
            estadoCivil: data.estadoCivil || "",
            nombreCompleto: data.nombreCompleto || "",
            correo: data.usuario.correo || "",
            direccion: data.direccion || "",
            cedula: data.cedula || "",
            fechaNacimiento: data.fechaNacimiento || "",
            contrasenia: "", // No mostrar la contraseña por seguridad
          });
        } catch (error) {
          alert("No se pudo cargar el cliente.");
        }
      };
      fetchCliente();
    }
  }, [clienteId]);

  return (
    <Box p={4} maxW="1200px" mx="auto" bg="white" color="black">
      <Heading as="h1" size="xl" mb={6} textAlign="center">
        {clienteId ? "Editar Cliente" : "Crear Nuevo Cliente"}
      </Heading>

      <form onSubmit={handleSubmit}>
        <Flex direction={isMobile ? "column" : "row"} gap={6}>
          <Box flex={1}>
            <Stack>
              <Field.Root>
                <Field.Label>Número de Cédula</Field.Label>
                <Input
                  name="cedula"
                  placeholder="Ingrese cédula"
                  value={formData.cedula}
                  onChange={handleInputChange}
                  borderColor="#fbb6ce"
                  readOnly={!!clienteId} // Solo lectura si es edición
                />
              </Field.Root>
              <Field.Root>
                <Field.Label>Celular</Field.Label>
                <Input
                  name="celular"
                  placeholder="Ingrese celular"
                  value={formData.celular}
                  onChange={handleInputChange}
                  borderColor="#fbb6ce"
                />
              </Field.Root>
              <Field.Root>
                <Field.Label>Fecha de Nacimiento</Field.Label>
                <Input
                  name="fechaNacimiento"
                  placeholder="aaaa-mm-dd"
                  value={formData.fechaNacimiento}
                  onChange={(e) => {
                    let value = e.target.value.replace(/\D/g, ""); // solo dígitos
                    if (value.length > 4)
                      value = value.slice(0, 4) + "-" + value.slice(4);
                    if (value.length > 7)
                      value = value.slice(0, 7) + "-" + value.slice(7, 9);
                    setFormData({ ...formData, fechaNacimiento: value });
                  }}
                  maxLength={10}
                  borderColor="#fbb6ce"
                  readOnly={!!clienteId} // Solo lectura si es edición
                />
              </Field.Root>

              <Field.Root>
                <Field.Label>Género</Field.Label>
                <GenericSelect
                  items={[
                    { value: "Femenino", label: "Femenino" },
                    { value: "Masculino", label: "Masculino" },
                    { value: "Otro", label: "Otro" },
                  ]}
                  value={formData.genero}
                  onChange={(value) =>
                    setFormData({ ...formData, genero: value })
                  }
                  placeholder="Seleccionar género"
                />
              </Field.Root>

              <Field.Root>
                <Field.Label>Estado Civil</Field.Label>
                <GenericSelect
                  items={[
                    { value: "Soltero", label: "Soltero" },
                    { value: "Casado", label: "Casado" },
                    { value: "Divorciado", label: "Divorciado" },
                    { value: "Viudo", label: "Viudo" },
                  ]}
                  value={formData.estadoCivil}
                  onChange={(value) =>
                    setFormData({ ...formData, estadoCivil: value })
                  }
                  placeholder="Seleccionar estado civil"
                />
              </Field.Root>
            </Stack>
          </Box>

          <Box flex={1}>
            <Stack>
              <Field.Root>
                <Field.Label>Nombre</Field.Label>
                <Input
                  name="nombreCompleto"
                  placeholder="Ingrese nombre"
                  value={formData.nombreCompleto}
                  onChange={handleInputChange}
                  borderColor="#fbb6ce"
                />
              </Field.Root>
              <Field.Root>
                <Field.Label>Correo electrónico</Field.Label>
                <Input
                  name="correo"
                  placeholder="Ingrese correo"
                  value={formData.correo}
                  onChange={handleInputChange}
                  borderColor="#fbb6ce"
                />
              </Field.Root>
              <Field.Root>
                <Field.Label>Contraseña</Field.Label>
                <Input
                  name="contrasenia"
                  placeholder="Ingrese contraseña"
                  value={formData.contrasenia}
                  onChange={handleInputChange}
                  borderColor="#fbb6ce"
                />
              </Field.Root>
              <Field.Root>
                <Field.Label>Dirección</Field.Label>
                <Input
                  name="direccion"
                  placeholder="Ingrese dirección"
                  value={formData.direccion}
                  onChange={handleInputChange}
                  borderColor="#fbb6ce"
                />
              </Field.Root>
            </Stack>
          </Box>
        </Flex>

        <Flex mt={8} justify="center" gap={4}>

          <Button

            type="submit"

            bg="#fbb6ce"

            color="white"

            _hover={{ bg: "#f687b3" }}

            size="lg"

            width="200px"

          >

            Guardar

          </Button>

          <Button

            type="button"

            bg="gray.400"

            color="white"

            _hover={{ bg: "gray.500" }}

            size="lg"

            width="200px"

            onClick={() => navigate("/gestion-clientes")}

          >

            Cancelar

          </Button>

        </Flex>
      </form>
    </Box>
  );
};

export default CrearClienteForm;
