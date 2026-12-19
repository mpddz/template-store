import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/add-to-cart";
import { categoryName, getDictionary } from "@/lib/i18n";
import { getLocale } from "@/lib/i18n/server";
import { getProductBySlug } from "@/lib/queries";
import { formatIDR } from "@/lib/types";

export async function generateMetadata({
  params,
}: PageProps<"/product/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Produk tidak ditemukan" };

  const image = [...product.product_images].sort(
    (a, b) => a.sort_order - b.sort_order,
  )[0]?.url;

  return {
    title: product.name,
    description: product.description ?? undefined,
    openGraph: {
      title: product.name,
      description: product.description ?? undefined,
      images: image ? [{ url: image }] : undefined,
    },
  };
}

export default async function ProductPage({
  params,
}: PageProps<"/product/[slug]">) {
  const { slug } = await params;
  const [product, locale] = await Promise.all([
    getProductBySlug(slug),
    getLocale(),
  ]);
  if (!product) notFound();
  const t = getDictionary(locale);

  const images = [...product.product_images].sort(
    (a, b) => a.sort_order - b.sort_order,
  );

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2">
      {/* Galeri */}
      <div className="space-y-3">
        <div className="relative aspect-[4/5] overflow-hidden bg-line/40">
          {images[0] ? (
            <Image
              src={images[0].url}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-muted">
              {t.product.noImage}
            </div>
          )}
        </div>
        {images.length > 1 && (
          <div className="grid grid-cols-4 gap-3">
            {images.slice(1, 5).map((image) => (
              <div
                key={image.id}
                className="relative aspect-square overflow-hidden bg-line/40"
              >
                <Image
                  src={image.url}
                  alt={product.name}
                  fill
                  sizes="15vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-col gap-6 lg:pt-6">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted">
            {categoryName(locale, product.categories) ?? t.product.collection}
          </p>
          <h1 className="mt-2 font-serif text-4xl">{product.name}</h1>
          <p className="mt-3 text-2xl">{formatIDR(product.price)}</p>
        </div>

        {product.description && (
          <p className="whitespace-pre-line text-muted">{product.description}</p>
        )}

        <AddToCart
          product={{
            id: product.id,
            name: product.name,
            slug: product.slug,
            price: product.price,
            image: images[0]?.url ?? null,
          }}
          variants={product.product_variants}
        />
      </div>
    </div>
  );
}
