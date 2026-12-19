import Link from "next/link";
import { getSettings } from "@/lib/queries";

export async function SiteFooter() {
  const settings = await getSettings();

  return (
    <footer className="mt-20 border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          &copy; {new Date().getFullYear()} {settings?.store_name ?? "Template Store"}.
          Dibuat dengan Next.js &amp; Supabase.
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
              WhatsApp
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
