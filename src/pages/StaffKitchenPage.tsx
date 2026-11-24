import { useState } from 'react'
import { DualPrintBillModal } from '../components/DualPrintBillModal'
import { MaterialIcon } from '../components/MaterialIcon'
import { useStoreOperations, type BakeryOrder, type OrderStatus } from '../context/StoreOperationsContext'

const columns: { key: OrderStatus; title: string; bg: string; next?: OrderStatus; btnLabel?: string }[] = [
  { key: 'masuk', title: 'Pesanan Masuk', bg: 'bg-[var(--maroon-soft)]', next: 'diproses', btnLabel: 'Proses & Print Dapur' },
  { key: 'diproses', title: 'Diproses / Oven', bg: 'bg-[var(--cream)]', next: 'packing', btnLabel: 'Lanjut Packing' },
  { key: 'packing', title: 'Siap Packing Box', bg: 'bg-[var(--cream)]', next: 'selesai', btnLabel: 'Selesaikan Order' },
  { key: 'selesai', title: 'Selesai / Dikirim', bg: 'bg-[#EEF6EE]' },
]

export function StaffKitchenPage() {
  const { orders, updateOrderStatus } = useStoreOperations()
  const [filter, setFilter] = useState<'Semua' | 'Online Web' | 'Kasir Toko'>('Semua')
  const [printOrder, setPrintOrder] = useState<BakeryOrder | null>(null)

  const filtered = orders.filter((o) => filter === 'Semua' || o.source === filter)
  const activeCount = orders.filter((o) => o.status !== 'selesai').length

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-[var(--espresso)]">Pantauan Pesanan Online &amp; Antrian Dapur</h1>
          <p className="text-xs text-[var(--slate)]">Semua order online &amp; kasir toko diproses di satu antrean</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="cherish-sticker">🔥 {activeCount} Pesanan Aktif</span>
          {(['Semua', 'Online Web', 'Kasir Toko'] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`m3-pill !py-2 !px-4 !text-xs ${
                filter === f ? 'bg-[var(--maroon)] text-[var(--ivory)]' : 'bg-[var(--cream)] text-[var(--espresso)]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
        {columns.map((col) => {
          const colOrders = filtered.filter((o) => o.status === col.key)
          return (
            <div key={col.key} className={`${col.bg} rounded-[22px] p-3.5 space-y-3 min-h-[420px]`}>
              <div className="font-extrabold text-sm px-1 flex justify-between">
                <span>{col.title}</span>
                <span className="text-[var(--maroon)]">({colOrders.length})</span>
              </div>

              {colOrders.map((order) => (
                <div key={order.id} className="bg-[var(--ivory)] rounded-2xl p-3.5 shadow-sm border border-[var(--maroon)]/10 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-xs text-[var(--maroon)]">{order.id}</span>
                    <span
                      className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                        order.source === 'Online Web'
                          ? 'bg-[var(--maroon)] text-[var(--ivory)]'
                          : 'bg-[var(--yellow)] text-[var(--espresso)]'
                      }`}
                    >
                      {order.source}
                    </span>
                  </div>

                  <div>
                    <div className="font-bold text-sm">{order.customerName}</div>
                    <div className="text-[11px] text-[var(--slate)]">{order.fulfillment} • {order.createdAt}</div>
                  </div>

                  <div className="text-xs text-[var(--espresso)] space-y-0.5 border-y border-dashed border-stone-200 py-2">
                    {order.items.map((it) => (
                      <div key={it.productId}><strong>{it.qty}x</strong> {it.name}</div>
                    ))}
                    {order.note && <div className="text-[var(--maroon)] font-semibold pt-1">Note: {order.note}</div>}
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setPrintOrder(order)}
                      title="Print Tiket Dapur & Label Paket"
                      className="m3-pill bg-[var(--cream)] text-[var(--maroon)] !py-2 !px-3 !text-xs hover:bg-[var(--cream-deep)]"
                    >
                      <MaterialIcon name="print" className="!text-[16px]" />
                    </button>
                    {col.next ? (
                      <button
                        type="button"
                        onClick={() => {
                          if (col.key === 'masuk') setPrintOrder(order)
                          updateOrderStatus(order.id, col.next!)
                        }}
                        className={`m3-pill flex-1 !py-2 !px-3 !text-xs ${
                          col.key === 'packing'
                            ? 'bg-[var(--maroon)] text-[var(--ivory)]'
                            : 'bg-[var(--yellow)] text-[var(--espresso)]'
                        }`}
                      >
                        {col.btnLabel}
                      </button>
                    ) : (
                      <div className="flex items-center gap-1 text-xs font-bold text-[#2E7D32] py-1">
                        <MaterialIcon name="check_circle" className="!text-[16px]" /> Selesai
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )
        })}
      </div>

      <DualPrintBillModal order={printOrder} onClose={() => setPrintOrder(null)} />
    </div>
  )
}
