import Link from "next/link";
import { LogoutButton } from "@/components/logout-button";

const LINKS = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/products", label: "Produk" },
  { href: "/admin/orders", label: "Pesanan" },
  { href: "/admin/settings", label: "Pengaturan" },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 lg:flex-row">
      <aside className="shrink-0 lg:w-48">
        <p className="font-serif text-2xl">Admin</p>
        <nav className="mt-4 flex flex-wrap gap-2 lg:flex-col">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="border border-line px-4 py-2 text-sm uppercase tracking-widest text-muted transition-colors hover:border-foreground hover:text-foreground lg:border-0 lg:px-0 lg:py-1"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="mt-6 flex flex-col gap-2">
          <Link
            href="/"
            className="text-sm text-muted hover:text-foreground"
          >
            ← Lihat toko
          </Link>
          <LogoutButton />
        </div>
      </aside>

      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
