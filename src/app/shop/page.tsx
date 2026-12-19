import Link from "next/link";
import { LinkPending } from "@/components/link-pending";
import { ProductCard } from "@/components/product-card";
import { categoryName, getDictionary } from "@/lib/i18n";
import { getLocale } from "@/lib/i18n/server";
import { getCategories, getProducts } from "@/lib/queries";

export default async function ShopPage({ searchParams }: PageProps<"/shop">) {
  const params = await searchParams;
  const category =
    typeof params.category === "string" ? params.category : undefined;

  const [products, categories, locale] = await Promise.all([
    getProducts(category),
    getCategories(),
    getLocale(),
  ]);
  const t = getDictionary(locale);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="font-serif text-4xl">{t.shop.title}</h1>

      <div className="mt-6 flex flex-wrap gap-2">
        <Link
          href="/shop"
          className={`border px-4 py-2 text-sm uppercase tracking-widest transition-colors ${
            !category
              ? "border-foreground bg-foreground text-background"
              : "border-line text-muted hover:border-foreground hover:text-foreground"
          }`}
        >
          {t.shop.all}
          <LinkPending variant="dot" />
        </Link>
        {categories.map((c) => (
          <Link
            key={c.id}
            href={`/shop?category=${c.slug}`}
            className={`border px-4 py-2 text-sm uppercase tracking-widest transition-colors ${
              category === c.slug
                ? "border-foreground bg-foreground text-background"
                : "border-line text-muted hover:border-foreground hover:text-foreground"
            }`}
          >
            {categoryName(locale, c)}
            <LinkPending variant="dot" />
          </Link>
        ))}
      </div>

      {products.length > 0 ? (
        <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} locale={locale} />
          ))}
        </div>
      ) : (
        <p className="mt-10 text-muted">{t.shop.empty}</p>
      )}
    </div>
  );
}
