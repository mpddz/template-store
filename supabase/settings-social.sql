-- Social media links for the store settings.
-- Paste in the Supabase SQL Editor.

alter table public.settings
  add column if not exists instagram_url text,
  add column if not exists tiktok_url text,
  add column if not exists facebook_url text,
  add column if not exists youtube_url text;
