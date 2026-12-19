import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function AdminDashboardPage() {
  const supabase = await createClient();

  const [products, orders, pendingOrders] = await Promise.all([
    supabase.from("products").select("id", { count: "exact", head: true }),
    supabase.from("orders").select("id", { count: "exact", head: true }),
    supabase
      .from("orders")
      .select("id", { count: "exact", head: true })
      .eq("status", "pending"),
  ]);

  const stats = [
    { label: "Produk", value: products.count ?? 0, href: "/admin/products" },
    { label: "Pesanan", value: orders.count ?? 0, href: "/admin/orders" },
    {
      label: "Pesanan Baru",
      value: pendingOrders.count ?? 0,
      href: "/admin/orders",
    },
  ];

  return (
    <div>
      <h1 className="font-serif text-4xl">Dashboard</h1>
      <p className="mt-1 text-sm text-muted">
        Ringkasan toko kamu hari ini.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="group border border-line p-6 transition-colors hover:border-foreground"
          >
            <p className="text-4xl font-serif">{stat.value}</p>
            <p className="mt-1 text-sm uppercase tracking-widest text-muted group-hover:text-foreground">
              {stat.label}
            </p>
          </Link>
        ))}
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <Link
          href="/admin/products/new"
          className="border border-line p-6 transition-colors hover:border-foreground"
        >
          <h2 className="font-serif text-xl">Tambah Produk</h2>
          <p className="mt-1 text-sm text-muted">
            Upload produk baru lengkap dengan foto dan varian.
          </p>
        </Link>

        <Link
          href="/admin/settings"
          className="border border-line p-6 transition-colors hover:border-foreground"
        >
          <h2 className="font-serif text-xl">Pengaturan Toko</h2>
          <p className="mt-1 text-sm text-muted">
            Nama toko, WhatsApp, dan rekening bank.
          </p>
        </Link>
      </div>
    </div>
  );
}
