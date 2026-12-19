"use client";

import { useActionState } from "react";
import type { FormState } from "@/app/admin/actions";

type Props = {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  categories: { id: string; name: string }[];
  product?: {
    name: string;
    price: number;
    description: string | null;
    category_id: string | null;
    active: boolean;
  };
  submitLabel: string;
};

export function ProductForm({ action, categories, product, submitLabel }: Props) {
  const [state, formAction, pending] = useActionState(action, null);

  return (
    <form action={formAction} className="mt-6 max-w-xl space-y-4">
      <label className="block">
        <span className="mb-1 block text-xs uppercase tracking-widest text-muted">
          Nama Produk
        </span>
        <input
          name="name"
          required
          defaultValue={product?.name}
          className="w-full border border-line bg-transparent px-4 py-3 outline-none focus:border-foreground"
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-xs uppercase tracking-widest text-muted">
            Harga (Rp)
          </span>
          <input
            name="price"
            type="number"
            min={0}
            required
            defaultValue={product?.price}
            className="w-full border border-line bg-transparent px-4 py-3 outline-none focus:border-foreground"
          />
        </label>

        <label className="block">
          <span className="mb-1 block text-xs uppercase tracking-widest text-muted">
            Kategori
          </span>
          <select
            name="category_id"
            defaultValue={product?.category_id ?? ""}
            className="w-full border border-line bg-transparent px-4 py-3 outline-none focus:border-foreground"
          >
            <option value="">Tanpa kategori</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="block">
        <span className="mb-1 block text-xs uppercase tracking-widest text-muted">
          Deskripsi
        </span>
        <textarea
          name="description"
          rows={4}
          defaultValue={product?.description ?? ""}
          className="w-full border border-line bg-transparent px-4 py-3 outline-none focus:border-foreground"
        />
      </label>

      <label className="flex items-center gap-2 text-sm">
        <input
          name="active"
          type="checkbox"
          defaultChecked={product?.active ?? true}
          className="accent-foreground"
        />
        Tampilkan di toko
      </label>

      {state?.error && <p className="text-sm text-accent">{state.error}</p>}
      {state?.ok && <p className="text-sm text-green-600">Tersimpan.</p>}

      <button
        type="submit"
        disabled={pending}
        className="bg-foreground px-6 py-3 text-sm uppercase tracking-widest text-background transition-opacity hover:opacity-80 disabled:opacity-40"
      >
        {pending ? "Menyimpan..." : submitLabel}
      </button>
    </form>
  );
}
