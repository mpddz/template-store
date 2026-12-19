# Roadmap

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
