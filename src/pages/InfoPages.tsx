import { Link, useSearchParams } from 'react-router-dom'
import { CuteRotiMascot } from '../components/CherishArtwork'
import { MaterialIcon } from '../components/MaterialIcon'
import { ProductCard, SectionHeading } from '../components/Storefront'
import { useStoreOperations, type OrderStatus } from '../context/StoreOperationsContext'
import { formatRupiah, initialVouchers, products } from '../data/products'

const statusSteps: { key: OrderStatus; label: string; desc: string }[] = [
  { key: 'masuk', label: 'Pesanan Diterima Kasir', desc: 'Terkonfirmasi oleh tim Cherish 21' },
  { key: 'diproses', label: 'Dipanggang di Oven Cherish', desc: 'Roti sisir & cake sedang dibuat hangat!' },
  { key: 'packing', label: 'Packing Box Pita Maroon', desc: 'Label paket ditempel & siap diserahkan' },
  { key: 'selesai', label: 'Siap Diambil / Dikirim', desc: 'Pesanan selesai!' },
]

export function OrdersPage() {
  const [params] = useSearchParams()
  const trackId = params.get('track')
  const { orders } = useStoreOperations()
  const activeOrder = orders.find((o) => o.id === trackId) || orders[0]
  const currentIdx = statusSteps.findIndex((s) => s.key === activeOrder.status)

  return (
    <div className="max-w-[1000px] mx-auto px-4 sm:px-8 py-10">
      <SectionHeading
        eyebrow="LACAK PESANAN"
        title="Pantau Pesananmu Langsung dari Oven"
        action={<span className="cherish-sticker">{activeOrder.id} • {activeOrder.scheduleTime}</span>}
      />

      <div className="grid md:grid-cols-[0.9fr_1.1fr] gap-8 items-center m3-card p-6 sm:p-8">
        <div className="bg-[var(--ivory)] rounded-3xl p-6 flex flex-col items-center justify-center border border-[var(--maroon)]/10">
          <CuteRotiMascot />
          <div className="mt-3 text-center">
            <div className="font-extrabold text-[var(--maroon)]">{activeOrder.customerName}</div>
            <div className="text-xs text-[var(--slate)]">{activeOrder.fulfillment} • {formatRupiah(activeOrder.total)}</div>
          </div>
        </div>

        <div className="space-y-3">
          {statusSteps.map((step, idx) => {
            const done = idx < currentIdx
            const active = idx === currentIdx
            return (
              <div
                key={step.key}
                className={`flex items-center gap-3.5 p-3.5 rounded-2xl transition ${
                  active
                    ? 'bg-[var(--yellow)] font-bold shadow-sm'
                    : done
                      ? 'bg-[var(--ivory)]'
                      : 'opacity-45'
                }`}
              >
                <MaterialIcon
                  name="check_circle"
                  filled={done || active}
                  className={done || active ? 'text-[var(--maroon)]' : 'text-[var(--slate)]'}
                />
                <div>
                  <div className="text-sm font-bold text-[var(--espresso)]">{step.label}</div>
                  <div className="text-xs text-[var(--slate)]">{step.desc}</div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export function PromoPage() {
  const hampers = products.filter((p) => p.category === 'Hampers' || p.category === 'Marble Cake')
  return (
    <div className="max-w-[1220px] mx-auto px-4 sm:px-8 py-10 space-y-8">
      <div className="cherish-maroon-grid rounded-[28px] p-8 text-[var(--ivory)] flex flex-wrap items-center justify-between gap-6">
        <div>
          <span className="cherish-sticker mb-3">🎉 Promo &amp; Box Hampers</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold">Paket Hemat Box Pita Cherish 21</h1>
          <p className="text-sm text-[var(--ivory)]/90 mt-2 max-w-xl">
            Dikemas dengan tutup scalloped ivory, badan maroon grid, pita merah cantik, dan voucher spesial.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          {initialVouchers.filter((v) => v.active).map((v) => (
            <div key={v.id} className="bg-[var(--ivory)] text-[var(--espresso)] px-4 py-3 rounded-2xl border-2 border-dashed border-[var(--maroon)]">
              <div className="text-[11px] font-extrabold text-[var(--maroon)]">KODE: {v.code}</div>
              <div className="font-extrabold text-sm">{v.title}</div>
              <div className="text-[11px] text-[var(--slate)]">{v.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <SectionHeading eyebrow="KOLEKSI HAMPERS" title="Box Pita & Marble Cake Pilihan" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {hampers.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  )
}

export function CheckoutPage() {
  return (
    <div className="max-w-xl mx-auto px-4 py-16 text-center">
      <h1 className="text-2xl font-extrabold mb-3">Checkout Cepat di Halaman Menu</h1>
      <p className="text-sm text-[var(--slate)] mb-6">
        Anda dapat langsung memilih menu dan menyelesaikan pesanan melalui panel Keranjang Manismu.
      </p>
      <Link to="/menu" className="m3-pill bg-[var(--maroon)] text-[var(--ivory)]">
        Buka Menu &amp; Keranjang
      </Link>
    </div>
  )
}

export function AboutPage() {
  return (
    <div className="max-w-[1000px] mx-auto px-4 sm:px-8 py-12 space-y-8">
      <SectionHeading eyebrow="TENTANG KAMI" title="Rasa Klasik dari Oven Surabaya Timur" />
      <div className="grid md:grid-cols-2 gap-6">
        <div className="m3-card p-7 space-y-4 text-sm leading-relaxed text-[var(--espresso)]">
          <p>
            <strong>Cherish 21 Bakery</strong> berawal dari resep roti sisir dan marble cake keluarga yang dipanggang fresh setiap pagi. Kami percaya setiap box pita merah-ivory kami membawa kehangatan untuk momen spesial keluarga Anda.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            <span className="cherish-sticker">100% Butter Pilihan</span>
            <span className="cherish-sticker">Tanpa Pengawet</span>
            <span className="cherish-sticker">Fresh Daily</span>
          </div>
        </div>
        <div className="m3-card p-7 space-y-3 text-sm">
          <h3 className="font-extrabold text-lg text-[var(--maroon)]">Kenapa Roti Sisir Cherish 21?</h3>
          <p className="text-[var(--slate)]">✓ Tekstur super lembut &amp; berlapis-lapis klasik</p>
          <p className="text-[var(--slate)]">✓ Kemasan box pita maroon grid ikonik siap jadi hadiah</p>
          <p className="text-[var(--slate)]">✓ Bisa pesan online atau datang langsung ke toko Surabaya Timur</p>
        </div>
      </div>
    </div>
  )
}

export function ContactPage() {
  return (
    <div className="max-w-[900px] mx-auto px-4 sm:px-8 py-12">
      <SectionHeading eyebrow="KONTAK & LOKASI TOKO" title="Kunjungi Dapur Cherish 21 Bakery" />
      <div className="m3-card p-7 grid sm:grid-cols-2 gap-6 items-center">
        <div className="space-y-3 text-sm text-[var(--espresso)]">
          <div>📍 <strong>Alamat:</strong> Surabaya Timur, Jawa Timur</div>
          <div>🕒 <strong>Jam Buka:</strong> Setiap Hari • 08:00 – 19:00 WIB</div>
          <div>📱 <strong>WhatsApp:</strong> 0819-0407-0098</div>
          <div>📸 <strong>Instagram:</strong> @cherish21bakery</div>
        </div>
        <div className="bg-[var(--ivory)] rounded-2xl p-6 text-center border border-[var(--maroon)]/10 space-y-3">
          <div className="font-extrabold text-base text-[var(--maroon)]">Tanya Stok atau Custom Hampers?</div>
          <p className="text-xs text-[var(--slate)]">Tim admin kami siap bantu pemesanan acara, arisan, atau hampers perusahaan.</p>
          <a
            href="https://wa.me/6281904070098"
            target="_blank"
            rel="noreferrer"
            className="m3-pill bg-[var(--maroon)] text-[var(--ivory)]"
          >
            Chat WhatsApp Admin
          </a>
        </div>
      </div>
    </div>
  )
}
