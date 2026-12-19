import type { CartItem } from "@/lib/types";

const CART_KEY = "template-store-cart";
const CART_EVENT = "cart-change";
const EMPTY_CART: CartItem[] = [];

export function getCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(CART_KEY) ?? "[]") as CartItem[];
  } catch {
    return [];
  }
}

// Stable snapshot for useSyncExternalStore (same reference until cart changes)
let snapshotCache: CartItem[] = EMPTY_CART;
let snapshotRaw = "";

export function getCartSnapshot(): CartItem[] {
  const raw = localStorage.getItem(CART_KEY) ?? "[]";
  if (raw !== snapshotRaw) {
    snapshotRaw = raw;
    snapshotCache = JSON.parse(raw) as CartItem[];
  }
  return snapshotCache;
}

export function getCartServerSnapshot(): CartItem[] {
  return EMPTY_CART;
}

export function subscribeCart(callback: () => void) {
  window.addEventListener(CART_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CART_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function saveCart(items: CartItem[]) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event(CART_EVENT));
}

export function addToCart(item: CartItem) {
  const items = getCart();
  const existing = items.find((i) => i.variantId === item.variantId);
  if (existing) {
    existing.qty += item.qty;
  } else {
    items.push(item);
  }
  saveCart(items);
}

export function updateQty(variantId: string, qty: number) {
  const items = getCart()
    .map((i) => (i.variantId === variantId ? { ...i, qty } : i))
    .filter((i) => i.qty > 0);
  saveCart(items);
}

export function removeFromCart(variantId: string) {
  saveCart(getCart().filter((i) => i.variantId !== variantId));
}

export function clearCart() {
  saveCart([]);
}

export function cartTotal(items: CartItem[]) {
  return items.reduce((sum, i) => sum + i.price * i.qty, 0);
}

export function cartCount(items: CartItem[]) {
  return items.reduce((sum, i) => sum + i.qty, 0);
}

export { CART_EVENT };
