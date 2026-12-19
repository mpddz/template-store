"use client";

import Image from "next/image";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { useLocale } from "@/components/providers";
import {
  cartTotal,
  getCartServerSnapshot,
  getCartSnapshot,
  removeFromCart,
  subscribeCart,
  updateQty,
} from "@/lib/cart";
import { getDictionary } from "@/lib/i18n";
import { formatIDR } from "@/lib/types";

export default function CartPage() {
  const locale = useLocale();
  const t = getDictionary(locale);
  const items = useSyncExternalStore(
    subscribeCart,
    getCartSnapshot,
    getCartServerSnapshot,
  );

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-24 text-center sm:px-6">
        <h1 className="font-serif text-4xl">{t.cart.emptyTitle}</h1>
        <p className="text-muted">{t.cart.emptyDesc}</p>
        <Link
          href="/shop"
          className="mt-2 bg-foreground px-6 py-3 text-sm uppercase tracking-widest text-background hover:opacity-80"
        >
          {t.cart.start}
        </Link>
      </div>
    );
  }

  const total = cartTotal(items);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-serif text-4xl">{t.cart.title}</h1>

      <div className="mt-8 divide-y divide-line border-y border-line">
        {items.map((item) => (
          <div key={item.variantId} className="flex gap-4 py-4">
            <div className="relative h-24 w-20 shrink-0 overflow-hidden bg-line/40">
              {item.image && (
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              )}
            </div>

            <div className="flex flex-1 flex-col justify-between">
              <div>
                <Link
                  href={`/product/${item.slug}`}
                  className="font-medium hover:text-accent"
                >
                  {item.name}
                </Link>
                <p className="text-sm text-muted">
                  {[item.size, item.color].filter(Boolean).join(" / ") ||
                    t.product.defaultVariant}
                </p>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center border border-line text-sm">
                  <button
                    className="px-2 py-1 text-muted hover:text-foreground"
                    onClick={() => updateQty(item.variantId, item.qty - 1)}
                  >
                    −
                  </button>
                  <span className="w-6 text-center">{item.qty}</span>
                  <button
                    className="px-2 py-1 text-muted hover:text-foreground"
                    onClick={() => updateQty(item.variantId, item.qty + 1)}
                  >
                    +
                  </button>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm">
                    {formatIDR(item.price * item.qty)}
                  </span>
                  <button
                    onClick={() => removeFromCart(item.variantId)}
                    className="text-xs uppercase tracking-widest text-muted hover:text-accent"
                  >
                    {t.cart.remove}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <span className="text-sm uppercase tracking-widest text-muted">
          {t.cart.subtotal}
        </span>
        <span className="text-xl">{formatIDR(total)}</span>
      </div>

      <Link
        href="/checkout"
        className="mt-6 block bg-foreground py-3 text-center text-sm uppercase tracking-widest text-background hover:opacity-80"
      >
        {t.cart.checkout}
      </Link>
    </div>
  );
}
