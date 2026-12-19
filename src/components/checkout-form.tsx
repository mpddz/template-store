"use client";

import { useRouter } from "next/navigation";
import { useSyncExternalStore, useState } from "react";
import { createOrder, type CheckoutErrorCode } from "@/app/actions";
import { useLocale } from "@/components/providers";
import {
  cartTotal,
  clearCart,
  getCartServerSnapshot,
  getCartSnapshot,
  subscribeCart,
} from "@/lib/cart";
import { getDictionary } from "@/lib/i18n";
import { formatIDR } from "@/lib/types";

function errorMessage(
  t: ReturnType<typeof getDictionary>,
  code: CheckoutErrorCode,
  name?: string,
  stock?: number,
) {
  if (code === "insufficient_stock") {
    return t.errors.insufficient_stock(name ?? "", stock ?? 0);
  }
  return t.errors[code];
}

export function CheckoutForm({ bankAccount }: { bankAccount: string | null }) {
  const router = useRouter();
  const locale = useLocale();
  const t = getDictionary(locale);
  const items = useSyncExternalStore(
    subscribeCart,
    getCartSnapshot,
    getCartServerSnapshot,
  );
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const result = await createOrder({
      items: items.map((i) => ({ variantId: i.variantId, qty: i.qty })),
      name,
      phone,
      address,
      note,
    });

    if (!result.ok) {
      setError(errorMessage(t, result.code, result.name, result.stock));
      setLoading(false);
      return;
    }

    clearCart();
    router.push(`/checkout/success?order=${result.orderNumber}`);
  }

  if (items.length === 0) {
    return <p className="mt-8 text-muted">{t.checkout.emptyCart}</p>;
  }

  const total = cartTotal(items);

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-8 grid gap-10 lg:grid-cols-[1fr_320px]"
    >
      <div className="space-y-4">
        <label className="block">
          <span className="mb-1 block text-xs uppercase tracking-widest text-muted">
            {t.checkout.name}
          </span>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-line bg-transparent px-4 py-3 outline-none focus:border-foreground"
          />
        </label>

        <label className="block">
          <span className="mb-1 block text-xs uppercase tracking-widest text-muted">
            {t.checkout.phone}
          </span>
          <input
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            inputMode="tel"
            className="w-full border border-line bg-transparent px-4 py-3 outline-none focus:border-foreground"
          />
        </label>

        <label className="block">
          <span className="mb-1 block text-xs uppercase tracking-widest text-muted">
            {t.checkout.address}
          </span>
          <textarea
            required
            rows={3}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full border border-line bg-transparent px-4 py-3 outline-none focus:border-foreground"
          />
        </label>

        <label className="block">
          <span className="mb-1 block text-xs uppercase tracking-widest text-muted">
            {t.checkout.note}
          </span>
          <input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="w-full border border-line bg-transparent px-4 py-3 outline-none focus:border-foreground"
          />
        </label>
      </div>

      <aside className="h-fit border border-line p-6">
        <h2 className="font-serif text-xl">{t.checkout.summary}</h2>
        <ul className="mt-4 space-y-3 text-sm">
          {items.map((item) => (
            <li key={item.variantId} className="flex justify-between gap-3">
              <span className="text-muted">
                {item.name}
                {[item.size, item.color].filter(Boolean).length > 0 &&
                  ` (${[item.size, item.color].filter(Boolean).join(", ")})`}{" "}
                × {item.qty}
              </span>
              <span>{formatIDR(item.price * item.qty)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex justify-between border-t border-line pt-4">
          <span className="text-sm uppercase tracking-widest text-muted">
            {t.checkout.total}
          </span>
          <span className="text-lg">{formatIDR(total)}</span>
        </div>

        {bankAccount && (
          <p className="mt-4 text-xs text-muted">
            {t.checkout.transferTo} <br />
            <span className="text-foreground">{bankAccount}</span>
          </p>
        )}

        {error && <p className="mt-4 text-sm text-accent">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="mt-6 w-full bg-foreground py-3 text-sm uppercase tracking-widest text-background transition-opacity hover:opacity-80 disabled:opacity-40"
        >
          {loading ? t.checkout.processing : t.checkout.submit}
        </button>
      </aside>
    </form>
  );
}
