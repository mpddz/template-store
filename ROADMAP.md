# Roadmap

## Selesai

### Fondasi
- [x] Scaffold Next.js 16 + React 19 + Tailwind 4 + TypeScript
- [x] Skema database Supabase (produk, varian, foto, pesanan, item pesanan, pengaturan)
- [x] RLS untuk semua tabel + bucket storage `product-images`
- [x] Grant privileges untuk role `anon` / `authenticated`
- [x] Git repo + push ke GitHub

### Storefront publik
- [x] Home (hero, kategori, produk unggulan)
- [x] Shop dengan filter kategori
- [x] Detail produk (galeri, pilih varian/ukuran, stok)
- [x] Keranjang belanja
- [x] Checkout via server action + halaman sukses pesanan
- [x] Dark/light theme (default ikut system)
- [x] Multi-bahasa EN/ID (cookie, default EN global / ID untuk pengunjung Indonesia)
- [x] About Us + form keluhan via WhatsApp
- [x] Navigasi: Home/Shop/About Us, nav auto-hide saat scroll, badge cart di icon

### Admin
- [x] Login admin (Supabase Auth) + proteksi `/admin` via proxy
- [x] Dashboard ringkasan
- [x] CRUD produk + upload foto drag-n-drop ke Storage
- [x] Kelola varian & stok
- [x] Daftar pesanan + ubah status
- [x] Pengaturan toko (nama, WhatsApp, rekening)

### Data demo
- [x] 5 kategori + 12 produk contoh dengan foto & varian

## Sebelum dijual / go-live

### Keamanan
- [ ] Matikan signup publik di Supabase Auth (Authentication -> Sign In / Providers -> Email)
- [ ] Aktifkan CAPTCHA (Turnstile/hCaptcha) untuk auth
- [ ] Aktifkan MFA (TOTP) untuk akun admin
- [ ] Batasi `/admin` ke email admin tertentu di proxy (env `ADMIN_EMAILS`)
- [ ] Rate limit / spam protection untuk insert pesanan (anon)

### Data & transaksi
- [ ] Stok berkurang otomatis saat pesanan dibuat (RPC/trigger transaksi)
- [ ] Isi pengaturan toko: WhatsApp, rekening bank
- [ ] Payment gateway (Midtrans/Xendit) - fase 2
- [ ] Ongkir otomatis (RajaOngkir) - fase 2
- [ ] Backup database Supabase

### Storefront & SEO
- [ ] Status HTTP 404 yang benar untuk produk tidak ditemukan
- [ ] Metadata per produk (title, description, OG image)
- [ ] Halaman not-found dan error yang didesain
- [ ] Sitemap & robots.txt

### Deployment & jual
- [ ] Deploy ke Vercel + domain
- [ ] Bersihkan data demo sebelum dijual
- [ ] Dokumentasi: README setup, lisensi, panduan klien
