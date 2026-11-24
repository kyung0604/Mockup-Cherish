# Design System & Architecture Specification (`design.md`)
**Brand:** Cherish 21 Bakery (`@cherish21bakery` — *Roti Sisir & Marble Cake Specialist • Surabaya Timur*)  
**Design Language:** Material Design 3 (M3 Expressive) + Cherish 21 Signature Packaging Identity  

---

## 1. Filosofi Desain & Identitas Visual

Website **Cherish 21 Bakery** mengadopsi langsung karakter kemasan fisik box kuenya yang ikonik—**ceria, hangat, klasik, dan anti-lemot**:

1. **Signature Box Motif:**
   - **Tutup Scalloped Ivory:** Header dan pemisah bagian menggunakan pinggiran bergelombang (*scalloped edge*) berwarna Ivory (`#FFFDF8`) yang menumpang di atas latar Maroon, menyerupai tutup box Cherish 21.
   - **Bright Maroon Thin-White Grid:** Permukaan aksen utama menggunakan warna **Bright Maroon (`#9B1B26`)** dengan pola **grid tipis putih/ivory** (`22px × 22px`).
   - **Pita & Stiker Bulat Kuning:** Aksen pita merah maroon di logo/keranjang hadiah, serta stiker pil/bulat **Pale Yellow (`#FDE992`)** khas label roti sisir.
2. **Material Design 3 (M3 Expressive):**
   - Bentuk kartu membulat ramah (`rounded-3xl` / `24px`–`28px`), tombol pil (`rounded-full`), *M3 Navigation Rail* untuk portal staf, *M3 Filter Chips*, dan ikon **Material Symbols Rounded**.
3. **Animasi Lucu & Ringan (60+ FPS):**
   - Menggunakan `motion/react` (hanya properti GPU `transform` & `opacity`) + ilustrasi vektor SVG (*maskot roti sisir di dalam box Cherish 21*) agar ceria tanpa membebani performa.

---

## 2. Token Warna (Color Palette)

| Token CSS | Hex Code | Peran & Penggunaan |
|---|---|---|
| `--ivory` | `#FFFDF8` | Background utama, tutup scalloped header, permukaan kartu terang |
| `--cream` | `#FAF3E3` | Permukaan tonal kartu produk M3, panel keranjang, card KPI |
| `--cream-deep` | `#F3E6CE` | Latar gambar produk, hover state lembut |
| `--maroon` | `#9B1B26` | Warna brand utama, tombol CTA, Navigation Rail, latar thin-grid |
| `--maroon-dark` | `#7A121C` | Hover state maroon, aksen lipatan pita |
| `--maroon-soft` | `#FDF0F1` | Latar status masuk / badge pengeluaran |
| `--yellow` | `#FDE992` | Stiker ceria, highlight laba bersih, pill aktif di Navigation Rail |
| `--espresso` | `#2D1B19` | Warna teks utama (lebih hangat dari hitam pekat) |
| `--slate` | `#6D5A57` | Warna teks sekunder, deskripsi, timestamp |

---

## 3. Tipografi

- **Logo Script:** `Georgia, "Times New Roman", serif` (*italic bold*) untuk wordmark `"cherish 21"` dipadukan dengan `"BAKERY"` uppercase tracking lebar.
- **Heading & UI Body:** `"Segoe UI", system-ui, -apple-system, sans-serif` (tegas, bersih, modern M3).
- **Struk Thermal:** `"Consolas", monospace` untuk **Tiket Dapur**.

---

## 4. Arsitektur Pemisahan Portal (Keamanan Akses Kasir)

Agar **halaman Kasir, Dapur, dan Laporan Keuangan tidak bisa dilihat maupun diakses customer dari rumah**:

1. **Zero Public Exposure:** Storefront pelanggan (`/` — Beranda, Menu, Keranjang, Tracking) **tidak memiliki tombol, tautan, atau menu** menuju halaman Kasir/Staff.
2. **Portal Terpisah & Auth Guard (`/staff/login`):**
   - Seluruh rute internal (`/staff/kasir`, `/staff/dapur`, `/staff/keuangan`) dibungkus oleh `StaffAuthGuard` yang mewajibkan login PIN/Akun Staf.
   - Pada deployment produksi, pisahkan menjadi subdomain khusus (misal `pos.cherish21bakery.com`) yang dilindungi **IP Allowlist Wi-Fi Toko / Cloudflare Zero Trust** dan validasi sesi *Role-Based Access Control (RBAC)* di backend.

---

## 5. Sistem Cetak 2 Bill Otomatis (Online & Offline)

Setiap pesanan baik dari **Order Online Web** maupun **Kasir Toko (Walk-in)** menghasilkan 2 format cetak thermal (58mm/80mm via `@media print`):
1. **Tiket Dapur (Kitchen Ticket):** Nomor order, sumber (Online/Offline), jam masuk, kuantitas item tebal, dan catatan khusus (misal: *potong 8*).
2. **Label Paket Customer:** Header mini `cherish 21`, nama & kontak pelanggan, jenis pengambilan/kurir, checklist item, dan footer *maroon grid* `@cherish21bakery` untuk ditempel langsung di box/paket.
