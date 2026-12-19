import Image from "next/image";
import Link from "next/link";
import { DeleteProductButton } from "@/components/admin/delete-product-button";
import { createClient } from "@/lib/supabase/server";
import { formatIDR } from "@/lib/types";

export default async function AdminProductsPage() {
  const supabase = await createClient();
  const { data: products } = await supabase
    .from("products")
    .select(
      "id, name, price, active, categories(name), product_images(url, sort_order), product_variants(stock)",
    )
    .order("created_at", { ascending: false });

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-4xl">Produk</h1>
        <Link
          href="/admin/products/new"
          className="bg-foreground px-5 py-2.5 text-sm uppercase tracking-widest text-background transition-opacity hover:opacity-80"
        >
          + Tambah
        </Link>
      </div>

      <div className="mt-8 divide-y divide-line border-y border-line">
        {(products ?? []).map((product) => {
          const image = [...(product.product_images ?? [])].sort(
            (a, b) => a.sort_order - b.sort_order,
          )[0];
          const stock = (product.product_variants ?? []).reduce(
            (sum, v) => sum + v.stock,
            0,
          );

          return (
            <div key={product.id} className="flex items-center gap-4 py-4">
              <div className="relative h-16 w-14 shrink-0 overflow-hidden bg-line/40">
                {image && (
                  <Image
                    src={image.url}
                    alt={product.name}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{product.name}</p>
                <p className="text-xs text-muted">
                  {(product.categories as unknown as { name: string } | null)
                    ?.name ?? "Tanpa kategori"}{" "}
                  · stok {stock} · {formatIDR(product.price)}
                  {!product.active && " · nonaktif"}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <Link
                  href={`/admin/products/${product.id}`}
                  className="text-xs uppercase tracking-widest text-muted hover:text-foreground"
                >
                  Edit
                </Link>
                <DeleteProductButton id={product.id} />
              </div>
            </div>
          );
        })}

        {(products ?? []).length === 0 && (
          <p className="py-8 text-sm text-muted">Belum ada produk.</p>
        )}
      </div>
    </div>
  );
}
