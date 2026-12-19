import Link from "next/link";
import { LinkPending } from "@/components/link-pending";
import { getSettings } from "@/lib/queries";
import { CartButton } from "@/components/cart-button";

export async function SiteHeader() {
  const settings = await getSettings();
  const name = settings?.store_name ?? "Template Store";

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="font-serif text-xl tracking-wide">
          {name}
        </Link>

        <nav className="hidden items-center gap-8 text-sm uppercase tracking-widest text-muted sm:flex">
          <Link href="/shop" className="transition-colors hover:text-foreground">
            Shop
            <LinkPending variant="dot" />
          </Link>
          <Link href="/#categories" className="transition-colors hover:text-foreground">
            Kategori
          </Link>
          <Link href="/#about" className="transition-colors hover:text-foreground">
            Tentang
          </Link>
        </nav>

        <CartButton />
      </div>
    </header>
  );
}
