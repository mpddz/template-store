const id = {
  nav: {
    home: "Beranda",
    shop: "Shop",
    categories: "Kategori",
    about: "Tentang Kami",
    cart: "Keranjang",
  },
  footer: {
    madeWith: "Dibuat dengan Next.js & Supabase.",
    whatsapp: "WhatsApp",
  },
  home: {
    heroTag: "Koleksi Terbaru",
    heroTitle: "Pakaian yang dibuat dengan hati, dikirim ke pintumu.",
    heroDesc:
      "Konveksi lokal dengan bahan pilihan. Temukan koleksi terbaru dan pesan langsung dari rumah.",
    shopNow: "Belanja Sekarang",
    featured: "Unggulan",
    seeAll: "Lihat semua",
    noProducts: "Belum ada produk. Tambahkan produk dari admin panel.",
    aboutTitle: "Dibuat Lokal",
    aboutDesc:
      "Setiap potong pakaian dijahit oleh pengrajin lokal. Kami percaya kualitas bukan soal harga, tapi soal ketelitian.",
  },
  shop: {
    title: "Shop",
    all: "Semua",
    empty: "Tidak ada produk di kategori ini.",
  },
  product: {
    collection: "Koleksi",
    size: "Ukuran",
    stockLabel: (n: number) => `Stok tersedia: ${n}`,
    noImage: "Tidak ada foto",
    defaultVariant: "Default",
  },
  addToCart: {
    add: "Tambah ke Keranjang",
    added: "Ditambahkan ✓",
    outOfStock: "Habis",
    decrease: "Kurangi",
    increase: "Tambah",
  },
  cart: {
    title: "Keranjang",
    emptyTitle: "Keranjang Kosong",
    emptyDesc: "Belum ada produk di keranjangmu.",
    start: "Mulai Belanja",
    remove: "Hapus",
    subtotal: "Subtotal",
    checkout: "Lanjut ke Checkout",
  },
  checkout: {
    title: "Checkout",
    desc: "Isi data pengiriman. Setelah pesanan dibuat, kamu akan menerima nomor pesanan dan instruksi pembayaran.",
    name: "Nama Lengkap",
    phone: "Nomor HP / WhatsApp",
    address: "Alamat Pengiriman",
    note: "Catatan (opsional)",
    summary: "Ringkasan",
    total: "Total",
    transferTo: "Pembayaran transfer ke:",
    submit: "Buat Pesanan",
    processing: "Memproses...",
    emptyCart: "Keranjang kosong.",
  },
  success: {
    thanks: "Terima kasih",
    title: "Pesanan Diterima",
    orderNumber: "Nomor pesananmu:",
    transferTo: "Transfer ke:",
    confirmDesc:
      "Konfirmasi pembayaran lewat WhatsApp dengan menyertakan nomor pesanan.",
    confirmWa: "Konfirmasi via WhatsApp",
    shopAgain: "Belanja Lagi",
  },
  adminLogin: {
    title: "Admin Login",
    desc: "Masuk untuk mengelola produk dan pesanan.",
    email: "Email",
    password: "Password",
    submit: "Masuk",
    loading: "Masuk...",
    invalid: "Email atau password salah.",
  },
  about: {
    title: "Tentang Kami",
    tagline: "Ikuti kami di media sosial.",
    contactTitle: "Hubungi Kami",
    contactDesc:
      "Ada pertanyaan, keluhan, atau ingin pesan khusus? Tulis pesanmu di sini.",
    name: "Nama",
    message: "Pesan / Keluhan",
    send: "Kirim via WhatsApp",
    noWa: "Nomor WhatsApp toko belum diatur.",
  },
  errors: {
    cart_empty: "Keranjang kosong.",
    fields_required: "Lengkapi nama, nomor HP, dan alamat.",
    invalid_item: "Ada produk yang tidak valid di keranjang.",
    insufficient_stock: (name: string, stock: number) =>
      `Stok ${name} tidak cukup (tersisa ${stock}).`,
    order_failed: "Gagal membuat pesanan. Coba lagi.",
    items_failed: "Gagal menyimpan item pesanan.",
  },
};

export type Dictionary = typeof id;

const en: Dictionary = {
  nav: {
    home: "Home",
    shop: "Shop",
    categories: "Categories",
    about: "About Us",
    cart: "Cart",
  },
  footer: {
    madeWith: "Built with Next.js & Supabase.",
    whatsapp: "WhatsApp",
  },
  home: {
    heroTag: "New Collection",
    heroTitle: "Clothes made with care, delivered to your door.",
    heroDesc:
      "Local tailoring with hand-picked fabrics. Discover the latest collection and order from home.",
    shopNow: "Shop Now",
    featured: "Featured",
    seeAll: "View all",
    noProducts: "No products yet. Add products from the admin panel.",
    aboutTitle: "Made Locally",
    aboutDesc:
      "Every garment is sewn by local artisans. We believe quality is not about price, but about care.",
  },
  shop: {
    title: "Shop",
    all: "All",
    empty: "No products in this category.",
  },
  product: {
    collection: "Collection",
    size: "Size",
    stockLabel: (n: number) => `In stock: ${n}`,
    noImage: "No image",
    defaultVariant: "Default",
  },
  addToCart: {
    add: "Add to Cart",
    added: "Added ✓",
    outOfStock: "Sold out",
    decrease: "Decrease",
    increase: "Increase",
  },
  cart: {
    title: "Cart",
    emptyTitle: "Your Cart is Empty",
    emptyDesc: "No products in your cart yet.",
    start: "Start Shopping",
    remove: "Remove",
    subtotal: "Subtotal",
    checkout: "Continue to Checkout",
  },
  checkout: {
    title: "Checkout",
    desc: "Fill in your shipping details. Once the order is placed, you will receive an order number and payment instructions.",
    name: "Full Name",
    phone: "Phone / WhatsApp",
    address: "Shipping Address",
    note: "Note (optional)",
    summary: "Summary",
    total: "Total",
    transferTo: "Transfer payment to:",
    submit: "Place Order",
    processing: "Processing...",
    emptyCart: "Your cart is empty.",
  },
  success: {
    thanks: "Thank you",
    title: "Order Received",
    orderNumber: "Your order number:",
    transferTo: "Transfer to:",
    confirmDesc:
      "Confirm your payment via WhatsApp and include your order number.",
    confirmWa: "Confirm via WhatsApp",
    shopAgain: "Shop Again",
  },
  adminLogin: {
    title: "Admin Login",
    desc: "Sign in to manage products and orders.",
    email: "Email",
    password: "Password",
    submit: "Sign In",
    loading: "Signing in...",
    invalid: "Wrong email or password.",
  },
  about: {
    title: "About Us",
    tagline: "Follow us on social media.",
    contactTitle: "Contact Us",
    contactDesc:
      "Questions, complaints, or a custom order? Write your message here.",
    name: "Name",
    message: "Message / Complaint",
    send: "Send via WhatsApp",
    noWa: "The store WhatsApp number is not set yet.",
  },
  errors: {
    cart_empty: "Your cart is empty.",
    fields_required: "Fill in name, phone number, and address.",
    invalid_item: "There are invalid products in your cart.",
    insufficient_stock: (name: string, stock: number) =>
      `${name} stock is not enough (${stock} left).`,
    order_failed: "Failed to place the order. Try again.",
    items_failed: "Failed to save order items.",
  },
};

export const dictionaries = { id, en };
