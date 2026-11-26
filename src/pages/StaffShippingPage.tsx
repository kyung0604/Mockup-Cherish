import { useState } from 'react'
import { DualPrintBillModal } from '../components/DualPrintBillModal'
import { MaterialIcon } from '../components/MaterialIcon'
import { useStoreOperations, type BakeryOrder } from '../context/StoreOperationsContext'
import { buildOrderWaLink } from '../utils/whatsapp'

export function StaffShippingPage() {
  const { orders, updateShipping } = useStoreOperations()
  const [courierDrafts, setCourierDrafts] = useState<Record<string, string>>({})
  const [printOrder, setPrintOrder] = useState<BakeryOrder | null>(null)

  const shippingOrders = orders.filter((o) => o.source === 'Online Web' || o.fulfillment === 'Kurir Instan')

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[var(--espresso)]">Konfirmasi Pengiriman &amp; Ambil Toko</h1>
          <p className="text-xs text-[var(--slate)]">Input driver GoSend/GrabExpress atau konfirmasi pickup pelanggan</p>
        </div>
        <span className="cherish-sticker">🛵 {shippingOrders.filter((o) => o.shippingStatus !== 'Selesai').length} Paket Aktif</span>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {shippingOrders.map((order) => {
          const draft = courierDrafts[order.id] ?? order.courierNote ?? ''
          return (
            <article key={order.id} className="m3-card p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-sm text-[var(--maroon)]">
                  {order.id} • {order.customerName}
                </span>
                <span className="cherish-sticker !text-[10px] !py-1 !px-2.5">{order.shippingStatus}</span>
              </div>

              <div className="text-xs text-[var(--slate)]">
                <strong>{order.fulfillment}</strong> — Jadwal: {order.scheduleTime} • WA: {order.phone}
              </div>

              <input
                value={draft}
                onChange={(e) => setCourierDrafts((prev) => ({ ...prev, [order.id]: e.target.value }))}
                placeholder={
                  order.fulfillment === 'Kurir Instan'
                    ? 'Input driver / resi (cth: GoSend Instant - Pak Slamet)'
                    : 'Catatan pickup (cth: Sudah di meja kasir)'
                }
                className="w-full bg-[var(--ivory)] px-3.5 py-2.5 rounded-xl text-xs outline-none border border-[var(--maroon)]/10"
              />

              <div className="flex flex-wrap gap-2">
                {order.fulfillment === 'Kurir Instan' ? (
                  <button
                    type="button"
                    onClick={() => updateShipping(order.id, 'Sedang Dikirim', draft)}
                    className="m3-pill flex-1 bg-[var(--yellow)] text-[var(--espresso)] !py-2 !text-xs"
                  >
                    <MaterialIcon name="local_shipping" className="!text-[16px]" />
                    Konfirmasi Kirim
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => updateShipping(order.id, 'Siap Diambil', draft)}
                    className="m3-pill flex-1 bg-[var(--yellow)] text-[var(--espresso)] !py-2 !text-xs"
                  >
                    <MaterialIcon name="storefront" className="!text-[16px]" />
                    Siap Diambil
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => updateShipping(order.id, 'Selesai', draft)}
                  className="m3-pill bg-[#E3F3E6] text-[#246A34] !py-2 !px-3.5 !text-xs"
                >
                  Selesai ✓
                </button>
                <a
                  href={buildOrderWaLink(order, 'dikirim', draft)}
                  target="_blank"
                  rel="noreferrer"
                  className="m3-pill bg-[#E3F3E6] text-[#246A34] !py-2 !px-3.5 !text-xs hover:bg-[#cdebd2]"
                >
                  <MaterialIcon name="chat" className="!text-[16px]" />
                  {order.fulfillment === 'Ambil di Toko' ? 'WA Siap Diambil' : 'WA Dalam Perjalanan'}
                </a>
                <button
                  type="button"
                  onClick={() => setPrintOrder(order)}
                  className="m3-pill bg-[var(--maroon)] text-[var(--ivory)] !py-2 !px-3.5 !text-xs"
                >
                  <MaterialIcon name="print" className="!text-[16px]" />
                  Label
                </button>
              </div>
            </article>
          )
        })}
      </div>

      <DualPrintBillModal order={printOrder} onClose={() => setPrintOrder(null)} />
    </div>
  )
}
