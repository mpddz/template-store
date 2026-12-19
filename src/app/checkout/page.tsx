import { CheckoutForm } from "@/components/checkout-form";
import { getDictionary } from "@/lib/i18n";
import { getLocale } from "@/lib/i18n/server";
import { getSettings } from "@/lib/queries";

export default async function CheckoutPage() {
  const [settings, locale] = await Promise.all([getSettings(), getLocale()]);
  const t = getDictionary(locale);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-serif text-4xl">{t.checkout.title}</h1>
      <p className="mt-2 text-muted">{t.checkout.desc}</p>

      <CheckoutForm bankAccount={settings?.bank_account ?? null} />
    </div>
  );
}
