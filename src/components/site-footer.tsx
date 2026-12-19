import Link from "next/link";
import { getDictionary } from "@/lib/i18n";
import { getLocale } from "@/lib/i18n/server";
import { getSettings } from "@/lib/queries";

export async function SiteFooter() {
  const [settings, locale] = await Promise.all([getSettings(), getLocale()]);
  const t = getDictionary(locale);

  return (
    <footer className="mt-20 border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          &copy; {new Date().getFullYear()}{" "}
          {settings?.store_name ?? "Template Store"}. {t.footer.madeWith}
        </p>
        <div className="flex gap-6">
          <Link href="/shop" className="hover:text-foreground">
            Shop
          </Link>
          {settings?.whatsapp && (
            <a
              href={`https://wa.me/${settings.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="hover:text-foreground"
            >
              {t.footer.whatsapp}
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
