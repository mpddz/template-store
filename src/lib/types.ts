export type Category = {
  id: string;
  name: string;
  slug: string;
};

export type ProductImage = {
  id: string;
  url: string;
  sort_order: number;
};

export type ProductVariant = {
  id: string;
  product_id: string;
  size: string | null;
  color: string | null;
  stock: number;
  sku: string | null;
};

export type Product = {
  id: string;
  category_id: string | null;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  active: boolean;
  categories: Category | null;
  product_images: ProductImage[];
  product_variants: ProductVariant[];
};

export type StoreSettings = {
  store_name: string;
  logo_url: string | null;
  whatsapp: string | null;
  bank_account: string | null;
  instagram_url?: string | null;
  tiktok_url?: string | null;
  facebook_url?: string | null;
  youtube_url?: string | null;
};

export type CartItem = {
  variantId: string;
  productId: string;
  name: string;
  slug: string;
  size: string | null;
  color: string | null;
  price: number;
  qty: number;
  image: string | null;
};

export function formatIDR(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}
