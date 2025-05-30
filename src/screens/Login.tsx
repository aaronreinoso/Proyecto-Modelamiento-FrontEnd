import GenericDialog from "@/components/ui/dialog";
import GenericSelect from "@/components/ui/select";
import ClientAxios from "@/config/axios";
import { Colors } from "@/theme/Colors";
import { VStack } from "@chakra-ui/react";
import kittyImg from "@/assets/kitty.png";

import {
  Box,
  Button,
  Field,
  Fieldset,
  Flex,
  Heading,
  Input,
  InputGroup,
  Text,
  createListCollection,
  useDisclosure,
  Image,
} from "@chakra-ui/react";

import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [contrasenia, setContrasenia] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [roles, setRoles] = useState<{ id: string; nombreRol: string }[]>([]);
  const [selectedRole, setSelectedRole] = useState<string>("");
  const { open: isOpen, onOpen, onClose } = useDisclosure();

  // Collection for Select
  const rolesCollection = useMemo(
    () =>
      createListCollection({
        items: roles.map((r) => ({ label: r.nombreRol, value: r.id })),
      }),
    [roles]
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const response = await ClientAxios.post("/usuarios/login", {
        correo: email,
        contrasenia,
      });
      console.log("🚀 ~ handleSubmit ~ response:", response);
      const data = response.data;
      if (data.isActive === false) {
        setError("Tu cuenta está inactiva. Contacta al administrador.");
        return;
      }

      const fetchedRoles = data.roles;
      console.log("🚀 ~ handleSubmit ~ fetchedRoles:", fetchedRoles);
      if (fetchedRoles.length > 1) {
        setRoles(fetchedRoles);
        setSelectedRole(fetchedRoles[0].id);
        onOpen();
      } else {
        proceedWithRole(data.id, fetchedRoles[0].id, fetchedRoles[0].nombreRol);
      }
    } catch (err: any) {
      const message =
        err.response?.data?.message ||
        "Error al iniciar sesión. Intenta de nuevo más tarde.";
      console.error("Error al iniciar sesión:", message);
      setError(message);
    }
  };

  const proceedWithRole = (
    userId: string,
    roleId: string,
    roleName: string
  ) => {
    console.log("Iniciar sesión con:", { userId, roleId });
    localStorage.setItem("userId", userId);
    localStorage.setItem("roleId", roleId);
    localStorage.setItem("roleName", roleName);
    navigate("/Home", {
      state: { userId, roleId },
    });
    onClose();
  };

  return (
    <>
      <Flex
        w="100%"
        minH="100vh"
        align="center"
        justify="center"
        bg={Colors.pageBgColor}
        px={4}
      >
        <Box
          p={12}
          borderRadius="2xl"
          boxShadow="xl"
          bg={Colors.cardBgColor}
          w={{ base: "90%", md: "450px" }}
        >
          <Heading
            as="h2"
            size="xl"
            mb={6}
            textAlign="center"
            color={Colors.labelColor}
          >
            KITTY SEGUROS
          </Heading>
          <Image
            src={kittyImg}
            alt="Hello Kitty"
            borderRadius="full"
            boxSize="100px"
            objectFit="cover"
            mx="auto"
            mb={4}
          />
          <Heading
            as="h2"
            size="xl"
            mb={6}
            textAlign="center"
            color={Colors.labelColor}
          >
            Acceso de Usuario
          </Heading>
          <form onSubmit={handleSubmit}>
            <Fieldset.Root>
              <VStack gap={4} align="stretch">
                <Field.Root>
                  <Field.Label color={Colors.labelColor}>Usuario</Field.Label>
                  <Input
                    type="email"
                    placeholder="Tu correo"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    borderRadius="md"
                    backgroundColor="white"
                    border="1px solid"
                    borderColor={Colors.inputBorder}
                    color="black"
                    variant="outline"
                    _focus={{
                      borderColor: Colors.focusBorder,
                      boxShadow: `0 0 0 1px ${Colors.focusBorder}`,
                    }}
                  />
                </Field.Root>

                <Field.Root>
                  <Field.Label color={Colors.labelColor}>
                    Contraseña
                  </Field.Label>
                  <InputGroup>
                    <Input
                      type="password"
                      placeholder="••••••••"
                      value={contrasenia}
                      onChange={(e) => setContrasenia(e.target.value)}
                      borderRadius="md"
                      backgroundColor="white"
                      border="1px solid"
                      borderColor={Colors.inputBorder}
                      color="black"
                      variant="outline"
                      _focus={{
                        borderColor: Colors.focusBorder,
                        boxShadow: `0 0 0 1px ${Colors.focusBorder}`,
                      }}
                    />
                  </InputGroup>
                </Field.Root>

                {error && (
                  <Text color="red.500" textAlign="center">
                    {error}
                  </Text>
                )}

                <Button
                  type="submit"
                  bg={Colors.primaryColor}
                  color="white"
                  _hover={{ bg: Colors.hoverColor }}
                  width="full"
                  size="lg"
                  mt={2}
                  borderRadius="md"
                >
                  Iniciar Sesión
                </Button>
              </VStack>
            </Fieldset.Root>
          </form>
        </Box>
      </Flex>

      <GenericDialog
        isOpen={isOpen}
        onClose={onClose}
        title="Selecciona un rol"
        footer={
          <Button
            bg={Colors.primaryColor}
            color="white"
            _hover={{ bg: Colors.hoverColor }}
            onClick={() => proceedWithRole("", selectedRole, "")}
          >
            Continuar
          </Button>
        }
        size="md"
      >
        <GenericSelect
          items={rolesCollection.items}
          placeholder="Selecciona un rol"
          size="md"
          value={selectedRole}
          onChange={(value) => setSelectedRole(value)}
          label="Rol"
        />
      </GenericDialog>
    </>
  );
};

export default Login;
