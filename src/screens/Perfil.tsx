import { Box, Button, Flex, Heading, Input, Text } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { Colors } from "@/theme/Colors";
import GenericSelect from "@/components/ui/select";
import GenericDialog from "@/components/ui/dialog";
import ClientAxios from "@/config/axios";
import { useEffect, useState } from "react";

const Perfil = () => {
  const navigate = useNavigate();

  const [usuario, setUsuario] = useState({
    nombreCompleto: "",
    genero: "",
    fechaNacimiento: "",
    correo: "",
    cedula: "",
    celular: "",
    direccion: "",
    estadoCivil: "",
  });

  const [rol, setRol] = useState<string>("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [contraseniaActual, setContraseniaActual] = useState("");
  const [nuevaContrasenia, setNuevaContrasenia] = useState("");
  const [errorMensaje, setErrorMensaje] = useState<string>("");

  useEffect(() => {
    const idCliente = localStorage.getItem("idCliente");
    const userId = localStorage.getItem("userId");
    const rolGuardado = localStorage.getItem("roleName");
    if (rolGuardado) setRol(rolGuardado);

    if (rolGuardado === "Cliente" && idCliente) {
      // Si es Cliente, carga datos de cliente
      ClientAxios.get(`/clientes/${idCliente}`)
        .then(({ data }) => {
          setUsuario({
            nombreCompleto: data.nombreCompleto,
            cedula: data.cedula,
            celular: data.celular,
            genero: data.genero,
            fechaNacimiento: data.fechaNacimiento,
            direccion: data.direccion,
            estadoCivil: data.estadoCivil,
            correo: localStorage.getItem("userName") || "",
          });
        })
        .catch((error) =>
          console.error("Error al cargar datos del cliente", error)
        );
    } else if (userId) {
      // Si es Agente o Admin, carga datos de usuario
      ClientAxios.get(`/usuarios/${userId}`)
        .then(({ data }) => {
          setUsuario((prev) => ({
            ...prev,
            correo: data.correo || localStorage.getItem("userName") || "",
            // Si tienes más datos de usuario, aquí los agregas
          }));
        })
        .catch((error) =>
          console.error("Error al cargar datos del usuario", error)
        );
    }
  }, []);

  const guardarCambios = async () => {
    const userId = localStorage.getItem("userId");
    const idCliente = localStorage.getItem("idCliente");
    if (!userId) return;

    try {
      if (rol === "Cliente" && idCliente) {
        // Actualiza datos de cliente
        const clientePayload = {
          nombreCompleto: usuario.nombreCompleto,
          genero: usuario.genero,
          // Agrega otros campos de cliente si es necesario
        };
        await ClientAxios.patch(`/clientes/${idCliente}`, clientePayload);
      }

      // Actualiza datos de usuario (correo y/o contraseña)
      const usuarioPayload: any = {
        correo: usuario.correo,
      };
      if (contraseniaActual && nuevaContrasenia) {
        usuarioPayload.contraseniaActual = contraseniaActual;
        usuarioPayload.contraseniaNueva = nuevaContrasenia;
      }
      await ClientAxios.patch(`/usuarios/${userId}`, usuarioPayload);

      setIsDialogOpen(false);
    } catch (error: any) {
      const msg = error?.response?.data?.message;
      if (
        msg &&
        (typeof msg === "string"
          ? msg.toLowerCase().includes("incorrecta")
          : Array.isArray(msg) &&
            msg.some((m: string) =>
              m.toLowerCase().includes("contraseña actual es incorrecta")
            ))
      ) {
        setErrorMensaje("La contraseña actual es incorrecta.");
      } else {
        setErrorMensaje("Ocurrió un error al guardar los cambios.");
      }
    }
  };

  return (
    <Box
      bgGradient="linear(to-b, pink.100, pink.200)"
      minH="100vh"
      py={12}
      px={6}
      display="flex"
      flexDirection="column"
      alignItems="center"
    >
      <Box
        bg="white"
        borderRadius="2xl"
        p={8}
        boxShadow="xl"
        width="100%"
        maxW="400px"
        textAlign="center"
      >
        <Heading fontSize="2xl" color="pink.500" mb={4}>
          Perfil de Hello Kitty
        </Heading>

        {/* {usuario.foto && (
          <Image
            src={usuario.foto}
            alt="Foto de perfil"
            boxSize="150px"
            borderRadius="full"
            border="4px solid pink"
            objectFit="cover"
            mb={6}
            mx="auto"
          />
        )} */}

        {rol === "Cliente" && (
          <>
            <Text mb={2} color="black">
              <strong>Nombre Completo:</strong> {usuario.nombreCompleto}
            </Text>

            <Text mb={2} color="black">
              <strong>Género:</strong> {usuario.genero}
            </Text>

            <Text mb={2} color="black">
              <strong>Fecha de nacimiento:</strong> {usuario.fechaNacimiento}
            </Text>

            <Text mb={4} color="black">
              <strong>Correo:</strong> {usuario.correo}
            </Text>
          </>
        )}

        <Text mb={4}>
          <strong>Correo:</strong> {usuario.correo}
        </Text>

        <Button
          bg="pink.400"
          color="white"
          _hover={{ bg: "pink.500" }}
          borderRadius="full"
          mb={4}
          onClick={() => setIsDialogOpen(true)}
        >
          Editar Perfil
        </Button>

        <Flex justify="flex-start" mt={4}>
          <Button
            bg={"gray.500"}
            color="white"
            _hover={{ bg: "gray.700" }}
            onClick={() => navigate(-1)}
          >
            Volver
          </Button>
        </Flex>
      </Box>

      <GenericDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        title="Editar Perfil"
        sizeRoot="md"
        footer={
          <Button
            bg="pink.400"
            color="white"
            _hover={{ bg: "pink.500" }}
            borderRadius="full"
            onClick={guardarCambios}
          >
            Guardar Cambios
          </Button>
        }
      >
        <Flex direction="column" gap={4}>
          {rol === "Cliente" && (
            <>
              <Input
                placeholder="Nombre"
                value={usuario.nombreCompleto}
                onChange={(e) =>
                  setUsuario({ ...usuario, nombreCompleto: e.target.value })
                }
                borderColor="pink.200"
                _hover={{ borderColor: "pink.300" }}
              />

              <GenericSelect
                label="Género"
                items={[
                  { label: "Femenino", value: "Femenino" },
                  { label: "Masculino", value: "Masculino" },
                  { label: "Otro", value: "Otro" },
                ]}
                value={usuario.genero}
                onChange={(val) => setUsuario({ ...usuario, genero: val })}
              />
              <Input
                placeholder="Fecha de nacimiento"
                type="date"
                value={usuario.fechaNacimiento}
                onChange={(e) =>
                  setUsuario({ ...usuario, fechaNacimiento: e.target.value })
                }
                borderColor="pink.200"
                _hover={{ borderColor: "pink.300" }}
              />
            </>
          )}

          <Input
            placeholder="Correo"
            value={usuario.correo}
            onChange={(e) => setUsuario({ ...usuario, correo: e.target.value })}
            borderColor="pink.200"
            _hover={{ borderColor: "pink.300" }}
          />

          <Input
            placeholder="Contraseña actual"
            type="password"
            value={contraseniaActual}
            onChange={(e) => setContraseniaActual(e.target.value)}
            borderColor="pink.200"
            _hover={{ borderColor: "pink.300" }}
          />

          <Input
            placeholder="Nueva contraseña"
            type="password"
            value={nuevaContrasenia}
            onChange={(e) => setNuevaContrasenia(e.target.value)}
            borderColor="pink.200"
            _hover={{ borderColor: "pink.300" }}
          />

          {/* <Input
            type="file"
            accept="image/png"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file && file.type === "image/png") {
                const reader = new FileReader();
                reader.onloadend = () => {
                  setUsuario({ ...usuario, foto: reader.result as string });
                };
                reader.readAsDataURL(file);
              } else {
                alert("Solo se permite imágenes .png");
              }
            }}
            borderColor="pink.200"
            _hover={{ borderColor: "pink.300" }}
          /> */}
          {errorMensaje && (
            <Text
              color="red.500"
              fontWeight="semibold"
              mt={2}
              textAlign="center"
            >
              {errorMensaje}
            </Text>
          )}
        </Flex>
      </GenericDialog>
    </Box>
  );
};

export default Perfil;
