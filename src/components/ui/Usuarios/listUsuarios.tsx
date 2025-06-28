import { Colors } from "@/theme/Colors";
import {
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

interface Role {
  id: string;
  nombreRol: string;
}
interface Usuario {
  id: string;
  correo: string;
  contrasenia?: string;
  roles: Role[];
  isActive: boolean;
}

const ListUsuarios = () => {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [idUsuarioLogeado, setIdUsuarioLogeado] = useState<string | null>(null);
  const [openModalForm, setOpenModalForm] = useState(false);
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [roles, setRoles] = useState<Role[]>([]);
  const [error, setError] = useState<string | null>(null);

  const [usuarioDataForm, setUsuarioDataForm] = useState({
    id: "",
    correo: "",
    contrasenia: "",
    idRol: "",
    roles: [] as Role[],
  });

  const handleObtenerRoles = async () => {
    try {
      const { status, data } = await ClientAxios.get("/roles");

      if (status === 200) {
        // Aquí podrías manejar los roles obtenidos, por ejemplo, guardarlos en un estado
        setRoles(data);
        setUsuarioDataForm((prev) => ({
          ...prev,
          idRol: data[0]?.id || "",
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
      contrasenia: usuario.contrasenia||"",
      roles: [],
      idRol: usuario.roles[0]?.id || "",
    });
    setOpenModalForm(true);
  };

  const handleCrearUsuario = async () => {
    try {
      console.log("Datos del formulario:", usuarioDataForm);
      console.log("ID del usuario en edición:", editingUserId);
      console.log("Roles disponibles:", roles);
      console.log("Usuarios actuales:", usuarios);

      setError(null);

      if (editingUserId) {
        if (!usuarioDataForm.correo || !usuarioDataForm.idRol) {
          setError("Correo y Rol son campos obligatorios");
          return;
        }
        // Lógica para editar usuario
        const { status, data } = await ClientAxios.patch(
          `/usuarios/${editingUserId}`,
          {
            correo: usuarioDataForm.correo || undefined,
            contrasenia: usuarioDataForm.contrasenia || undefined,
            idRol: usuarioDataForm.idRol,
          }
        );
        console.log("🚀 ~ handleCrearUsuario ~ data:", data.contrasenia);

        setUsuarios(
          usuarios.map((user) =>
            user.id === editingUserId
              ? {
                ...user,
                correo: data.correo,
                contrasenia: data.contrasenia,
                roles: data.roles,
              }
              : user
          )
        );
      } else {
        // Lógica para crear usuario
        if (
          !usuarioDataForm.correo ||
          !usuarioDataForm.contrasenia ||
          !usuarioDataForm.idRol
        ) {
          setError("Correo, Cedula y Rol son campos obligatorios");
          return;
        }
        const { status, data } = await ClientAxios.post("/usuarios", {
          correo: usuarioDataForm.correo,
          contrasenia: usuarioDataForm.contrasenia,
          idRol: usuarioDataForm.idRol,
        });
        console.log("🚀 ~ handleCrearUsuario ~ data:", data.contrasenia);

        setUsuarios((prevUsuarios) => [
          ...prevUsuarios,
          {
            id: data.id,
            correo: data.correo,
            contrasenia: data.contrasenia,
            roles: data.roles,
            isActive: true,
          },
        ]);
      }

      // Resetear el formulario y cerrar el modal
      setOpenModalForm(false);
      setUsuarioDataForm({
        id: "",
        correo: "",
        contrasenia: "",
        idRol: roles[0]?.id || "",
        roles: [
          {
            id: roles[0]?.id || "",
            nombreRol: roles[0]?.nombreRol || "",
          },
        ],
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
    const fetchUsuarios = async () => {
      await ClientAxios.get("/usuarios") //Conecta a backend
        .then((response) => {
          const data = response.data;
          setUsuarios(data);
        });
    };
    const storedUserId = localStorage.getItem("userId");
    if (storedUserId) {
      setIdUsuarioLogeado(storedUserId);
    }
    handleObtenerRoles();
    fetchUsuarios();
  }, []);

  return (
    <Box bg={Colors.pageBgColor} minH="100vh" position="relative">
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
              roles: [
                {
                  id: roles[0]?.id || "",
                  nombreRol: roles[0]?.nombreRol || "",
                },
              ],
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
        overflow="auto"
        border="1px solid #fbb6ce"
        bg="white"
        position="relative"
      >
        <Table.Root size="sm" width="100%" margin="700">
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
            {usuarios?.filter(
              (item: any) =>
                !(item.roles.length === 1 && item.roles[0].nombreRol === "Cliente")
            ).map((item: any) => (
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
                  {item.roles[0]?.nombreRol}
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
                      disabled={item.id === idUsuarioLogeado}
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
                      disabled={item.id === idUsuarioLogeado}
                      size="sm"
                      bg={Colors.primaryColor}
                      color="white"
                      _hover={{ bg: Colors.hoverColor }}
                      borderRadius="md"
                      onClick={() => handleOpenEditModal(item)}
                    >
                      Editar
                    </Button>

                    <Button
                      disabled={item.id === idUsuarioLogeado}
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
              variant="solid"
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
        <Fieldset.Root size="lg" maxW="md" >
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
              
             {!editingUserId && (
            <Field.Root>
              <Field.Label>Cedula</Field.Label>
              <Input
                name="password"
                type="text"
                maxLength={10}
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
             )}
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
                  {roles
                    .filter((role) => role.nombreRol !== "Cliente")
                    .map((role) => (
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
    </Box>
  );
};

export default ListUsuarios;
