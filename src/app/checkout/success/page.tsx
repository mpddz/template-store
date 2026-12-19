import Link from "next/link";
import { getSettings } from "@/lib/queries";

export default async function CheckoutSuccessPage({
  searchParams,
}: PageProps<"/checkout/success">) {
  const params = await searchParams;
  const orderNumber =
    typeof params.order === "string" ? params.order : "TRX-XXXXXXXX";
  const settings = await getSettings();

  const wa = settings?.whatsapp?.replace(/\D/g, "");
  const waMessage = encodeURIComponent(
    `Halo, saya sudah membuat pesanan ${orderNumber}. Mohon informasi pembayaran dan pengiriman.`,
  );

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-24 text-center sm:px-6">
      <p className="text-xs uppercase tracking-[0.3em] text-muted">
        Terima kasih
      </p>
      <h1 className="font-serif text-4xl">Pesanan Diterima</h1>
      <p className="text-muted">
        Nomor pesananmu:
        <br />
        <span className="mt-1 inline-block border border-line px-4 py-2 font-mono text-foreground">
          {orderNumber}
        </span>
      </p>
      {settings?.bank_account && (
        <p className="text-sm text-muted">
          Transfer ke:{" "}
          <span className="text-foreground">{settings.bank_account}</span>
        </p>
      )}
      <p className="text-sm text-muted">
        Konfirmasi pembayaran lewat WhatsApp dengan menyertakan nomor pesanan.
      </p>

      <div className="mt-2 flex gap-3">
        {wa && (
          <a
            href={`https://wa.me/${wa}?text=${waMessage}`}
            target="_blank"
            rel="noreferrer"
            className="bg-foreground px-6 py-3 text-sm uppercase tracking-widest text-background hover:opacity-80"
          >
            Konfirmasi via WhatsApp
          </a>
        )}
        <Link
          href="/shop"
          className="border border-line px-6 py-3 text-sm uppercase tracking-widest text-muted hover:border-foreground hover:text-foreground"
        >
          Belanja Lagi
        </Link>
      </div>
    </div>
  );
}
