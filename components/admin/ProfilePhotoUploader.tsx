"use client";

import { useState, useRef, useEffect } from "react";
import { Upload, Camera } from "lucide-react";

export default function ProfilePhotoUploader() {
  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [currentPhoto, setCurrentPhoto] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const img = new Image();
    img.onload = () => setCurrentPhoto("/api/profile/download");
    img.onerror = () => {};
    img.src = "/api/profile/download";
  }, []);

  const validateFile = (f: File): string | null => {
    if (!f.type.startsWith("image/")) return "Solo se permiten imágenes";
    if (f.size > 5 * 1024 * 1024) return "La imagen no puede superar los 5MB";
    return null;
  };

  const handleFile = (f: File) => {
    const error = validateFile(f);
    if (error) {
      setMessage({ type: "error", text: error });
      setFile(null);
      return;
    }
    setMessage(null);
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    setMessage(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/profile", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage({ type: "error", text: data.error ?? "Error al subir" });
      } else {
        setMessage({ type: "success", text: "Foto actualizada correctamente" });
        setCurrentPhoto(`/api/profile/download?t=${Date.now()}`);
        setFile(null);
        setPreview(null);
      }
    } catch {
      setMessage({ type: "error", text: "Error de conexión" });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="glass-card p-6">
      <h3 className="font-display font-semibold text-base text-text-primary mb-4 flex items-center gap-2">
        <Camera size={18} className="text-accent-cyan" />
        Foto de Perfil
      </h3>

      {currentPhoto && (
        <div className="mb-4 flex justify-center">
          <img
            src={currentPhoto}
            alt="Foto de perfil actual"
            className="w-32 h-32 sm:w-40 sm:h-40 rounded-full object-cover border-2 border-accent-cyan"
          />
        </div>
      )}

      <div
        onClick={() => inputRef.current?.click()}
        className="border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors border-border-glass hover:border-accent-cyan"
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          hidden
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) handleFile(f);
          }}
        />
        {preview ? (
          <img
            src={preview}
            alt="Vista previa"
            className="w-24 h-24 sm:w-32 sm:h-32 rounded-full object-cover mx-auto mb-2"
          />
        ) : (
          <Upload size={32} className="mx-auto mb-2 text-text-muted" />
        )}
        <p className="font-body text-sm text-text-muted">
          {file ? file.name : "Haz clic para seleccionar una foto"}
        </p>
        <p className="font-mono text-xs text-text-muted mt-1">
          JPG o PNG · Máx 5MB
        </p>
      </div>

      {file && !uploading && (
        <button
          onClick={handleUpload}
          className="w-full mt-4 glow-btn flex items-center justify-center gap-2"
        >
          <Upload size={16} />
          Subir foto
        </button>
      )}

      {uploading && (
        <div className="mt-4">
          <div className="h-2 bg-bg-glass rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-accent-cyan to-accent-purple rounded-full animate-pulse w-full" />
          </div>
          <p className="font-mono text-xs text-text-muted text-center mt-1">Subiendo...</p>
        </div>
      )}

      {message && (
        <p className={`mt-3 font-body text-sm text-center ${message.type === "success" ? "text-green-500" : "text-red-500"}`}>
          {message.text}
        </p>
      )}
    </div>
  );
}
