import Image from "next/image";
import Link from "next/link";
import { LinkPending } from "@/components/link-pending";
import { formatIDR, type Product } from "@/lib/types";

export function ProductCard({ product }: { product: Product }) {
  const image = [...product.product_images].sort(
    (a, b) => a.sort_order - b.sort_order,
  )[0];

  return (
    <Link href={`/product/${product.slug}`} className="group relative block">
      <div className="relative aspect-[4/5] overflow-hidden bg-line/40">
        {image ? (
          <Image
            src={image.url}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-muted">
            No image
          </div>
        )}
      </div>
      <div className="mt-3 space-y-1">
        <p className="text-xs uppercase tracking-widest text-muted">
          {product.categories?.name ?? "Koleksi"}
        </p>
        <h3 className="text-sm font-medium group-hover:text-accent">
          {product.name}
        </h3>
        <p className="text-sm">{formatIDR(product.price)}</p>
      </div>
      <LinkPending />
    </Link>
  );
}
