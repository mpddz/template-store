"use client";

import { useTransition } from "react";
import { deleteProduct } from "@/app/admin/actions";

export function DeleteProductButton({ id }: { id: string }) {
  const [pending, startTransition] = useTransition();

  return (
    <button
      onClick={() => {
        if (!confirm("Hapus produk ini beserta foto dan variannya?")) return;
        startTransition(async () => {
          await deleteProduct(id);
        });
      }}
      disabled={pending}
      className="text-xs uppercase tracking-widest text-muted transition-colors hover:text-accent disabled:opacity-40"
    >
      {pending ? "..." : "Hapus"}
    </button>
  );
}
