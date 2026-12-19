"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { slugify } from "@/lib/slug";
import { createClient } from "@/lib/supabase/server";

export type FormState = { error?: string; ok?: boolean } | null;

type Supabase = Awaited<ReturnType<typeof createClient>>;

async function uniqueSlug(
  supabase: Supabase,
  name: string,
  excludeId?: string,
): Promise<string> {
  const base = slugify(name) || "produk";
  let candidate = base;
  let suffix = 1;

  for (;;) {
    let query = supabase
      .from("products")
      .select("id")
      .eq("slug", candidate)
      .limit(1);
    if (excludeId) query = query.neq("id", excludeId);
    const { data } = await query;
    if (!data || data.length === 0) return candidate;
    suffix += 1;
    candidate = `${base}-${suffix}`;
  }
}

// ---------------------------------------------------------------------------
// Products
// ---------------------------------------------------------------------------

export async function createProduct(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const supabase = await createClient();
  const name = String(formData.get("name") ?? "").trim();
  const price = Number(formData.get("price") ?? 0);

  if (!name) return { error: "Nama produk wajib diisi." };
  if (!Number.isFinite(price) || price < 0) return { error: "Harga tidak valid." };

  const slug = await uniqueSlug(supabase, name);
  const { data, error } = await supabase
    .from("products")
    .insert({
      name,
      slug,
      price,
      description: String(formData.get("description") ?? "").trim() || null,
      category_id: String(formData.get("category_id") ?? "") || null,
      active: formData.get("active") === "on",
    })
    .select("id")
    .single();

  if (error || !data) return { error: "Gagal menyimpan produk." };

  revalidatePath("/admin/products");
  redirect(`/admin/products/${data.id}`);
}

export async function updateProduct(
  id: string,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const supabase = await createClient();
  const name = String(formData.get("name") ?? "").trim();
  const price = Number(formData.get("price") ?? 0);

  if (!name) return { error: "Nama produk wajib diisi." };
  if (!Number.isFinite(price) || price < 0) return { error: "Harga tidak valid." };

  const slug = await uniqueSlug(supabase, name, id);
  const { error } = await supabase
    .from("products")
    .update({
      name,
      slug,
      price,
      description: String(formData.get("description") ?? "").trim() || null,
      category_id: String(formData.get("category_id") ?? "") || null,
      active: formData.get("active") === "on",
    })
    .eq("id", id);

  if (error) return { error: "Gagal menyimpan produk." };

  revalidatePath("/admin/products");
  revalidatePath(`/admin/products/${id}`);
  revalidatePath("/shop");
  return { ok: true };
}

export async function deleteProduct(id: string) {
  if (!id) return;

  const supabase = await createClient();
  const { data: images } = await supabase
    .from("product_images")
    .select("url")
    .eq("product_id", id);

  for (const image of images ?? []) {
    const path = storagePath(image.url);
    if (path) await supabase.storage.from(BUCKET).remove([path]);
  }

  await supabase.from("products").delete().eq("id", id);
  revalidatePath("/admin/products");
  revalidatePath("/shop");
}

// ---------------------------------------------------------------------------
// Product images (Supabase Storage)
// ---------------------------------------------------------------------------

const BUCKET = "product-images";

function storagePath(url: string) {
  const marker = `/storage/v1/object/public/${BUCKET}/`;
  const index = url.indexOf(marker);
  return index === -1 ? null : url.slice(index + marker.length);
}

export async function uploadProductImage(formData: FormData): Promise<void> {
  const productId = String(formData.get("product_id") ?? "");
  const file = formData.get("file");
  if (!productId || !(file instanceof File) || file.size === 0) return;

  const supabase = await createClient();
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "jpg";
  const path = `${productId}/${crypto.randomUUID()}.${ext}`;

  const { error } = await supabase.storage.from(BUCKET).upload(path, file, {
    contentType: file.type || undefined,
    upsert: false,
  });
  if (error) return;

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
  await supabase.from("product_images").insert({
    product_id: productId,
    url: data.publicUrl,
    sort_order: Date.now() % 100000,
  });

  revalidatePath(`/admin/products/${productId}`);
  revalidatePath("/shop");
}

export async function deleteProductImage(formData: FormData): Promise<void> {
  const id = String(formData.get("id") ?? "");
  const url = String(formData.get("url") ?? "");
  const productId = String(formData.get("product_id") ?? "");
  if (!id) return;

  const supabase = await createClient();
  const path = storagePath(url);
  if (path) await supabase.storage.from(BUCKET).remove([path]);
  await supabase.from("product_images").delete().eq("id", id);

  revalidatePath(`/admin/products/${productId}`);
  revalidatePath("/shop");
}

