"use client";

import { useState, useRef, ChangeEvent } from "react";

interface ImageUploaderProps {
  onImageSelect: (file: File, previewUrl: string) => void;
  disabled?: boolean;
}

export default function ImageUploader({
  onImageSelect,
  disabled = false,
}: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadMode, setUploadMode] = useState<"file" | "camera">("file");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      const previewUrl = URL.createObjectURL(file);
      onImageSelect(file, previewUrl);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (disabled) return;

    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) {
      const previewUrl = URL.createObjectURL(file);
      onImageSelect(file, previewUrl);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled) {
      setIsDragging(true);
    }
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleClick = () => {
    if (disabled) return;
    if (uploadMode === "file") {
      fileInputRef.current?.click();
    } else {
      cameraInputRef.current?.click();
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Selector de modo */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setUploadMode("file")}
          disabled={disabled}
          className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
            uploadMode === "file"
              ? "bg-blue-500 text-white"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
          } ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
        >
          📁 Subir Archivo
        </button>
        <button
          onClick={() => setUploadMode("camera")}
          disabled={disabled}
          className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
            uploadMode === "camera"
              ? "bg-blue-500 text-white"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
          } ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
        >
          📷 Usar Cámara
        </button>
      </div>

      {/* Área de carga */}
      <div
        onClick={handleClick}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`
          border-2 border-dashed rounded-lg p-12 text-center cursor-pointer
          transition-all duration-200
          ${
            isDragging
              ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
              : "border-gray-300 dark:border-gray-600 hover:border-blue-400 dark:hover:border-blue-500"
          }
          ${
            disabled
              ? "opacity-50 cursor-not-allowed"
              : "hover:bg-gray-50 dark:hover:bg-gray-800/50"
          }
        `}
      >
        <div className="flex flex-col items-center gap-4">
          <div className="text-6xl">
            {uploadMode === "file" ? "🖼️" : "📸"}
          </div>
          <div>
            <p className="text-lg font-semibold text-gray-700 dark:text-gray-300">
              {uploadMode === "file"
                ? "Arrastra una imagen aquí"
                : "Tomar foto con la cámara"}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
              {uploadMode === "file"
                ? "o haz clic para seleccionar un archivo"
                : "o haz clic para activar la cámara"}
            </p>
          </div>
          <p className="text-xs text-gray-400 dark:text-gray-500">
            Formatos soportados: JPG, PNG, WebP
          </p>
        </div>
      </div>

      {/* Inputs ocultos */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
        disabled={disabled}
      />
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleFileChange}
        className="hidden"
        disabled={disabled}
      />
    </div>
  );
}
