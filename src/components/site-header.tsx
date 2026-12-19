import Image from "next/image";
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
        <div className="relative mx-auto flex h-16 max-w-6xl items-center px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2 font-serif text-xl tracking-wide">
            {settings?.logo_url ? (
              <Image
                src={settings.logo_url}
                alt={name}
                width={140}
                height={36}
                className="h-9 w-auto object-contain"
              />
            ) : (
              name
            )}
          </Link>

          <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 text-sm uppercase tracking-widest text-muted sm:flex">
            <Link href="/" className="transition-colors hover:text-foreground">
              {t.nav.home}
              <LinkPending variant="dot" />
            </Link>
            <Link
              href="/shop"
              className="transition-colors hover:text-foreground"
            >
              {t.nav.shop}
              <LinkPending variant="dot" />
            </Link>
            <Link href="/about" className="transition-colors hover:text-foreground">
              {t.nav.about}
              <LinkPending variant="dot" />
            </Link>
          </nav>

          <div className="ml-auto flex items-center gap-3">
            <LanguageToggle />
            <ThemeToggle />
            <CartButton />
          </div>
        </div>
      </header>
    </HideOnScroll>
  );
}
