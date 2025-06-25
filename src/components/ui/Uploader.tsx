import ClientAxios from "@/config/axios";
import { Colors } from "@/theme/Colors";
import { Button } from "@chakra-ui/react";
import React, { useState } from "react";

interface UploaderProps {
  clienteSeguroId: string;
}

const Uploader = ({ clienteSeguroId }: UploaderProps) => {
  const [files, setFiles] = useState<File[]>([]);
  const [uploadStatus, setUploadStatus] = useState({
    isUploading: false,
    success: false,
  });
  const [selected, setSelectedStatus] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files ? Array.from(e.target.files) : [];
    if (selectedFiles.length > 0) {
      setFiles(selectedFiles);
      setSelectedStatus(true);
    }
  };

  const handleUpload = async () => {
    if (!files.length) return;
    setSelectedStatus(false);
    setUploadStatus({ isUploading: true, success: false });

    const cloudName = "dx4rbgiiq";
    const uploadPreset = "aaron_preset";

    try {
      // Subir cada archivo uno por uno
      for (const singleFile of files) {
        const formData = new FormData();
        formData.append("file", singleFile);
        formData.append("upload_preset", uploadPreset);

        const response = await fetch(
          `https://api.cloudinary.com/v1_1/${cloudName}/upload`,
          {
            method: "POST",
            body: formData,
          }
        );
        console.log("🚀 ~ handleUpload ~ response:", response);

        if (!response.ok) {
          throw new Error(`Error uploading file: ${singleFile.name}`);
        }

        const result = await response.json();

        // llamada a nuestra api para guardar la url en la base de datos
        const payloadArchivo = {
          clienteSeguroId: clienteSeguroId,
          url: result.url,
          nombreArchivo: result.original_filename,
        };
        console.log("🚀 ~ handleUpload ~ payloadArchivo:", payloadArchivo);
        const responseGuardarArchivo = await ClientAxios.post(
          "/archivos-seguro",
          payloadArchivo
        );
        console.log(
          "🚀 ~ handleUpload ~ responseGuardarArchivo:",
          responseGuardarArchivo
        );

        console.log(`Upload successful: ${singleFile.name}`, result);
      }

      setUploadStatus({ isUploading: false, success: true });
      setFiles([]);
    } catch (error) {
      console.error("Error uploading files:", error);
      setUploadStatus({ isUploading: false, success: false });
    }
  };

  const handleRemove = (index: number) => {
    setFiles((prevFiles) => prevFiles.filter((_, i) => i !== index));
  };

  return (
    <div className="container">
      {files.length === 0 && (
        <div className="input-wrapper">
          <input
            type="file"
            multiple
            accept=".pdf"
            id="hiddenFileInput"
            style={{ display: "none" }}
            onChange={handleFileChange}
          />

          <button
            className="upload-btn"
            onClick={() => document.getElementById("hiddenFileInput")?.click()}
          >
            Select File
          </button>
        </div>
      )}

      {files.length > 0 && (
        <div className="upload-wrapper">
          {files.map((file, index) => (
            <div key={index} className="upload-container">
              <div className="file-info">
                {selected && <div className="success-checkmark" />}

                {uploadStatus.isUploading && <div className="loader" />}
                <div className="file-text">
                  <span className="file-name">{file.name}</span>

                  <Button
                    bg={Colors.primaryColor}
                    color="white"
                    _hover={{ bg: Colors.hoverColor }}
                    onClick={() => handleRemove(index)}
                    size="xs" // Hace el botón más pequeño
                    ml={3} // Margen izquierdo para separarlo
                    //margen inferior
                    mb={3} // Margen
                    minW="24px" // Ancho mínimo
                    h="24px" // Altura fija
                    p={0} // Sin padding interno
                    borderRadius="md" // Bordes redondeados
                  >
                    ×
                  </Button>
                </div>
              </div>
            </div>
          ))}
          <Button
            bg={Colors.primaryColor}
            color="white"
            _hover={{ bg: Colors.hoverColor }}
            loadingText="Enviando"
            onClick={async () => {
              setIsUploading(true);
              try {
                // Aquí deberías esperar que Uploader suba los archivos,
                // si tienes alguna función externa, la llamas aquí.
                // Por ejemplo: await uploaderRef.current.upload();
                handleUpload();
                // Espera unos segundos si no tienes feedback directo:
                await new Promise((resolve) => setTimeout(resolve, 1000));
              } catch (error) {
                console.error("Error al subir archivos:", error);
              } finally {
                setIsUploading(false);
              }
            }}
            disabled={isUploading}
          >
            Enviar
          </Button>
        </div>
      )}

      {uploadStatus.success && (
        <div className="success-wrapper">
          <div className="success-checkmark" />
          <p style={{ color: "white" }}>Archivo/s subidos correctamente</p>
        </div>
      )}
    </div>
  );
};

export default Uploader;
