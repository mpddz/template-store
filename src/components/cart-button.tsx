"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import {
  cartCount,
  getCartServerSnapshot,
  getCartSnapshot,
  subscribeCart,
} from "@/lib/cart";

export function CartButton() {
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
      Cart
      {count > 0 && (
        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-xs font-medium text-white">
          {count}
        </span>
      )}
    </Link>
  );
}
