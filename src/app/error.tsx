"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-32 text-center sm:px-6">
      <h1 className="font-serif text-3xl">Terjadi kesalahan</h1>
      <p className="text-muted">
        Ada yang tidak beres saat memuat halaman ini. Coba lagi sebentar.
      </p>
      {error.digest && (
        <p className="font-mono text-xs text-muted">kode: {error.digest}</p>
      )}
      <button
        onClick={reset}
        className="mt-2 bg-foreground px-6 py-3 text-sm uppercase tracking-widest text-background hover:opacity-80"
      >
        Coba Lagi
      </button>
    </div>
  );
}
