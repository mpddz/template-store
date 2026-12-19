import Link from "next/link";
import { LogoutButton } from "@/components/logout-button";
import { createClient } from "@/lib/supabase/server";

export default async function AdminPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-4xl">Dashboard</h1>
          <p className="mt-1 text-sm text-muted">
            Masuk sebagai {user?.email}
          </p>
        </div>
        <LogoutButton />
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Link
          href="/admin/products"
          className="group border border-line p-6 transition-colors hover:border-foreground"
        >
          <h2 className="font-serif text-xl group-hover:text-accent">Produk</h2>
          <p className="mt-1 text-sm text-muted">
            Tambah, ubah, dan atur stok produk.
          </p>
        </Link>

        <Link
          href="/admin/orders"
          className="group border border-line p-6 transition-colors hover:border-foreground"
        >
          <h2 className="font-serif text-xl group-hover:text-accent">Pesanan</h2>
          <p className="mt-1 text-sm text-muted">
            Lihat pesanan masuk dan ubah statusnya.
          </p>
        </Link>

        <Link
          href="/admin/settings"
          className="group border border-line p-6 transition-colors hover:border-foreground"
        >
          <h2 className="font-serif text-xl group-hover:text-accent">
            Pengaturan
          </h2>
          <p className="mt-1 text-sm text-muted">
            Nama toko, WhatsApp, rekening bank.
          </p>
        </Link>
      </div>
    </div>
  );
}
