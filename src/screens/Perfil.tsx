import { Box, Button, Flex, Heading, Image, Input, Text } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { Colors } from "@/theme/Colors";
import GenericSelect from "@/components/ui/select";
import GenericDialog from "@/components/ui/dialog";
import ClientAxios from "@/config/axios";
import { useEffect, useState } from "react";

const Perfil = () => {
  const navigate = useNavigate();

  const [usuario, setUsuario] = useState({
    nombre: "",
    apellido: "",
    genero: "",
    fechaNacimiento: "",
    correo: "",
    foto: "",
    cedula: "",
    celular: "",
    direccion: "",
    estadoCivil: "",
  });

  const [rol, setRol] = useState<string>("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [contraseniaActual, setContraseniaActual] = useState("");
  const [nuevaContrasenia, setNuevaContrasenia] = useState("");

 useEffect(() => {
  const idCliente = localStorage.getItem("idCliente");
  if (!idCliente) return;

  ClientAxios.get(`/clientes/${idCliente}`)
    .then(({ data }) => {
      return setUsuario({
        nombre: data.nombreCompleto,
        apellido: data.apellido || "",
        cedula: data.cedula,
        celular: data.celular,
        genero: data.genero,
        fechaNacimiento: data.fechaNacimiento,
        direccion: data.direccion,
        estadoCivil: data.estadoCivil,
        correo: localStorage.getItem("userName") || "",
        foto: localStorage.getItem("foto") || "",
      });
    })
    .catch((error) => console.error("Error al cargar datos del cliente", error));
}, []);

  const guardarCambios = async () => {
    const userId = localStorage.getItem("userId");
    if (!userId) return;

    try {
      const payload: any = {
        correo: usuario.correo,
        foto: usuario.foto,
      };

      if (rol === "Cliente") {
        payload.nombre = usuario.nombre;
        payload.apellido = usuario.apellido;
        payload.genero = usuario.genero;
        payload.fechaNacimiento = usuario.fechaNacimiento;
      }

      if (contraseniaActual && nuevaContrasenia) {
        payload.oldPassword = contraseniaActual;
        payload.newPassword = nuevaContrasenia;
      }

      await ClientAxios.patch(`/usuarios/${userId}`, payload);
      setIsDialogOpen(false);
    } catch (error) {
      console.error("Error al guardar los cambios:", error);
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

        {usuario.foto && (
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
        )}

        {rol === "Cliente" && (
          <>
            <Text mb={2}>
              <strong>Nombre:</strong> {usuario.nombre}
            </Text>
            <Text mb={2}>
              <strong>Apellido:</strong> {usuario.apellido}
            </Text>
            <Text mb={2}>
              <strong>Género:</strong> {usuario.genero}
            </Text>
            <Text mb={2}>
              <strong>Fecha de nacimiento:</strong> {usuario.fechaNacimiento}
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
            bg={Colors.primaryColor}
            color="white"
            _hover={{ bg: Colors.hoverColor }}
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
            bg="pink.300"
            color="white"
            _hover={{ bg: "pink.400" }}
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
                value={usuario.nombre}
                onChange={(e) => setUsuario({ ...usuario, nombre: e.target.value })}
                borderColor="pink.200"
                _hover={{ borderColor: "pink.300" }}
              />
              <Input
                placeholder="Apellido"
                value={usuario.apellido}
                onChange={(e) => setUsuario({ ...usuario, apellido: e.target.value })}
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
                onChange={(e) => setUsuario({ ...usuario, fechaNacimiento: e.target.value })}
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

          <Input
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
          />
        </Flex>
      </GenericDialog>
    </Box>
  );
};

export default Perfil;
