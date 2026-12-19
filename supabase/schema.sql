-- Template Store - e-commerce schema for Supabase
-- Apply in Supabase SQL Editor (or `supabase db push`)

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- Catalog
-- ---------------------------------------------------------------------------

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  created_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.categories (id) on delete set null,
  name text not null,
  slug text not null unique,
  description text,
  price integer not null check (price >= 0), -- IDR
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  url text not null,
  sort_order integer not null default 0
);

create table public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  size text,
  color text,
  stock integer not null default 0 check (stock >= 0),
  sku text unique,
  unique (product_id, size, color)
);

-- ---------------------------------------------------------------------------
-- Orders
-- ---------------------------------------------------------------------------

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique
    default 'TRX-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8)),
  customer_name text not null,
  phone text not null,
  address text not null,
  note text,
  total integer not null check (total >= 0), -- IDR
  status text not null default 'pending'
    check (status in ('pending', 'paid', 'shipped', 'completed', 'cancelled')),
  payment_method text not null default 'transfer',
  created_at timestamptz not null default now()
);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete cascade,
  variant_id uuid references public.product_variants (id) on delete set null,
  product_name text not null,
  size text,
  color text,
  price integer not null check (price >= 0),
  qty integer not null check (qty > 0)
);

-- ---------------------------------------------------------------------------
-- Store settings (single row)
-- ---------------------------------------------------------------------------

create table public.settings (
  id integer primary key default 1 check (id = 1),
  store_name text not null default 'My Store',
  logo_url text,
  whatsapp text,
  bank_account text,
  updated_at timestamptz not null default now()
);

insert into public.settings (id) values (1) on conflict do nothing;

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------

alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_images enable row level security;
alter table public.product_variants enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.settings enable row level security;

-- Public catalog read
create policy "Public read categories" on public.categories
  for select using (true);
create policy "Public read active products" on public.products
  for select using (active = true);
create policy "Public read product images" on public.product_images
  for select using (true);
create policy "Public read variants" on public.product_variants
  for select using (true);
create policy "Public read settings" on public.settings
  for select using (true);

-- Admin (any authenticated user) manages everything
create policy "Admin manages categories" on public.categories
  for all to authenticated using (true) with check (true);
create policy "Admin manages products" on public.products
  for all to authenticated using (true) with check (true);
create policy "Admin manages product images" on public.product_images
  for all to authenticated using (true) with check (true);
create policy "Admin manages variants" on public.product_variants
  for all to authenticated using (true) with check (true);
create policy "Admin manages settings" on public.settings
  for all to authenticated using (true) with check (true);

-- Anyone can place an order...
create policy "Anyone can create orders" on public.orders
  for insert with check (true);
create policy "Anyone can create order items" on public.order_items
  for insert with check (true);

-- ...but only the admin can read or update them
create policy "Admin reads orders" on public.orders
  for select to authenticated using (true);
create policy "Admin updates orders" on public.orders
  for update to authenticated using (true) with check (true);
create policy "Admin reads order items" on public.order_items
  for select to authenticated using (true);

-- ---------------------------------------------------------------------------
-- Storage: product photos (public bucket)
-- ---------------------------------------------------------------------------

insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

create policy "Public read product photos" on storage.objects
  for select using (bucket_id = 'product-images');
create policy "Admin uploads product photos" on storage.objects
  for insert to authenticated with check (bucket_id = 'product-images');
create policy "Admin updates product photos" on storage.objects
  for update to authenticated using (bucket_id = 'product-images');
create policy "Admin deletes product photos" on storage.objects
  for delete to authenticated using (bucket_id = 'product-images');
