import React, { useRef } from "react";
import SignatureCanvas from "react-signature-canvas";
import { Box, Button, Flex } from "@chakra-ui/react";
import { Colors } from "@/theme/Colors"; // Asegúrate de tener este import

interface Props {
  onClear?: () => void;
  onSave: (signatureDataUrl: string) => void;
}

const SignaturePad = ({ onClear, onSave }: Props) => {
  const sigCanvas = useRef<SignatureCanvas>(null);

  const handleClear = () => {
    sigCanvas.current?.clear();
    onClear?.();
  };

  const handleSave = () => {
    if (!sigCanvas.current || sigCanvas.current.isEmpty()) return;
    const dataUrl = sigCanvas.current.getCanvas().toDataURL("image/png");

    console.log("🚀 ~ handleSave ~ dataUrl:", dataUrl.toString());
    onSave(dataUrl);
  };

  return (
    <Box>
      <Box
        border="2px dashed #fbb6ce"
        borderRadius="lg"
        p={2}
        bg="white"
        overflow="hidden"
        mb={4}
      >
        <SignatureCanvas
          ref={sigCanvas}
          penColor="black"
          canvasProps={{ width: 500, height: 200, className: "sigCanvas" }}
        />
      </Box>

      <Flex gap={4}>
        <Button
          size="sm"
          bg="black"
          color="white"
          _hover={{ bg: "gray.700" }}
          onClick={handleClear}
        >
          Limpiar
        </Button>
        <Button
          size="sm"
          bg={Colors.primaryColor}
          color="white"
          _hover={{ bg: Colors.hoverColor }}
          onClick={handleSave}
        >
          Guardar Firma
        </Button>
      </Flex>
    </Box>
  );
};

export default SignaturePad;
