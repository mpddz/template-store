import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { getCategories, getProducts } from "@/lib/queries";

export default async function Home() {
  const [products, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ]);
  const featured = products.slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-24 text-center sm:px-6 sm:py-32">
          <p className="text-xs uppercase tracking-[0.3em] text-muted">
            Koleksi Terbaru
          </p>
          <h1 className="max-w-2xl font-serif text-4xl leading-tight sm:text-6xl">
            Pakaian yang dibuat dengan hati, dikirim ke pintumu.
          </h1>
          <p className="max-w-xl text-muted">
            Konveksi lokal dengan bahan pilihan. Temukan koleksi terbaru dan
            pesan langsung dari rumah.
          </p>
          <Link
            href="/shop"
            className="mt-2 bg-foreground px-8 py-3 text-sm uppercase tracking-widest text-background transition-opacity hover:opacity-80"
          >
            Belanja Sekarang
          </Link>
        </div>
      </section>

      {/* Kategori */}
      {categories.length > 0 && (
        <section id="categories" className="border-b border-line">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-3 px-4 py-8 sm:px-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/shop?category=${category.slug}`}
                className="border border-line px-5 py-2 text-sm uppercase tracking-widest text-muted transition-colors hover:border-foreground hover:text-foreground"
              >
                {category.name}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Produk unggulan */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="font-serif text-3xl">Unggulan</h2>
          <Link
            href="/shop"
            className="text-sm uppercase tracking-widest text-muted hover:text-foreground"
          >
            Lihat semua
          </Link>
        </div>

        {featured.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="text-muted">
            Belum ada produk. Tambahkan produk dari admin panel.
          </p>
        )}
      </section>

      {/* Tentang */}
      <section id="about" className="border-t border-line bg-line/20">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-20 text-center sm:px-6">
          <h2 className="font-serif text-3xl">Dibuat Lokal</h2>
          <p className="max-w-xl text-muted">
            Setiap potong pakaian dijahit oleh pengrajin lokal. Kami percaya
            kualitas bukan soal harga, tapi soal ketelitian.
          </p>
        </div>
      </section>
    </div>
  );
}
