import { createClient } from "@/lib/supabase/server";
import type { Product, StoreSettings } from "@/lib/types";

const PRODUCT_SELECT =
  "id, category_id, name, slug, description, price, active, categories(id, name, slug), product_images(id, url, sort_order), product_variants(id, product_id, size, color, stock, sku)";

export async function getSettings(): Promise<StoreSettings | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("settings")
    .select("store_name, logo_url, whatsapp, bank_account")
    .eq("id", 1)
    .maybeSingle();
  return data;
}

export async function getCategories() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("categories")
    .select("id, name, slug")
    .order("name");
  return data ?? [];
}

export async function getProducts(categorySlug?: string): Promise<Product[]> {
  const supabase = await createClient();
  let query = supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("active", true)
    .order("created_at", { ascending: false });

  if (categorySlug) {
    const { data: category } = await supabase
      .from("categories")
      .select("id")
      .eq("slug", categorySlug)
      .maybeSingle();
    if (!category) return [];
    query = query.eq("category_id", category.id);
  }

  const { data } = await query;
  return (data as unknown as Product[]) ?? [];
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("slug", slug)
    .eq("active", true)
    .maybeSingle();
  return data as unknown as Product | null;
}
