import { Colors } from "@/theme/Colors";
import { Button, Table, Box, Flex, Heading, Image } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import React, { useState } from "react";

import logo from "@/assets/logo.png";

const ListUsuarios = ({ items }: any) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("usuarios");

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
    if (tab === "seguros") navigate("/gestion-seguros");
  };

  const handleCrearUsuario = () => {
    navigate("/crear-usuario");
  };

  const handleCerrarSesion = () => {
    console.log("Cerrar sesión");
  };

  return (
    <Box bg={Colors.pageBgColor} minH="100vh" p={8} position="relative">
      <Flex justifyContent="space-between" alignItems="center" mb={6}>
        <Flex alignItems="center" gap={4}>
          <Heading size="xl" color="black">Gestion Usuarios</Heading>
          <Image
            src={logo}
            alt="Hello Kitty Icon"
            boxSize="50px"
            borderRadius="full"
          />
        </Flex>
        <Button onClick={handleCerrarSesion} bg="black" color="white" _hover={{ bg: "gray.700" }}>
          Cerrar sesión
        </Button>
      </Flex>

      <Flex alignItems="center" gap={4} mb={6}>
        <Button
          onClick={() => handleTabClick("usuarios")}
          bg={activeTab === "usuarios" ? Colors.primaryColor : "white"}
          color={activeTab === "usuarios" ? "white" : "black"}
          borderRadius="md"
          _hover={{ bg: Colors.hoverColor }}
        >
          Usuarios
        </Button>
        <Button
          onClick={() => handleTabClick("seguros")}
          bg={activeTab === "seguros" ? Colors.primaryColor : "white"}
          color={activeTab === "seguros" ? "white" : "black"}
          borderRadius="md"
          _hover={{ bg: Colors.hoverColor }}
        >
          Seguros
        </Button>
      </Flex>

      <Box height="1px" bg={Colors.inputBorder} mb={6} />

      <Heading size="lg" mb={4} color={Colors.labelColor} textAlign="center">
        Lista de Usuarios
      </Heading>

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
              <Table.ColumnHeader textAlign="center" border="1px solid #fbb6ce" bg="#ffe0ec">Correo</Table.ColumnHeader>
              <Table.ColumnHeader textAlign="center" border="1px solid #fbb6ce" bg="#ffe0ec">Contraseña</Table.ColumnHeader>
              <Table.ColumnHeader textAlign="center" border="1px solid #fbb6ce" bg="#ffe0ec">Rol</Table.ColumnHeader>
              <Table.ColumnHeader textAlign="center" border="1px solid #fbb6ce" bg="#ffe0ec">Acciones</Table.ColumnHeader>
            </Table.Row>
          </Table.Header>

          <Table.Body>
            {items.map((item: any) => (
              <Table.Row key={item.id} bg="white" _hover={{ bg: "pink.50" }}>
                <Table.Cell textAlign="center" py={3} border="1px solid #fbb6ce">{item.correo}</Table.Cell>
                <Table.Cell textAlign="center" py={3} border="1px solid #fbb6ce">{item.contrasenia}</Table.Cell>
                <Table.Cell textAlign="center" py={3} border="1px solid #fbb6ce">{item.rol}</Table.Cell>
                <Table.Cell textAlign="center" py={3} border="1px solid #fbb6ce">
                  <Button
                    size="sm"
                    bg={Colors.primaryColor}
                    color="white"
                    _hover={{ bg: Colors.hoverColor }}
                    borderRadius="md"
                    mr={2}
                  >
                    Eliminar
                  </Button>
                  <Button
                    size="sm"
                    bg="pink.200"
                    color="black"
                    _hover={{ bg: "pink.300" }}
                    borderRadius="md"
                  >
                    Editar
                  </Button>
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Root>
      </Box>

      <Flex justifyContent="flex-end" mt={4} alignItems="center">
        <Button
          bg={Colors.primaryColor}
          color="white"
          _hover={{ bg: Colors.hoverColor }}
          onClick={handleCrearUsuario}
          borderRadius="md"
        >
          Agregar Nuevo
        </Button>
      </Flex>

    </Box>
  );
};

export default ListUsuarios;




