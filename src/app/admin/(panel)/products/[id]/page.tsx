import Image from "next/image";
import { notFound } from "next/navigation";
import {
  addVariant,
  deleteProductImage,
  deleteVariant,
  updateProduct,
  updateVariantStock,
} from "@/app/admin/actions";
import { ImageUploader } from "@/components/admin/image-uploader";
import { ProductForm } from "@/components/admin/product-form";
import { createClient } from "@/lib/supabase/server";

export default async function EditProductPage({
  params,
}: PageProps<"/admin/products/[id]">) {
  const { id } = await params;
  const supabase = await createClient();

  const [{ data: product }, { data: categories }] = await Promise.all([
    supabase
      .from("products")
      .select(
        "id, name, price, description, category_id, active, product_images(id, url, sort_order), product_variants(id, size, color, stock, sku)",
      )
      .eq("id", id)
      .maybeSingle(),
    supabase.from("categories").select("id, name").order("name"),
  ]);

  if (!product) notFound();

  const images = [...(product.product_images ?? [])].sort(
    (a, b) => a.sort_order - b.sort_order,
  );
  const variants = [...(product.product_variants ?? [])].sort((a, b) =>
    `${a.size}${a.color}`.localeCompare(`${b.size}${b.color}`),
  );

  return (
    <div className="space-y-12">
      <div>
        <h1 className="font-serif text-4xl">{product.name}</h1>
        <ProductForm
          action={updateProduct.bind(null, product.id)}
          categories={categories ?? []}
          product={product}
          submitLabel="Simpan Perubahan"
        />
      </div>

      {/* Foto */}
      <section>
        <h2 className="font-serif text-2xl">Foto Produk</h2>

        {images.length > 0 && (
          <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4">
            {images.map((image) => (
              <div key={image.id} className="group relative">
                <div className="relative aspect-[4/5] overflow-hidden bg-line/40">
                  <Image
                    src={image.url}
                    alt=""
                    fill
                    sizes="150px"
                    className="object-cover"
                  />
                </div>
                <form action={deleteProductImage} className="mt-1 text-center">
                  <input type="hidden" name="id" value={image.id} />
                  <input type="hidden" name="url" value={image.url} />
                  <input type="hidden" name="product_id" value={product.id} />
                  <button className="text-xs uppercase tracking-widest text-muted hover:text-accent">
                    Hapus
                  </button>
                </form>
              </div>
            ))}
          </div>
        )}

        <div className="mt-4">
          <ImageUploader productId={product.id} />
        </div>
      </section>

      {/* Varian */}
      <section>
        <h2 className="font-serif text-2xl">Varian & Stok</h2>

        <div className="mt-4 divide-y divide-line border-y border-line">
          {variants.map((variant) => (
            <div key={variant.id} className="flex flex-wrap items-center gap-4 py-3">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium">
                  {[variant.size, variant.color].filter(Boolean).join(" / ") ||
                    "Default"}
                </p>
                <p className="text-xs text-muted">{variant.sku ?? "—"}</p>
              </div>

              <form action={updateVariantStock} className="flex items-center gap-2">
                <input type="hidden" name="id" value={variant.id} />
                <input type="hidden" name="product_id" value={product.id} />
                <input
                  name="stock"
                  type="number"
                  min={0}
                  defaultValue={variant.stock}
                  className="w-20 border border-line bg-transparent px-2 py-1 text-sm outline-none focus:border-foreground"
                />
                <button className="text-xs uppercase tracking-widest text-muted hover:text-foreground">
                  Simpan
                </button>
              </form>

              <form action={deleteVariant}>
                <input type="hidden" name="id" value={variant.id} />
                <input type="hidden" name="product_id" value={product.id} />
                <button className="text-xs uppercase tracking-widest text-muted hover:text-accent">
                  Hapus
                </button>
              </form>
            </div>
          ))}

          {variants.length === 0 && (
            <p className="py-4 text-sm text-muted">Belum ada varian.</p>
          )}
        </div>

        <form
          action={addVariant}
          className="mt-4 flex flex-wrap items-end gap-3"
        >
          <input type="hidden" name="product_id" value={product.id} />
          <label className="block">
            <span className="mb-1 block text-xs uppercase tracking-widest text-muted">
              Ukuran
            </span>
            <input
              name="size"
              className="w-24 border border-line bg-transparent px-3 py-2 text-sm outline-none focus:border-foreground"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs uppercase tracking-widest text-muted">
              Warna
            </span>
            <input
              name="color"
              className="w-28 border border-line bg-transparent px-3 py-2 text-sm outline-none focus:border-foreground"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs uppercase tracking-widest text-muted">
              Stok
            </span>
            <input
              name="stock"
              type="number"
              min={0}
              defaultValue={0}
              className="w-20 border border-line bg-transparent px-3 py-2 text-sm outline-none focus:border-foreground"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs uppercase tracking-widest text-muted">
              SKU
            </span>
            <input
              name="sku"
              className="w-36 border border-line bg-transparent px-3 py-2 text-sm outline-none focus:border-foreground"
            />
          </label>
          <button className="border border-line px-4 py-2 text-sm uppercase tracking-widest text-muted transition-colors hover:border-foreground hover:text-foreground">
            + Tambah
          </button>
        </form>
      </section>
    </div>
  );
}
