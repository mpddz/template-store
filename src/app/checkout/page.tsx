import { CheckoutForm } from "@/components/checkout-form";
import { getSettings } from "@/lib/queries";

export default async function CheckoutPage() {
  const settings = await getSettings();

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-serif text-4xl">Checkout</h1>
      <p className="mt-2 text-muted">
        Isi data pengiriman. Setelah pesanan dibuat, kamu akan menerima nomor
        pesanan dan instruksi pembayaran.
      </p>

      <CheckoutForm
        bankAccount={settings?.bank_account ?? null}
      />
    </div>
  );
}
