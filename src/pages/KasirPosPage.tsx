import { useState } from 'react'
import { DualPrintBillModal } from '../components/DualPrintBillModal'
import { MaterialIcon } from '../components/MaterialIcon'
import { ProductImage } from '../components/Storefront'
import { useStoreOperations, type BakeryOrder, type OrderItem } from '../context/StoreOperationsContext'
import { formatRupiah, products, type Product } from '../data/products'

export function KasirPosPage() {
  const { createOrder } = useStoreOperations()
  const [posItems, setPosItems] = useState<OrderItem[]>([])
  const [customerName, setCustomerName] = useState('Walk-in Customer')
  const [phone, setPhone] = useState('-')
  const [note, setNote] = useState('')
  const [paymentMethod, setPaymentMethod] = useState<'QRIS' | 'Cash' | 'Debit'>('QRIS')
  const [printOrder, setPrintOrder] = useState<BakeryOrder | null>(null)

  const addProduct = (product: Product) => {
    setPosItems((prev) => {
      const existing = prev.find((i) => i.productId === product.id)
      if (existing) {
        return prev.map((i) => (i.productId === product.id ? { ...i, qty: i.qty + 1 } : i))
      }
      return [...prev, { productId: product.id, name: product.name, qty: 1, price: product.price }]
    })
  }

  const updateQty = (productId: number, qty: number) => {
    if (qty <= 0) {
      setPosItems((prev) => prev.filter((i) => i.productId !== productId))
      return
    }
    setPosItems((prev) => prev.map((i) => (i.productId === productId ? { ...i, qty } : i)))
  }

  const total = posItems.reduce((sum, i) => sum + i.price * i.qty, 0)

  const handlePayAndPrint = () => {
    if (posItems.length === 0) return
    const created = createOrder({
      customerName: customerName.trim() || 'Walk-in Customer',
      phone: phone.trim() || '-',
      source: 'Kasir Toko',
      fulfillment: 'Ambil di Toko',
      scheduleTime: 'Langsung',
      paymentMethod,
      items: posItems,
      total,
      note: note.trim() || undefined,
    })
    setPrintOrder(created)
    setPosItems([])
    setNote('')
  }

  return (
    <div className="grid xl:grid-cols-[1.35fr_0.95fr] gap-6 items-start">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <h1 className="text-2xl font-extrabold text-[var(--espresso)]">Kasir Toko (POS)</h1>
            <p className="text-xs text-[var(--slate)]">Input cepat pesanan pelanggan offline / walk-in</p>
          </div>
          <span className="cherish-sticker">🚶 Pelanggan Offline / Walk-in</span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => addProduct(p)}
              className="m3-card p-3.5 text-left hover:border-[var(--maroon)]/40 active:scale-[0.98]"
            >
              <div className="h-24 rounded-xl overflow-hidden bg-[var(--cream-deep)] mb-2.5">
                <ProductImage product={p} className="w-full h-full" />
              </div>
              <div className="font-bold text-sm text-[var(--espresso)]">{p.name}</div>
              <div className="font-extrabold text-sm text-[var(--maroon)] mt-1">{formatRupiah(p.price)}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Active Order Cart & Print */}
      <div className="bg-[var(--cream)] rounded-[28px] p-5 border-2 border-[var(--maroon)]/15 shadow-md space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-[var(--maroon)]">Pesanan Kasir Aktif</h2>
          <span className="text-xs font-bold text-[var(--slate)]">{posItems.length} item</span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <input
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Nama Pelanggan"
            className="bg-[var(--ivory)] px-3 py-2 rounded-xl text-xs outline-none border border-[var(--maroon)]/10"
          />
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="No. HP (opsional)"
            className="bg-[var(--ivory)] px-3 py-2 rounded-xl text-xs outline-none border border-[var(--maroon)]/10"
          />
        </div>

        <div className="space-y-2 max-h-56 overflow-y-auto">
          {posItems.length === 0 ? (
            <div className="text-center py-8 text-xs text-[var(--slate)] bg-[var(--ivory)] rounded-2xl">
              Tap produk di sebelah kiri untuk menambahkan ke bill kasir.
            </div>
          ) : (
            posItems.map((item) => (
              <div key={item.productId} className="flex items-center justify-between bg-[var(--ivory)] px-3.5 py-2.5 rounded-xl text-xs">
                <div>
                  <div className="font-bold">{item.name}</div>
                  <div className="text-[var(--maroon)] font-extrabold">{formatRupiah(item.price * item.qty)}</div>
                </div>
                <div className="flex items-center gap-2 bg-[var(--yellow)] rounded-full px-2.5 py-1 font-extrabold">
                  <button type="button" onClick={() => updateQty(item.productId, item.qty - 1)}>−</button>
                  <span>{item.qty}</span>
                  <button type="button" onClick={() => updateQty(item.productId, item.qty + 1)}>+</button>
                </div>
              </div>
            ))
          )}
        </div>

        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Catatan Dapur (contoh: Potong 8, Pita Merah)"
          className="w-full bg-[var(--ivory)] px-3.5 py-2.5 rounded-xl text-xs outline-none border border-[var(--maroon)]/10"
        />

        <div className="grid grid-cols-3 gap-2 text-xs">
          {(['QRIS', 'Cash', 'Debit'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setPaymentMethod(m)}
              className={`py-2 rounded-xl font-bold border ${
                paymentMethod === m
                  ? 'border-[var(--maroon)] bg-[var(--maroon-soft)] text-[var(--maroon)]'
                  : 'border-transparent bg-[var(--ivory)] text-[var(--slate)]'
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        <div className="border-t border-dashed border-[var(--maroon)]/25 pt-3">
          <div className="flex justify-between font-extrabold text-lg mb-3">
            <span>Total</span>
            <span className="text-[var(--maroon)]">{formatRupiah(total)}</span>
          </div>
          <button
            type="button"
            disabled={posItems.length === 0}
            onClick={handlePayAndPrint}
            className="m3-pill w-full bg-[var(--maroon)] text-[var(--ivory)] !py-3.5 disabled:opacity-45 hover:bg-[var(--maroon-dark)]"
          >
            <MaterialIcon name="print" />
            Bayar &amp; Cetak 2 Bill (Dapur + Paket)
          </button>
        </div>
      </div>

      <DualPrintBillModal order={printOrder} onClose={() => setPrintOrder(null)} />
    </div>
  )
}
