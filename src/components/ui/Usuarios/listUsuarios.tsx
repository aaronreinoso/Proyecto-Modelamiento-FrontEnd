import { Colors } from "@/theme/Colors";
import {
  Alert,
  Box,
  Button,
  Field,
  Fieldset,
  Flex,
  Heading,
  Input,
  NativeSelect,
  Stack,
  Table,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";

import ClientAxios from "@/config/axios";
import GenericDialog from "../dialog";

interface Usuario {
  id: string;
  correo: string;
  contrasenia?: string;
  rol: string;
  isActive: boolean;
}

interface Role {
  id: string;
  nombreRol: string;
}

interface ListRolesProps {
  items: Role[];
}

interface ListUsuariosProps {
  items: Usuario[];
}

const ListUsuarios = ({ items }: ListUsuariosProps) => {
  const [usuarios, setUsuarios] = useState<Usuario[]>(items);
  const [openModalForm, setOpenModalForm] = useState(false);
  const [roles, setRoles] = useState<Role[]>([]);

  const [usuarioDataForm, setUsuarioDataForm] = useState({
    correo: "",
    contrasenia: "",
    idRol: "",
  });

  const handleObtenerRoles = async () => {
    try {
      const { status, data } = await ClientAxios.get("/roles");
      if (status === 200) {
        // Aquí podrías manejar los roles obtenidos, por ejemplo, guardarlos en un estado
        setRoles(data);
        setUsuarioDataForm((prev) => ({
          ...prev,
          idRol: data[0]?.id || "", // Asignar el primer rol por defecto
        }));
      }
    } catch (error) {
      console.error("Error al obtener roles:", error);
    }
  };

  const switchEstadoActivo = async (id: string) => {
    try {
      const { status, data } = await ClientAxios.patch(
        `/usuarios/switch-estado/${id}`
      );

      console.log("🚀 ~ switchEstadoActivo ~ data:", data);
      if (status === 200) {
        // Actualizar el estado local del usuario
        setUsuarios(
          usuarios.map((user) =>
            user.id === id ? { ...user, isActive: data.isActive } : user
          )
        );
      }
    } catch (error) {
      console.error("Error al cambiar el estado del usuario:", error);
    }
  };

  const handleCrearUsuario = async () => {
    try {
      console.log("Datos del formulario:", usuarioDataForm);
      const { status, data } = await ClientAxios.post(
        "/usuarios",
        usuarioDataForm
      );
      console.log("🚀 ~ handleCrearUsuario ~ status:", status);
      if (status === 201) {
        // Agregar el nuevo usuario a la lista
        const nombreRol =
          roles.find((role) => role.id === usuarioDataForm.idRol)?.nombreRol ||
          "Desconocido";
        setUsuarios((prev) => [...prev, { ...data, rol: nombreRol }]);
        setOpenModalForm(false); // Cerrar el modal después de crear el usuario
        setUsuarioDataForm({
          correo: "",
          contrasenia: "",
          idRol: roles[0]?.id || "", // Resetear al primer rol por defecto
        });
      } else {
        alert("Error al crear el usuario. Por favor, inténtalo de nuevo.");
      }
    } catch (error: any) {
      console.error("Error al crear el usuario:", error);
      alert(`Error al crear el usuario. ${error?.response?.data?.message}`);
    }
  };

  useEffect(() => {
    setUsuarios(items);
    handleObtenerRoles(); // Obtener roles al cargar el componente
  }, [items]);

  return (
    <Box bg={Colors.pageBgColor} minH="100vh" p={8} position="relative">
      <Box height="1px" bg={Colors.inputBorder} mb={6} />
      <Heading size="lg" mb={4} color={Colors.labelColor} textAlign="center">
        Lista de Usuarios
      </Heading>

      <Flex justifyContent="flex-end" mb={4}>
        <Button
          bg={Colors.primaryColor}
          color="white"
          _hover={{ bg: Colors.hoverColor }}
          borderRadius="md"
          onClick={() => setOpenModalForm(true)} // Abrir el modal de creación
        >
          Agregar Nuevo Usuario
        </Button>
      </Flex>
      <Box
        borderRadius="xl"
        boxShadow="lg"
        overflow="hidden"
        border="1px solid #fbb6ce"
        bg="white"
        position="relative"
      >
        <Table.Root size="sm" width="100%" margin="0 auto">
          <Table.ColumnGroup>
            <Table.Column textAlign="center" />
            <Table.Column textAlign="center" />
            <Table.Column textAlign="center" />
            <Table.Column textAlign="center" />
          </Table.ColumnGroup>

          <Table.Header>
            <Table.Row>
              <Table.ColumnHeader
                textAlign="center"
                border="1px solid #fbb6ce"
                bg="#ffe0ec"
                color="black"
              >
                Correo
              </Table.ColumnHeader>
              <Table.ColumnHeader
                textAlign="center"
                border="1px solid #fbb6ce"
                bg="#ffe0ec"
                color="black"
              >
                Contraseña
              </Table.ColumnHeader>
              <Table.ColumnHeader
                textAlign="center"
                border="1px solid #fbb6ce"
                bg="#ffe0ec"
                color="black"
              >
                Rol
              </Table.ColumnHeader>
              <Table.ColumnHeader
                textAlign="center"
                border="1px solid #fbb6ce"
                bg="#ffe0ec"
                color="black"
              >
                Estado
              </Table.ColumnHeader>
              <Table.ColumnHeader
                textAlign="center"
                border="1px solid #fbb6ce"
                bg="#ffe0ec"
                color="black"
              >
                Acciones
              </Table.ColumnHeader>
            </Table.Row>
          </Table.Header>

          <Table.Body>
            {usuarios?.map((item: any) => (
              <Table.Row key={item.id} bg="white" _hover={{ bg: "pink.50" }}>
                <Table.Cell
                  textAlign="center"
                  py={3}
                  border="1px solid #fbb6ce"
                  color="black"
                >
                  {item.correo}
                </Table.Cell>
                <Table.Cell
                  textAlign="center"
                  py={3}
                  border="1px solid #fbb6ce"
                  color="black"
                >
                  {item.contrasenia || "**********"}
                </Table.Cell>
                <Table.Cell
                  textAlign="center"
                  py={3}
                  border="1px solid #fbb6ce"
                  color="black"
                >
                  {item.rol}
                </Table.Cell>
                <Table.Cell
                  textAlign="center"
                  py={3}
                  border="1px solid #fbb6ce"
                  color="black"
                >
                  {item.isActive ? "Activo" : "Inactivo"}
                </Table.Cell>
                <Table.Cell
                  textAlign="right"
                  py={3}
                  border="1px solid #fbb6ce"
                  color="black"
                >
                  <Flex justifyContent="center" gap={2}>
                    <Button
                      size="sm"
                      bg={Colors.primaryColor}
                      color="white"
                      _hover={{ bg: Colors.hoverColor }}
                      borderRadius="md"
                      onClick={() => switchEstadoActivo(item.id)}
                    >
                      {item.isActive ? "Desactivar" : "Activar"}
                    </Button>
                    <Button
                      size="sm"
                      bg={Colors.primaryColor}
                      color="white"
                      _hover={{ bg: Colors.hoverColor }}
                      borderRadius="md"
                      onClick={() => setOpenModalForm(true)} // Abrir el modal de edición
                    >
                      Editar
                    </Button>
                    {/* <Dialog.Root>
                      <Dialog.Trigger asChild>
                        <Button
                          size="sm"
                          bg="pink.200"
                          color="black"
                          _hover={{ bg: "pink.300" }}
                          borderRadius="md"
                        >
                          Editar
                        </Button>
                      </Dialog.Trigger>
                      <Portal>
                        <Dialog.Backdrop />
                        <Dialog.Positioner>
                          <Dialog.Content>
                            <Dialog.Header>
                              <Dialog.Title>Editar Usuario</Dialog.Title>
                            </Dialog.Header>
                            <Dialog.Body>
                              <Fieldset.Root size="lg" maxW="md">
                                <Stack>
                                  <Fieldset.Legend>
                                    Ingreso de datos
                                  </Fieldset.Legend>
                                  <Fieldset.HelperText>
                                    Por favor, edita los datos del usuario.
                                  </Fieldset.HelperText>
                                </Stack>
                                <Fieldset.Content>
                                  <Field.Root>
                                    <Field.Label>Correo</Field.Label>
                                    <Input
                                      name="email"
                                      defaultValue={item.correo}
                                    />
                                  </Field.Root>
                                  <Field.Root>
                                    <Field.Label>Contraseña</Field.Label>
                                    <Input name="password" type="password" />
                                  </Field.Root>
                                  <Field.Root>
                                    <Field.Label>Seleccionar Rol</Field.Label>
                                    <NativeSelect.Root>
                                      <NativeSelect.Field name="role">
                                        <option value="Agente">Agente</option>
                                        <option value="Administrador">
                                          Administrador
                                        </option>
                                      </NativeSelect.Field>
                                      <NativeSelect.Indicator />
                                    </NativeSelect.Root>
                                  </Field.Root>
                                </Fieldset.Content>
                              </Fieldset.Root>
                            </Dialog.Body>
                            <Dialog.Footer>
                              <Dialog.ActionTrigger asChild>
                                <Button variant="outline">Cancelar</Button>
                              </Dialog.ActionTrigger>
                              <Button>Guardar</Button>
                            </Dialog.Footer>
                            <Dialog.CloseTrigger asChild>
                              <CloseButton size="sm" />
                            </Dialog.CloseTrigger>
                          </Dialog.Content>
                        </Dialog.Positioner>
                      </Portal>
                    </Dialog.Root> */}
                    {/* <GenericDialog
                      isOpen={openModalForm} // Controlar estado de apertura
                      onClose={() => setOpenModalForm(false)} // Función para cerrar el diálogo
                      title="Editar Usuario"
                      footer={
                        <>
                          <Button
                            variant="outline"
                            onClick={() => setOpenModalForm(false)}
                          >
                            Cancelar
                          </Button>
                          <Button>Guardar</Button>
                        </>
                      }
                      size="md"
                    >
                      <Fieldset.Root size="lg" maxW="md">
                        <Stack>
                          <Fieldset.Legend>Ingreso de datos</Fieldset.Legend>
                          <Fieldset.HelperText>
                            Por favor, edita los datos del usuario.
                          </Fieldset.HelperText>
                        </Stack>
                        <Fieldset.Content>
                          <Field.Root>
                            <Field.Label>Correo</Field.Label>
                            <Input name="email" defaultValue={item.correo} />
                          </Field.Root>
                          <Field.Root>
                            <Field.Label>Contraseña</Field.Label>
                            <Input name="password" type="password" />
                          </Field.Root>
                          <Field.Root>
                            <Field.Label>Seleccionar Rol</Field.Label>
                            <NativeSelect.Root>
                              <NativeSelect.Field name="role">
                                <option value="Agente">Agente</option>
                                <option value="Administrador">
                                  Administrador
                                </option>
                              </NativeSelect.Field>
                              <NativeSelect.Indicator />
                            </NativeSelect.Root>
                          </Field.Root>
                        </Fieldset.Content>
                      </Fieldset.Root>
                    </GenericDialog> */}
                    <Button
                      size="sm"
                      bg={Colors.primaryColor}
                      color="white"
                      _hover={{ bg: Colors.hoverColor }}
                      borderRadius="md"
                    >
                      Eliminar
                    </Button>
                  </Flex>
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Root>
      </Box>
      <GenericDialog
        isOpen={openModalForm}
        onClose={() => setOpenModalForm(false)}
        title="Crear/Editar Usuario"
        footer={
          <>
            <Button variant="outline" onClick={() => setOpenModalForm(false)}>
              Cancelar
            </Button>
            <Button onClick={handleCrearUsuario}>Guardar</Button>
          </>
        }
        size="md"
      >
        <Fieldset.Root size="lg" maxW="md">
          <Stack>
            <Fieldset.Legend>Ingreso de datos</Fieldset.Legend>
            <Fieldset.HelperText>
              Por favor, proporcione los detalles del usuario a continuación.
            </Fieldset.HelperText>
          </Stack>

          <Fieldset.Content>
            <Field.Root>
              <Field.Label>Correo</Field.Label>
              <Input
                name="email"
                value={usuarioDataForm.correo}
                onChange={(e) =>
                  setUsuarioDataForm({
                    ...usuarioDataForm,
                    correo: e.target.value,
                  })
                }
              />
            </Field.Root>

            <Field.Root>
              <Field.Label>Contraseña</Field.Label>
              <Input
                name="password"
                type="password"
                value={usuarioDataForm.contrasenia}
                onChange={(e) =>
                  setUsuarioDataForm({
                    ...usuarioDataForm,
                    contrasenia: e.target.value,
                  })
                }
              />
            </Field.Root>

            <Field.Root>
              <Field.Label>Seleccionar Rol</Field.Label>
              <NativeSelect.Root>
                <NativeSelect.Field
                  name="role"
                  value={usuarioDataForm.idRol}
                  onChange={(e) =>
                    setUsuarioDataForm({
                      ...usuarioDataForm,
                      idRol: e.target.value,
                    })
                  }
                >
                  {roles.map((role) => (
                    <option key={role.id} value={role.id}>
                      {role.nombreRol}
                    </option>
                  ))}
                </NativeSelect.Field>
                <NativeSelect.Indicator />
              </NativeSelect.Root>
            </Field.Root>
          </Fieldset.Content>
        </Fieldset.Root>
      </GenericDialog>

      {/* <Dialog.Root>
        <Dialog.Trigger asChild>
          <Flex justifyContent="flex-end" mt={4} alignItems="center">
            <Button
              bg={Colors.primaryColor}
              color="white"
              _hover={{ bg: Colors.hoverColor }}
              borderRadius="md"
            >
              Agregar Nuevo
            </Button>
          </Flex>
        </Dialog.Trigger>
        <Portal>
          <Dialog.Backdrop />
          <Dialog.Positioner>
            <Dialog.Content>
              <Dialog.Header>
                <Dialog.Title>Crear Agente/Admin</Dialog.Title>
              </Dialog.Header>
              <Dialog.Body>
                <Fieldset.Root size="lg" maxW="md">
                  <Stack>
                    <Fieldset.Legend>Ingreso de datos</Fieldset.Legend>
                    <Fieldset.HelperText>
                      Por favor, proporcione sus detalles de contacto a
                      continuación.
                    </Fieldset.HelperText>
                  </Stack>

                  <Fieldset.Content>
                    <Field.Root>
                      <Field.Label>Correo</Field.Label>
                      <Input name="email" />
                    </Field.Root>

                    <Field.Root>
                      <Field.Label>Contraseña</Field.Label>
                      <Input name="password" type="password" />
                    </Field.Root>

                    <Field.Root>
                      <Field.Label>Seleccionar Rol</Field.Label>
                      <NativeSelect.Root>
                        <NativeSelect.Field name="role">
                          <For each={["Agente", "Administrador"]}>
                            {(item) => (
                              <option key={item} value={item}>
                                {item}
                              </option>
                            )}
                          </For>
                        </NativeSelect.Field>
                        <NativeSelect.Indicator />
                      </NativeSelect.Root>
                    </Field.Root>
                  </Fieldset.Content>
                </Fieldset.Root>
              </Dialog.Body>
              <Dialog.Footer>
                <Dialog.ActionTrigger asChild>
                  <Button variant="outline">Cancelar</Button>
                </Dialog.ActionTrigger>
                <Button>Guardar</Button>
              </Dialog.Footer>
              <Dialog.CloseTrigger asChild>
                <CloseButton size="sm" />
              </Dialog.CloseTrigger>
            </Dialog.Content>
          </Dialog.Positioner>
        </Portal>
      </Dialog.Root> */}
    </Box>
  );
};

export default ListUsuarios;