// ---------------------------------------------------------------------------
// Product variants
// ---------------------------------------------------------------------------

export async function addVariant(formData: FormData): Promise<void> {
  const productId = String(formData.get("product_id") ?? "");
  if (!productId) return;

  const supabase = await createClient();
  await supabase.from("product_variants").insert({
    product_id: productId,
    size: String(formData.get("size") ?? "").trim() || null,
    color: String(formData.get("color") ?? "").trim() || null,
    stock: Number(formData.get("stock") ?? 0) || 0,
    sku: String(formData.get("sku") ?? "").trim() || null,
  });

  revalidatePath(`/admin/products/${productId}`);
  revalidatePath("/shop");
}

export async function updateVariantStock(formData: FormData): Promise<void> {
  const id = String(formData.get("id") ?? "");
  const productId = String(formData.get("product_id") ?? "");
  if (!id) return;

  const supabase = await createClient();
  await supabase
    .from("product_variants")
    .update({ stock: Number(formData.get("stock") ?? 0) || 0 })
    .eq("id", id);

  revalidatePath(`/admin/products/${productId}`);
  revalidatePath("/shop");
}

export async function deleteVariant(formData: FormData): Promise<void> {
  const id = String(formData.get("id") ?? "");
  const productId = String(formData.get("product_id") ?? "");
  if (!id) return;

  const supabase = await createClient();
  await supabase.from("product_variants").delete().eq("id", id);

  revalidatePath(`/admin/products/${productId}`);
  revalidatePath("/shop");
}

// ---------------------------------------------------------------------------
// Orders
// ---------------------------------------------------------------------------

export async function updateOrderStatus(formData: FormData): Promise<void> {
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!id || !status) return;

  const supabase = await createClient();
  await supabase.from("orders").update({ status }).eq("id", id);
  revalidatePath("/admin/orders");
}

// ---------------------------------------------------------------------------
// Settings
// ---------------------------------------------------------------------------

export async function updateSettings(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const supabase = await createClient();
  const social = (network: string) => {
    const enabled = formData.get(`${network}_enabled`) === "on";
    const url = String(formData.get(`${network}_url`) ?? "").trim();
    return enabled && url ? url : null;
  };

  const { error } = await supabase
    .from("settings")
    .update({
      store_name: String(formData.get("store_name") ?? "").trim() || "My Store",
      whatsapp: String(formData.get("whatsapp") ?? "").trim() || null,
      bank_account: String(formData.get("bank_account") ?? "").trim() || null,
      instagram_url: social("instagram"),
      tiktok_url: social("tiktok"),
      facebook_url: social("facebook"),
      youtube_url: social("youtube"),
      updated_at: new Date().toISOString(),
    })
    .eq("id", 1);

  if (error) return { error: "Gagal menyimpan pengaturan." };

  revalidatePath("/", "layout");
  return { ok: true };
}

// ---------------------------------------------------------------------------
// Store logo
// ---------------------------------------------------------------------------

export async function uploadLogo(formData: FormData): Promise<void> {
  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) return;

  const supabase = await createClient();
  const { data: current } = await supabase
    .from("settings")
    .select("logo_url")
    .eq("id", 1)
    .maybeSingle();

  const ext = file.name.split(".").pop()?.toLowerCase() ?? "png";
  const path = `brand/logo-${Date.now()}.${ext}`;

  const { error } = await supabase.storage.from(BUCKET).upload(path, file, {
    contentType: file.type || undefined,
  });
  if (error) return;

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
  await supabase
    .from("settings")
    .update({ logo_url: data.publicUrl, updated_at: new Date().toISOString() })
    .eq("id", 1);

  const oldPath = current?.logo_url ? storagePath(current.logo_url) : null;
  if (oldPath) await supabase.storage.from(BUCKET).remove([oldPath]);

  revalidatePath("/", "layout");
}

export async function deleteLogo(): Promise<void> {
  const supabase = await createClient();
  const { data: current } = await supabase
    .from("settings")
    .select("logo_url")
    .eq("id", 1)
    .maybeSingle();

  const path = current?.logo_url ? storagePath(current.logo_url) : null;
  if (path) await supabase.storage.from(BUCKET).remove([path]);

  await supabase.from("settings").update({ logo_url: null }).eq("id", 1);
  revalidatePath("/", "layout");
}
