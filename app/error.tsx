"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-bg-primary px-4">
      <h1 className="font-display font-bold text-4xl text-accent-cyan mb-4">
        Oops!
      </h1>
      <p className="font-body text-text-muted text-center max-w-md mb-6">
        Algo salió mal. Por favor, intenta de nuevo.
      </p>
      <button
        onClick={reset}
        className="glow-btn"
      >
        Reintentar
      </button>
    </div>
  );
}
