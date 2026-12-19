"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { useLocale } from "@/components/providers";
import { getDictionary } from "@/lib/i18n";
import {
  cartCount,
  getCartServerSnapshot,
  getCartSnapshot,
  subscribeCart,
} from "@/lib/cart";

export function CartButton() {
  const locale = useLocale();
  const t = getDictionary(locale);
  const items = useSyncExternalStore(
    subscribeCart,
    getCartSnapshot,
    getCartServerSnapshot,
  );
  const count = cartCount(items);

  return (
    <Link
      href="/cart"
      className="relative flex items-center gap-2 text-sm uppercase tracking-widest text-muted transition-colors hover:text-foreground"
    >
      {t.nav.cart}
      {count > 0 && (
        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-xs font-medium text-white">
          {count}
        </span>
      )}
    </Link>
  );
}
