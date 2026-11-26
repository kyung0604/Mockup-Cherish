import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { RibbonBow } from '../components/CherishArtwork'
import { MaterialIcon } from '../components/MaterialIcon'
import { ProductImage } from '../components/Storefront'
import { useCart } from '../context/CartContext'
import { useStoreOperations, type FulfillmentType } from '../context/StoreOperationsContext'
import { formatRupiah, products } from '../data/products'

const categories = ['Semua', 'Roti Sisir', 'Marble Cake', 'Cookies', 'Hampers'] as const

export function CatalogPage() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof categories)[number]>('Semua')
  const [query, setQuery] = useState('')
  const [customerName, setCustomerName] = useState('')
  const [phone, setPhone] = useState('')
  const [fulfillment, setFulfillment] = useState<FulfillmentType>('Ambil di Toko')
  const [scheduleTime, setScheduleTime] = useState('Hari Ini • 14:00 WIB')
  const [paymentMethod, setPaymentMethod] = useState<'QRIS' | 'Transfer BCA'>('QRIS')
  const [paymentProofUrl, setPaymentProofUrl] = useState<string>('')
  const [paymentProofName, setPaymentProofName] = useState<string>('')
  const { lines, addItem, setQuantity, subtotal, clearCart } = useCart()
  const { createOrder } = useStoreOperations()
  const navigate = useNavigate()

  const items = lines
    .map((line) => {
      const product = products.find((p) => p.id === line.productId)
      return product ? { product, qty: line.quantity } : null
    })
    .filter((entry): entry is { product: (typeof products)[number]; qty: number } => entry !== null)

  const filtered = products.filter((p) => {
    const matchCat = selectedCategory === 'Semua' || p.category === selectedCategory
    const matchQ = p.name.toLowerCase().includes(query.toLowerCase())
    return matchCat && matchQ
  })

  const handleProofUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setPaymentProofName(file.name)
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPaymentProofUrl(reader.result)
      }
    }
    reader.readAsDataURL(file)
  }

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault()
    if (items.length === 0) return
    const order = createOrder({
      customerName: customerName.trim() || 'Pelanggan Online',
      phone: phone.trim() || '0812-0000-0000',
      source: 'Online Web',
      fulfillment,
      scheduleTime,
      paymentMethod,
      paymentProofUrl: paymentProofUrl || undefined,
      paymentProofName: paymentProofName || undefined,
      items: items.map((i) => ({ productId: i.product.id, name: i.product.name, qty: i.qty, price: i.product.price })),
      total: subtotal,
    })
    clearCart()
    setPaymentProofUrl('')
    setPaymentProofName('')
    navigate(`/orders?track=${encodeURIComponent(order.id)}`)
  }

  return (
    <div className="max-w-[1220px] mx-auto px-4 sm:px-8 py-8 grid lg:grid-cols-[1.65fr_1fr] gap-8 items-start">
      {/* Left: Catalog */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--espresso)]">Menu Roti &amp; Cake</h1>
            <p className="text-xs text-[var(--slate)] mt-1">Pilih langsung dari oven Surabaya Timur</p>
          </div>
          <div className="flex items-center gap-2 bg-[var(--cream)] px-4 py-2.5 rounded-full border border-[var(--maroon)]/10">
            <MaterialIcon name="search" className="text-[var(--slate)] !text-[18px]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari roti sisir, marble cake..."
              className="bg-transparent outline-none text-sm w-52"
            />
          </div>
        </div>

        {/* M3 Filter Chips */}
        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`m3-pill !py-2 !px-4 !text-xs ${
                selectedCategory === cat
                  ? 'bg-[var(--maroon)] text-[var(--ivory)]'
                  : 'bg-[var(--cream)] text-[var(--espresso)] hover:bg-[var(--cream-deep)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((p) => {
            const inCart = items.find((i) => i.product.id === p.id)
            return (
              <article key={p.id} className="m3-card p-4 flex flex-col justify-between">
                <div>
                  <div className="relative h-32 rounded-2xl overflow-hidden bg-[var(--cream-deep)] mb-3">
                    <ProductImage product={p} className="w-full h-full" />
                    <span className="cherish-sticker absolute top-2 left-2 !text-[10px] !py-0.5 !px-2.5">
                      {p.badge}
                    </span>
                  </div>
                  <h3 className="font-bold text-sm text-[var(--espresso)]">{p.name}</h3>
                  <div className="flex items-center gap-1 text-[11px] text-[var(--slate)] mt-0.5">
                    <MaterialIcon name="star" filled className="!text-[13px] text-amber-500" />
                    <strong className="text-[var(--espresso)]">{p.rating}</strong>
                    <span>({p.reviewCount})</span>
                    <span>• {p.soldLabel}</span>
                  </div>
                  <p className="font-extrabold text-[var(--maroon)] text-sm mt-1 mb-3">{formatRupiah(p.price)}</p>
                </div>
                {inCart ? (
                  <div className="flex items-center justify-between bg-[var(--yellow)] rounded-full px-3 py-1.5 font-extrabold text-sm">
                    <button type="button" onClick={() => setQuantity(p.id, inCart.qty - 1)} className="px-2">−</button>
                    <span>{inCart.qty}</span>
                    <button type="button" onClick={() => addItem(p.id)} className="px-2">+</button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => addItem(p.id)}
                    className="m3-pill w-full bg-[var(--maroon)] text-[var(--ivory)] !py-2 !text-xs hover:bg-[var(--maroon-dark)]"
                  >
                    + Tambah
                  </button>
                )}
              </article>
            )
          })}
        </div>
      </div>

      {/* Right: Box-Themed Checkout Panel */}
      <aside className="rounded-[28px] overflow-hidden border-2 border-[var(--maroon)]/15 shadow-lg bg-[var(--ivory)] sticky top-24">
        <div className="cherish-maroon-grid px-5 py-4 text-[var(--ivory)] flex items-center justify-between">
          <div>
            <h2 className="font-extrabold text-lg">Keranjang Manismu</h2>
            <p className="text-xs text-[var(--yellow)]">Siap dikemas dalam box pita Cherish 21</p>
          </div>
          <div className="bg-[var(--ivory)] px-2.5 py-1.5 rounded-xl">
            <RibbonBow size={22} />
          </div>
        </div>

        <form onSubmit={handleCheckout} className="p-5 space-y-4">
          {items.length === 0 ? (
            <div className="text-center py-8 text-sm text-[var(--slate)]">
              Keranjang masih kosong. Yuk pilih roti sisir hangat!
            </div>
          ) : (
            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {items.map((item) => (
                <div key={item.product.id} className="flex items-center justify-between bg-[var(--cream)] px-3.5 py-2.5 rounded-xl text-xs">
                  <span className="font-semibold">{item.qty}x {item.product.name}</span>
                  <span className="font-extrabold text-[var(--maroon)]">{formatRupiah(item.product.price * item.qty)}</span>
                </div>
              ))}
            </div>
          )}

          <div className="grid grid-cols-2 gap-2">
            <input
              required
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Nama Pemesan"
              className="bg-[var(--cream)] px-3 py-2 rounded-xl text-xs outline-none border border-[var(--maroon)]/10"
            />
            <input
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="No. WhatsApp"
              className="bg-[var(--cream)] px-3 py-2 rounded-xl text-xs outline-none border border-[var(--maroon)]/10"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            {(['Ambil di Toko', 'Kurir Instan'] as const).map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setFulfillment(opt)}
                className={`m3-pill !py-2 !px-3 !text-xs ${
                  fulfillment === opt
                    ? 'bg-[var(--maroon)] text-[var(--ivory)]'
                    : 'bg-[var(--cream)] text-[var(--espresso)]'
                }`}
              >
                <MaterialIcon name={opt === 'Ambil di Toko' ? 'storefront' : 'local_shipping'} className="!text-[16px]" />
                {opt}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {['Hari Ini • 14:00 WIB', 'Besok • 09:00 WIB'].map((slot) => (
              <button
                key={slot}
                type="button"
                onClick={() => setScheduleTime(slot)}
                className={`text-[11px] font-bold px-3 py-1.5 rounded-full transition ${
                  scheduleTime === slot
                    ? 'bg-[var(--yellow)] text-[var(--espresso)]'
                    : 'bg-[var(--cream)] text-[var(--slate)]'
                }`}
              >
                {slot}
              </button>
            ))}
          </div>

          <div className="flex gap-2 text-xs">
            {(['QRIS', 'Transfer BCA'] as const).map((pay) => (
              <button
                key={pay}
                type="button"
                onClick={() => setPaymentMethod(pay)}
                className={`flex-1 py-2 rounded-xl font-bold border ${
                  paymentMethod === pay
                    ? 'border-[var(--maroon)] bg-[var(--maroon-soft)] text-[var(--maroon)]'
                    : 'border-transparent bg-[var(--cream)] text-[var(--slate)]'
                }`}
              >
                {pay}
              </button>
            ))}
          </div>

          {/* Info Pembayaran & Upload Bukti Bayar */}
          <div className="bg-[var(--cream)] rounded-2xl p-3.5 space-y-2.5 border border-[var(--maroon)]/15 text-xs">
            <div className="font-bold text-[var(--espresso)]">
              {paymentMethod === 'QRIS' ? (
                <span>Scan QRIS: <strong>Cherish 21 Bakery Surabaya</strong></span>
              ) : (
                <span>Transfer BCA: <strong>123-456-7890</strong> a.n. Cherish 21 Bakery</span>
              )}
            </div>

            <label className="block cursor-pointer">
              <div className="flex items-center justify-between gap-2 bg-[var(--ivory)] px-3 py-2 rounded-xl border border-dashed border-[var(--maroon)]/40 hover:bg-[var(--yellow)]/30 transition">
                <span className="flex items-center gap-2 font-semibold text-[var(--maroon)] truncate">
                  <MaterialIcon name="upload_file" className="!text-[16px]" />
                  {paymentProofName ? paymentProofName : 'Upload Bukti Bayar (Foto/SS)*'}
                </span>
                <span className="text-[10px] font-extrabold bg-[var(--yellow)] px-2 py-0.5 rounded-full shrink-0">
                  {paymentProofUrl ? 'Ganti' : 'Pilih File'}
                </span>
              </div>
              <input
                type="file"
                accept="image/*"
                required={!paymentProofUrl}
                onChange={handleProofUpload}
                className="sr-only"
              />
            </label>

            {paymentProofUrl && (
              <div className="flex items-center gap-2.5 bg-[var(--ivory)] p-2 rounded-xl">
                <img
                  src={paymentProofUrl}
                  alt="Preview bukti bayar"
                  className="w-12 h-12 rounded-lg object-cover border border-[var(--maroon)]/15"
                />
                <div className="text-[11px] text-[#246A34] font-bold">
                  ✓ Bukti pembayaran siap dikirim ke Admin
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-dashed border-[var(--maroon)]/25 pt-3">
            <div className="flex justify-between font-extrabold text-base mb-3">
              <span>Total</span>
              <span className="text-[var(--maroon)]">{formatRupiah(subtotal)}</span>
            </div>
            <button
              type="submit"
              disabled={items.length === 0}
              className="m3-pill w-full bg-[var(--maroon)] text-[var(--ivory)] !py-3 disabled:opacity-45 hover:bg-[var(--maroon-dark)]"
            >
              Buat Pesanan &amp; Bayar {paymentMethod}
              <MaterialIcon name="arrow_forward" />
            </button>
          </div>
        </form>
      </aside>
    </div>
  )
}
