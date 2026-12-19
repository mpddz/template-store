import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-32 text-center sm:px-6">
      <p className="font-serif text-6xl">404</p>
      <h1 className="font-serif text-3xl">Halaman tidak ditemukan</h1>
      <p className="text-muted">
        Halaman yang kamu cari tidak ada atau sudah dipindah.
      </p>
      <Link
        href="/"
        className="mt-2 bg-foreground px-6 py-3 text-sm uppercase tracking-widest text-background hover:opacity-80"
      >
        Kembali ke Home
      </Link>
    </div>
  );
}
