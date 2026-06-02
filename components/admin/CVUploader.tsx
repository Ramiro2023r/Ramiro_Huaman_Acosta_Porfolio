"use client";

import { useState, useEffect, useRef } from "react";
import { Upload, Download, FileText } from "lucide-react";

interface CVInfo {
  url: string | null;
  filename: string;
  uploadedAt: string;
}

export default function CVUploader() {
  const [cv, setCv] = useState<CVInfo | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);

  useEffect(() => {
    fetch("/api/cv")
      .then((r) => r.json())
      .then((data) => {
        if (data.url) setCv(data);
      })
      .catch(() => {});
  }, []);

  const validateFile = (f: File): string | null => {
    if (f.type !== "application/pdf")
      return "Solo se permiten archivos PDF";
    if (!f.name.toLowerCase().endsWith(".pdf"))
      return "La extensión debe ser .pdf";
    if (f.size > 10 * 1024 * 1024)
      return "El archivo no puede superar los 10MB";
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
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  };

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    setMessage(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/cv", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage({ type: "error", text: data.error ?? "Error al subir" });
      } else {
        setMessage({
          type: "success",
          text: "CV actualizado correctamente",
        });
        setCv({ url: data.url, filename: data.filename, uploadedAt: data.uploadedAt });
        setFile(null);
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
        <FileText size={18} className="text-accent-cyan" />
        Gestión de CV
      </h3>

      {cv && (
        <div className="flex items-center justify-between mb-4 p-3 bg-bg-glass rounded-lg">
          <div>
            <p className="font-body text-sm text-text-primary">{cv.filename}</p>
            <p className="font-mono text-xs text-text-muted">
              Subido: {new Date(cv.uploadedAt).toLocaleDateString("es-PE")}
            </p>
          </div>
          {cv.url ? (
            <a
              href="/api/cv/download"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-xs font-mono text-accent-cyan hover:underline"
            >
              <Download size={14} />
              Descargar
            </a>
          ) : (
            <span className="flex items-center gap-1 text-xs font-mono text-text-muted">
              <Download size={14} />
              No disponible
            </span>
          )}
        </div>
      )}

      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
          dragOver
            ? "border-accent-cyan bg-[rgba(0,212,255,0.06)]"
            : "border-border-glass hover:border-accent-cyan"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,application/pdf"
          hidden
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) handleFile(f);
          }}
        />
        <Upload
          size={32}
          className="mx-auto mb-2 text-text-muted"
        />
        <p className="font-body text-sm text-text-muted">
          {file ? file.name : "Arrastra un PDF o haz clic para seleccionar"}
        </p>
        <p className="font-mono text-xs text-text-muted mt-1">
          Solo PDF · Máx 10MB
        </p>
      </div>

      {file && !uploading && (
        <button
          onClick={handleUpload}
          className="w-full mt-4 glow-btn flex items-center justify-center gap-2"
        >
          <Upload size={16} />
          Subir CV
        </button>
      )}

      {uploading && (
        <div className="mt-4">
          <div className="h-2 bg-bg-glass rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-accent-cyan to-accent-purple rounded-full animate-pulse w-full" />
          </div>
          <p className="font-mono text-xs text-text-muted text-center mt-1">
            Subiendo...
          </p>
        </div>
      )}

      {message && (
        <p
          className={`mt-3 font-body text-sm text-center ${
            message.type === "success" ? "text-green-500" : "text-red-500"
          }`}
        >
          {message.text}
        </p>
      )}
    </div>
  );
}
