import Link from "next/link";
import { CartButton } from "@/components/cart-button";
import { HideOnScroll } from "@/components/hide-on-scroll";
import { LanguageToggle } from "@/components/language-toggle";
import { LinkPending } from "@/components/link-pending";
import { ThemeToggle } from "@/components/theme-toggle";
import { getDictionary } from "@/lib/i18n";
import { getLocale } from "@/lib/i18n/server";
import { getSettings } from "@/lib/queries";

export async function SiteHeader() {
  const [settings, locale] = await Promise.all([getSettings(), getLocale()]);
  const t = getDictionary(locale);
  const name = settings?.store_name ?? "Template Store";

  return (
    <HideOnScroll>
      <header className="border-b border-line bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="font-serif text-xl tracking-wide">
            {name}
          </Link>

          <nav className="hidden items-center gap-8 text-sm uppercase tracking-widest text-muted sm:flex">
            <Link
              href="/shop"
              className="transition-colors hover:text-foreground"
            >
              {t.nav.shop}
              <LinkPending variant="dot" />
            </Link>
            <Link
              href="/#categories"
              className="transition-colors hover:text-foreground"
            >
              {t.nav.categories}
              <LinkPending variant="dot" />
            </Link>
            <Link
              href="/#about"
              className="transition-colors hover:text-foreground"
            >
              {t.nav.about}
              <LinkPending variant="dot" />
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <LanguageToggle />
            <ThemeToggle />
            <CartButton />
          </div>
        </div>
      </header>
    </HideOnScroll>
  );
}
