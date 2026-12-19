# Template Store

E-commerce template untuk toko kecil/menengah (contoh: konveksi pakaian), dibangun dengan Next.js dan Supabase. Siap dipakai ulang dan dijual ke klien lain.

## Fitur

- Storefront: home, shop dengan filter kategori, detail produk dengan varian (ukuran/warna), keranjang, checkout
- Multi-bahasa EN/ID dengan deteksi otomatis (cookie, negara IP, Accept-Language)
- Dark/light mode (default mengikuti system)
- Admin panel: CRUD produk, upload foto drag-n-drop, kelola varian & stok, daftar pesanan + status, pengaturan toko
- Pesanan via transfer manual + konfirmasi WhatsApp

## Stack

- Next.js 16 (App Router) + React 19 + Tailwind CSS 4 + TypeScript
- Supabase (Postgres, Auth, Storage)
- Deploy: Vercel

## Setup

1. Install dependensi:
   ```sh
   bun install
   ```

2. Buat project Supabase, lalu jalankan berurutan di SQL Editor:
   - `supabase/schema.sql`
   - `supabase/grants.sql`
   - `supabase/stock-trigger.sql`

3. Salin `.env.example` ke `.env.local` dan isi:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://<project>.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=<publishable/anon key>
   ADMIN_EMAILS=<email admin>
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```

4. Buat user admin di Supabase: Authentication -> Users -> Add user.

5. Jalankan:
   ```sh
   bun run dev
   ```

6. Login admin di `/admin/login`.

## Struktur

```
src/
  app/
    (storefront)  halaman publik
    admin/        panel admin (protected by proxy.ts)
    actions.ts    server actions checkout
  components/     UI components
  lib/            supabase clients, i18n, queries, cart
supabase/         schema.sql, grants.sql, stock-trigger.sql
```

## Roadmap

Lihat [ROADMAP.md](ROADMAP.md).
