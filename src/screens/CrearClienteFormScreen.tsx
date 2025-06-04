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
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const CrearClienteForm = () => {
  const navigate = useNavigate();
  const isMobile = useBreakpointValue({ base: true, md: false });

  const [formData, setFormData] = useState({
    cedula: "",
    celular: "",
    fechaNacimiento: "",
    genero: "",
    estadoCivil: "",
    nombre: "",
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
    console.log("Datos enviados:", formData);
    // Aquí iría la llamada a la API para guardar el cliente
    navigate("/clientes");
  };

  return (
    <Box p={4} maxW="1200px" mx="auto" bg="white" color="black">
      <Heading as="h1" size="xl" mb={6} textAlign="center">
        Crear Nuevo Cliente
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
                  placeholder="dd/mm/año"
                  value={formData.fechaNacimiento}
                  onChange={handleInputChange}
                  borderColor="#fbb6ce"
                />
              </Field.Root>
              <Field.Root>
                <Field.Label>Genero</Field.Label>
                <Input
                  name="genero"
                  placeholder="Seleccionar"
                  value={formData.genero}
                  onChange={handleInputChange}
                  borderColor="#fbb6ce"
                />
              </Field.Root>
              <Field.Root>
                <Field.Label>Estado Civil</Field.Label>
                <Input
                  name="estadoCivil"
                  placeholder="Seleccionar"
                  value={formData.estadoCivil}
                  onChange={handleInputChange}
                  borderColor="#fbb6ce"
                />
              </Field.Root>
            </Stack>
          </Box>

          <Box flex={1}>
            <Stack>
              <Field.Root>
                <Field.Label>Nombre</Field.Label>
                <Input
                  name="nombre"
                  placeholder="Ingrese nombre"
                  value={formData.nombre}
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

        <Box mt={8} textAlign="center">
          <Button
            type="submit"
            bg="#fbb6ce"
            color="white"
            _hover={{ bg: "#f687b3" }}
          >
            Guardar
          </Button>
        </Box>
      </form>
    </Box>
  );
};

export default CrearClienteForm;
