export default function Loading() {
  return (
    <div className="min-h-screen bg-bg-primary animate-pulse">
      <div className="h-16 bg-bg-secondary" />

      <div className="min-h-screen flex flex-col items-center justify-center gap-6 px-4">
        <div className="h-8 w-48 max-w-full rounded-full bg-bg-secondary" />
        <div className="h-16 w-96 max-w-full rounded-lg bg-bg-secondary" />
        <div className="h-8 w-72 max-w-full rounded bg-bg-secondary" />
        <div className="h-6 w-80 max-w-full rounded bg-bg-secondary" />
        <div className="flex flex-wrap justify-center gap-4">
          <div className="h-12 w-36 max-w-full rounded-lg bg-bg-secondary" />
          <div className="h-12 w-36 max-w-full rounded-lg bg-bg-secondary" />
        </div>
      </div>
    </div>
  );
}
