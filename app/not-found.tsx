import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-bg-primary flex flex-col items-center justify-center px-4 text-center">
      <h1 className="font-display font-bold text-6xl sm:text-8xl text-accent-cyan mb-4">
        404
      </h1>
      <p className="font-body text-lg text-text-muted mb-8 max-w-md">
        Página no encontrada. El recurso que buscas no existe o fue movido.
      </p>
      <Link
        href="/"
        className="glow-btn inline-flex items-center gap-2 font-body text-sm"
      >
        Volver al inicio
      </Link>
    </div>
  );
}
