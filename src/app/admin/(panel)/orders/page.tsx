import { updateOrderStatus } from "@/app/admin/actions";
import { createClient } from "@/lib/supabase/server";
import { formatIDR } from "@/lib/types";

const STATUSES = [
  ["pending", "Baru"],
  ["paid", "Dibayar"],
  ["shipped", "Dikirim"],
  ["completed", "Selesai"],
  ["cancelled", "Batal"],
] as const;

export default async function AdminOrdersPage() {
  const supabase = await createClient();
  const { data: orders } = await supabase
    .from("orders")
    .select(
      "id, order_number, customer_name, phone, address, note, total, status, created_at, order_items(product_name, size, color, qty, price)",
    )
    .order("created_at", { ascending: false });

  return (
    <div>
      <h1 className="font-serif text-4xl">Pesanan</h1>

      <div className="mt-8 space-y-4">
        {(orders ?? []).map((order) => (
          <div key={order.id} className="border border-line p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-mono text-sm">{order.order_number}</p>
                <p className="mt-1 font-medium">{order.customer_name}</p>
                <p className="text-xs text-muted">
                  {order.phone} ·{" "}
                  {new Date(order.created_at).toLocaleString("id-ID")}
                </p>
              </div>
              <div className="text-right">
                <p className="text-lg">{formatIDR(order.total)}</p>
                <form action={updateOrderStatus} className="mt-2 flex items-center gap-2">
                  <input type="hidden" name="id" value={order.id} />
                  <select
                    name="status"
                    defaultValue={order.status}
                    className="border border-line bg-transparent px-2 py-1 text-xs uppercase tracking-widest outline-none focus:border-foreground"
                  >
                    {STATUSES.map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                  <button className="text-xs uppercase tracking-widest text-muted hover:text-foreground">
                    Simpan
                  </button>
                </form>
              </div>
            </div>

            <p className="mt-3 text-sm text-muted">{order.address}</p>
            {order.note && (
              <p className="text-sm text-muted">Catatan: {order.note}</p>
            )}

            <ul className="mt-3 space-y-1 border-t border-line pt-3 text-sm">
              {(order.order_items ?? []).map((item, index) => (
                <li key={index} className="flex justify-between gap-3">
                  <span className="text-muted">
                    {item.product_name}
                    {[item.size, item.color].filter(Boolean).length > 0 &&
                      ` (${[item.size, item.color].filter(Boolean).join(", ")})`}{" "}
                    × {item.qty}
                  </span>
                  <span>{formatIDR(item.price * item.qty)}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {(orders ?? []).length === 0 && (
          <p className="text-sm text-muted">Belum ada pesanan.</p>
        )}
      </div>
    </div>
  );
}
