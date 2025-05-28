// src/components/ui/FeatureCard.tsx

import { Box, Button, Text } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { Colors } from "@/theme/Colors";

interface FeatureCardProps {
  title: string;
  color?: string; // Ej: "pink.100"
  textColor?: string; // Ej: "pink.700"
  route: string;
}

const FeatureCard = ({ title, color = "gray.100", textColor = "gray.800", route }: FeatureCardProps) => {
  const navigate = useNavigate();

  return (
    <Box
      bg="white"
      boxShadow="md"
      borderRadius="lg"
      overflow="hidden"
      p={4}
    >
      <Box h="100px" bg={color} borderRadius="md" />
      <Text mt={4} fontWeight="bold" color={textColor}>
        {title}
      </Text>
      <Button
        mt={2}
        size="sm"
        bg={Colors.primaryColor}
        color="white"
        _hover={{ bg: Colors.hoverColor }}
        onClick={() => navigate(route)}
      >
        Ingresar
      </Button>
    </Box>
  );
};

export default FeatureCard;
