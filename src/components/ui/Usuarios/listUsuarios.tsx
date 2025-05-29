import { Colors } from "@/theme/Colors";
import {
  Alert,
  AlertRoot,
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
  rol: {
    id: string;
    nombreRol: string;};
  idRol: string;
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
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [roles, setRoles] = useState<Role[]>([]);
  const [error, setError] = useState<string | null>(null);

  const [usuarioDataForm, setUsuarioDataForm] = useState({
    id: "",
    correo: "",
    contrasenia: "",
    idRol: "",
  });

  const handleObtenerRoles = async () => {
    try {
      const { status, data } = await ClientAxios.get("/roles");
      
      console.log("🚀 ~ handleObtenerRoles ~ data:", data[0]?.id);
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

  const handleOpenEditModal = (usuario: Usuario) => {
    console.log("Editando usuario:", usuario);
    setEditingUserId(usuario.id);
    setUsuarioDataForm({
      id: usuario.id,
      correo: usuario.correo,
      contrasenia: "",
      idRol: usuario.rol.id,
    });
    setOpenModalForm(true);
  };

  const handleCrearUsuario = async () => {
    try {
      console.log("Datos del formulario:", usuarioDataForm);

      if (!usuarioDataForm.correo || !usuarioDataForm.idRol) {
        setError("Correo y Rol son campos obligatorios");
        return;
      }

      setError(null);

      if (editingUserId) {
        // Lógica para editar usuario
        const { status, data } = await ClientAxios.patch(
          `/usuarios/${editingUserId}`,
          {
            correo: usuarioDataForm.correo || undefined,
            contrasenia: usuarioDataForm.contrasenia || undefined,
            idRol: usuarioDataForm.idRol,
          }
        );

        console.log("🚀 ~ handleCrearUsuario ~ data:", data);
        if (status === 200) {
          const nombreRol =
            roles.find((r) => r.id === data.idRol)?.nombreRol || data.rol;
          setUsuarios(
            usuarios.map((user) =>
              user.id === editingUserId
                ? {
                    ...user,
                    correo: data.correo,
                    rol: nombreRol,
                    idRol: data.idRol,
                  }
                : user
            )
          );
        }
      } else {
        // Lógica para crear usuario
        const { status, data } = await ClientAxios.post("/usuarios", {
          correo: usuarioDataForm.correo,
          contrasenia: usuarioDataForm.contrasenia,
          idRol: usuarioDataForm.idRol,
        });

        if (status === 201) {
          const nombreRol =
            roles?.find((r) => r.id == usuarioDataForm.idRol)?.nombreRol ||
            "Desconocido";
            console.log(nombreRol);
          setUsuarios((prev) => [...prev, { ...data, rol: nombreRol }]);
        }
      }

      // Resetear el formulario y cerrar el modal
      setOpenModalForm(false);
      setUsuarioDataForm({
        id: "",
        correo: "",
        contrasenia: "",
        idRol: roles[0]?.id || "",
      });
      setEditingUserId(null);
    } catch (error: any) {
      console.error("Error al guardar usuario:", error);
      setError(error?.response?.data?.message || "Error al guardar el usuario");
    }
  };

  const handleEliminarUsuario = async (id: string) => {
    try {
      const { status } = await ClientAxios.delete(`/usuarios/${id}`);
      if (status === 200) {
        setUsuarios(usuarios.filter((user) => user.id !== id));
      }
    } catch (error) {
      console.error("Error al eliminar usuario:", error);
      setError("Error al eliminar el usuario");
    }
  };

  useEffect(() => {
    setUsuarios(items);
    console.log("🚀 ~ ListUsuarios ~ items:", items);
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
          onClick={() => {
            setEditingUserId(null);
            setUsuarioDataForm({
              id: "",
              correo: "",
              contrasenia: "",
              idRol: roles[0]?.id || "",
            });
            setOpenModalForm(true);
          }}
        >
          Agregar Nuevo Usuario
        </Button>
      </Flex>

      {error && (
        <AlertRoot status="error" mb={4}>
          {error}
        </AlertRoot>
      )}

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
                  {item.rol.nombreRol || "Desconocido"}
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
                      onClick={() => handleOpenEditModal(item)}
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
                      onClick={() => handleEliminarUsuario(item.id)}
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
        onClose={() => {
          setOpenModalForm(false);
          setEditingUserId(null);
          setError(null);
        }}
        title={editingUserId ? "Editar Usuario" : "Crear Usuario"}
        footer={
          <>
            <Button
              variant="outline"
              onClick={() => {
                setOpenModalForm(false);
                setEditingUserId(null);
              }}
            >
              Cancelar
            </Button>
            <Button onClick={handleCrearUsuario}>
              {editingUserId ? "Actualizar" : "Guardar"}
            </Button>
          </>
        }
        size="md"
      >
        {error && (
          <AlertRoot status="error" mb={4}>
            {error}
          </AlertRoot>
        )}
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
                placeholder={editingUserId ? "Dejar vacío para no cambiar" : ""}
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
