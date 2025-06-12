import React, { useRef } from "react";
import SignatureCanvas from "react-signature-canvas";
import { Box, Button } from "@chakra-ui/react";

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
        border="1px solid #ccc"
        borderRadius="md"
        bg="white"
        overflow="hidden"
        my={4}
      >
        <SignatureCanvas
          ref={sigCanvas}
          penColor="black"
          canvasProps={{ width: 500, height: 200, className: "sigCanvas" }}
        />
      </Box>
      <Button size="sm" onClick={handleClear} mr={2}>
        Limpiar
      </Button>
      <Button size="sm" colorScheme="blue" onClick={handleSave}>
        Guardar Firma
      </Button>
    </Box>
  );
};

export default SignaturePad;
