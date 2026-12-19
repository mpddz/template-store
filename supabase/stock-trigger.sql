-- Decrement stock automatically when an order item is inserted.
-- Paste in the Supabase SQL Editor.

create or replace function public.decrement_stock_on_order_item()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.product_variants
  set stock = greatest(stock - new.qty, 0)
  where id = new.variant_id;
  return new;
end;
$$;

drop trigger if exists trg_decrement_stock on public.order_items;

create trigger trg_decrement_stock
after insert on public.order_items
for each row
execute function public.decrement_stock_on_order_item();
