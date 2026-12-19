import { cookies, headers } from "next/headers";
import {
  DEFAULT_LOCALE,
  isLocale,
  LOCALE_COOKIE,
  type Locale,
} from "@/lib/i18n";

/**
 * Locale resolution order:
 * 1. The visitor's saved choice (cookie)
 * 2. Country from a CDN/proxy header (Vercel / Cloudflare): ID -> Indonesian, other -> English
 * 3. The browser's Accept-Language preference
 * 4. English as the global default
 */
export async function getLocale(): Promise<Locale> {
  const [cookieStore, headerList] = await Promise.all([cookies(), headers()]);

  const cookie = cookieStore.get(LOCALE_COOKIE)?.value;
  if (isLocale(cookie)) return cookie;

  const country = (
    headerList.get("x-vercel-ip-country") ??
    headerList.get("cf-ipcountry") ??
    ""
  ).toUpperCase();
  if (country === "ID") return "id";
  if (country) return "en";

  const accept = (headerList.get("accept-language") ?? "").toLowerCase();
  if (accept.startsWith("id") || accept.includes(",id")) return "id";

  return DEFAULT_LOCALE;
}
