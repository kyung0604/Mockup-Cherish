# Design System & Technical Specification (design.md)
**Project Style: Cheerful, Artisanal, & High-Performance Web Experience**

---

## 1. Filosofi & Arah Desain (Design Philosophy)

Situs yang berkesan **ceria, estetik, hangat, namun tidak lemot (ultra-fast & responsive)** bertumpu pada 3 prinsip utama:

1. **Playful Elegance (Ceria & Mengundang):**
   - Menggunakan palet warna hangat (warm cream, buttery yellow, soft coral/terracotta, matcha green) yang membangkitkan nafsu makan dan rasa nyaman.
   - Sudut melengkung ramah (*soft rounded corners*: `16px` – `24px`), aksen badge mengambang (*floating badges*), serta sentuhan tipografi kuratif.
2. **Micro-Joy Interaction (Interaksi Halus):**
   - Transisi pegas (*spring physics*), efek hover kartu sedikit membal (*subtle lift & scale*), tombol empuk (*bubbly/tactile feel*).
3. **Performance-First Architecture (Anti Lemot / 60+ FPS):**
   - Zero unnecessary JavaScript payload, native browser acceleration (CSS transforms & opacity), format media generasi terbaru (AVIF/WebP), dan zero layout shift (CLS = 0).

---

## 2. Palet Warna & Token Visual (Color Tokens)

| Token Name | Hex Code | Peran / Penggunaan |
|---|---|---|
| **Canvas Background** | `#FFFDF9` | Latar belakang utama (krem hangat, nyaman di mata) |
| **Surface Card** | `#FFFFFF` | Latar kartu / kontainer dengan border tipis |
| **Surface Accent** | `#FFF5EB` | Latar section sekunder / highlight banner |
| **Brand Primary (Coral/Cherry)** | `#E85D4E` | Tombol CTA utama, aksen harga diskon, badge penting |
| **Brand Warm Yellow** | `#F6C15C` | Aksen ceria, bintang rating, sticker ornamen |
| **Pastel Sage Green** | `#8FA89B` | Badge kategori fresh / vegan / organic |
| **Text Primary (Espresso Dark)** | `#2B231D` | Teks judul & isi utama (bukan hitam pekat #000 agar lebih ramah) |
| **Text Secondary (Warm Slate)** | `#6E6259` | Teks keterangan, deskripsi produk, timestamp |
| **Border Soft** | `rgba(43, 35, 29, 0.08)` | Garis pembatas halus |

---

## 3. Tipografi (Typography)

* **Display / Heading:**
  - *Primary Heading:* `Plus Jakarta Sans` / `Outfit` / `Cabinet Grotesk` (Modern, rounded geometric, ramah dan tegas).
  - *Accent Script (Opsional untuk nuansa artisan):* `Playfair Display Italic` atau cursive accent font untuk frase pemikat ("*Freshly baked with love*").
* **Body / Copy:**
  - `Plus Jakarta Sans` atau `Inter` (ukuran 15px - 16px, line-height 1.6 untuk readability maksimal).
* **Font Loading Rule:**
  - Self-hosted variable font dengan `font-display: swap` dan subset karakter Latin saja (ukuran font < 40KB).

---

## 4. Komponen & Karakter UI (Key Components)

### 4.1. Kartu Produk (Product Card)
- **Border-radius:** `20px` (`rounded-2xl` atau `rounded-3xl`)
- **Bayangan (Elevation):** Bayangan lembut bertingkat:
  ```css
  box-shadow: 0 4px 20px -2px rgba(43, 35, 29, 0.05), 0 2px 6px -1px rgba(43, 35, 29, 0.03);
  ```
- **Hover State:** Naik 4px (`translateY(-4px)`), bayangan sedikit meluas dengan transisi 200ms cubic-bezier(0.16, 1, 0.3, 1).
- **Floating Badge:** Badge diskon atau rating di sudut gambar dengan background semi-transparan ber-blur (`backdrop-blur-md bg-white/80`).

### 4.2. Tombol CTA (Tactile Buttons)
- Bentuk pill (`rounded-full`) atau rounded (`rounded-xl`).
- State `:active` memiliki feedback scale (`scale(0.97)`), memberikan sensasi tombol fisik yang empuk saat ditekan di HP atau PC.

---

## 5. Rekomendasi Tech Stack (Mengapa Cepat & Ringan)

| Kategori | Rekomendasi Teknologi | Alasan Performa & Estetika |
|---|---|---|
| **Build Tool & Bundler** | **Vite 6 / 8** | HMR instan, chunk splitting pintar, dan tree-shaking efisien. |
| **Framework** | **React 19 / Astro** | Komponen modular; jika purely content/landing page, Astro mengirim 0KB JS runtime. Jika butuh e-commerce / cart state, React + Vite memberikan interaktivitas instan. |
| **Styling Engine** | **Tailwind CSS v4** | Tanpa runtime JS untuk styling, CSS final super ramping (< 20KB gzipped), CSS variable native untuk responsivitas cepat. |
| **Animasi & Motion** | **Motion (`motion/react`) / CSS Transforms** | Engine animasi berbasis Web Animations API / hardware acceleration, transisi pegas (*spring*) sangat mulus tanpa beban rendering berat. |
| **Icon Library** | **Lucide Icons** | SVG modular tree-shaken (hanya icon yang dipakai yang masuk bundle, ~1-2KB per ikon), bukan icon font raksasa yang bikin lambat load. |
| **Format Gambar** | **WebP / AVIF** | Ukuran file 60-80% lebih kecil dari JPEG/PNG standar dengan ketajaman warna identik. |
| **Hosting & Edge** | **Cloudflare Pages / Vercel / Netlify** | Global CDN caching, kompresi Brotli otomatis, HTTP/3, TTFB < 50ms di seluruh dunia. |

---

## 6. Checklist Optimalisasi "Anti-Lemot" (Performance Budget)

1. **Cumulative Layout Shift (CLS) = 0:**
   - Semua gambar wajib menyertakan atribut `width`, `height`, dan `aspect-ratio` eksplisit agar layout tidak melompat saat gambar dimuat.
2. **First Contentful Paint (FCP) < 1.0s:**
   - Gunakan format gambar WebP/AVIF dengan kompresi terukur (hero image maks 120KB, thumbnail produk maks 40KB).
   - Gunakan `loading="lazy"` dan `decoding="async"` untuk gambar di luar viewport pertama.
3. **Hardware Acceleration:**
   - Hanya gunakan animasi pada properti `transform` dan `opacity` (hindari menganimasikan `width`, `height`, `top`, atau `margin`).
4. **Zero Heavy Analytics:**
   - Hindari script pelacak pihak ketiga yang berat saat rendering awal; gunakan lightweight analytics atau tunda (*defer*) eksekusinya.
