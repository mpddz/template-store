"use server";

import { createClient } from "@/lib/supabase/server";

export type CheckoutInput = {
  items: { variantId: string; qty: number }[];
  name: string;
  phone: string;
  address: string;
  note?: string;
};

export type CheckoutResult =
  | { ok: true; orderNumber: string }
  | { ok: false; error: string };

export async function createOrder(input: CheckoutInput): Promise<CheckoutResult> {
  if (input.items.length === 0) return { ok: false, error: "Keranjang kosong." };
  if (!input.name.trim() || !input.phone.trim() || !input.address.trim()) {
    return { ok: false, error: "Lengkapi nama, nomor HP, dan alamat." };
  }

  const supabase = await createClient();
  const ids = input.items.map((i) => i.variantId);
  const { data: variants } = await supabase
    .from("product_variants")
    .select("id, stock, size, color, products(name, price)")
    .in("id", ids);

  const rows: {
    variant_id: string;
    product_name: string;
    size: string | null;
    color: string | null;
    price: number;
    qty: number;
  }[] = [];
  let total = 0;

  for (const item of input.items) {
    const variant = variants?.find((v) => v.id === item.variantId);
    const product = variant?.products as unknown as {
      name: string;
      price: number;
    } | null;

    if (!variant || !product) {
      return { ok: false, error: "Ada produk yang tidak valid di keranjang." };
    }
    if (variant.stock < item.qty) {
      return {
        ok: false,
        error: `Stok ${product.name} tidak cukup (tersisa ${variant.stock}).`,
      };
    }

    rows.push({
      variant_id: variant.id,
      product_name: product.name,
      size: variant.size,
      color: variant.color,
      price: product.price,
      qty: item.qty,
    });
    total += product.price * item.qty;
  }

  const orderId = crypto.randomUUID();
  const orderNumber =
    "TRX-" +
    crypto.randomUUID().replaceAll("-", "").slice(0, 8).toUpperCase();

  const { error: orderError } = await supabase.from("orders").insert({
    id: orderId,
    order_number: orderNumber,
    customer_name: input.name.trim(),
    phone: input.phone.trim(),
    address: input.address.trim(),
    note: input.note?.trim() || null,
    total,
  });

  if (orderError) {
    return { ok: false, error: "Gagal membuat pesanan. Coba lagi." };
  }

  const { error: itemsError } = await supabase
    .from("order_items")
    .insert(rows.map((row) => ({ ...row, order_id: orderId })));

  if (itemsError) {
    return { ok: false, error: "Gagal menyimpan item pesanan." };
  }

  return { ok: true, orderNumber };
}
