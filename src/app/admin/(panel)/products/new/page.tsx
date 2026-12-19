import { createProduct } from "@/app/admin/actions";
import { ProductForm } from "@/components/admin/product-form";
import { createClient } from "@/lib/supabase/server";

export default async function NewProductPage() {
  const supabase = await createClient();
  const { data: categories } = await supabase
    .from("categories")
    .select("id, name")
    .order("name");

  return (
    <div>
      <h1 className="font-serif text-4xl">Tambah Produk</h1>
      <ProductForm
        action={createProduct}
        categories={categories ?? []}
        submitLabel="Simpan Produk"
      />
    </div>
  );
}
