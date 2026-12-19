-- Grants required after creating the schema
-- (RLS still controls row access; this only enables role access to the tables)

grant usage on schema public to anon, authenticated;

-- Public catalog read
grant select on public.categories, public.products, public.product_images,
  public.product_variants, public.settings to anon, authenticated;

-- Buyers can place orders
grant insert on public.orders, public.order_items to anon, authenticated;

-- Admin (authenticated) full access
grant all on public.categories, public.products, public.product_images,
  public.product_variants, public.orders, public.order_items, public.settings
  to authenticated;
