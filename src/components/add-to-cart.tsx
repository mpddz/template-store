"use client";

import { useState } from "react";
import { useLocale } from "@/components/providers";
import { addToCart } from "@/lib/cart";
import { getDictionary } from "@/lib/i18n";
import { formatIDR, type ProductVariant } from "@/lib/types";

type Props = {
  product: {
    id: string;
    name: string;
    slug: string;
    price: number;
    image: string | null;
  };
  variants: ProductVariant[];
};

export function AddToCart({ product, variants }: Props) {
  const locale = useLocale();
  const t = getDictionary(locale);

  const [selected, setSelected] = useState<string | null>(
    variants.find((v) => v.stock > 0)?.id ?? null,
  );
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const variant = variants.find((v) => v.id === selected);

  function handleAdd() {
    if (!variant) return;
    addToCart({
      variantId: variant.id,
      productId: product.id,
      name: product.name,
      slug: product.slug,
      size: variant.size,
      color: variant.color,
      price: product.price,
      qty,
      image: product.image,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="space-y-5">
      {variants.length > 0 && (
        <div>
          <p className="mb-2 text-xs uppercase tracking-widest text-muted">
            {t.product.size}
          </p>
          <div className="flex flex-wrap gap-2">
            {variants.map((v) => {
              const label =
                [v.size, v.color].filter(Boolean).join(" / ") ||
                t.product.defaultVariant;
              const disabled = v.stock === 0;
              return (
                <button
                  key={v.id}
                  disabled={disabled}
                  onClick={() => setSelected(v.id)}
                  className={`border px-4 py-2 text-sm transition-colors ${
                    selected === v.id
                      ? "border-foreground bg-foreground text-background"
                      : "border-line text-muted hover:border-foreground hover:text-foreground"
                  } ${disabled ? "cursor-not-allowed line-through opacity-40" : ""}`}
                >
                  {label}
                </button>
              );
            })}
          </div>
          {variant && (
            <p className="mt-2 text-xs text-muted">
              {t.product.stockLabel(variant.stock)}
            </p>
          )}
        </div>
      )}

      <div className="flex items-center gap-4">
        <div className="flex items-center border border-line">
          <button
            className="px-3 py-2 text-muted hover:text-foreground"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            aria-label={t.addToCart.decrease}
          >
            −
          </button>
          <span className="w-8 text-center text-sm">{qty}</span>
          <button
            className="px-3 py-2 text-muted hover:text-foreground"
            onClick={() =>
              setQty((q) => (variant ? Math.min(q + 1, variant.stock) : q + 1))
            }
            aria-label={t.addToCart.increase}
          >
            +
          </button>
        </div>

        <button
          onClick={handleAdd}
          disabled={!variant}
          className="flex-1 bg-foreground px-6 py-3 text-sm uppercase tracking-widest text-background transition-opacity hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {added
            ? t.addToCart.added
            : variant
              ? `${t.addToCart.add} - ${formatIDR(product.price * qty)}`
              : t.addToCart.outOfStock}
        </button>
      </div>
    </div>
  );
}
