import ClientAxios from "@/config/axios";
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
                </div>
              </div>
              <div className="remove-btn" onClick={() => handleRemove(index)}>
                ×
              </div>
            </div>
          ))}
          <button className="upload-btn" onClick={handleUpload}>
            Upload
          </button>
        </div>
      )}

      {uploadStatus.success && (
        <div className="success-wrapper">
          <div className="success-checkmark" />
          <p style={{ color: "black" }}>File uploaded successfully</p>
        </div>
      )}
    </div>
  );
};

export default Uploader;
