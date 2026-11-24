import { motion, AnimatePresence } from 'motion/react'
import type { BakeryOrder } from '../context/StoreOperationsContext'
import { formatRupiah } from '../data/products'
import { MaterialIcon } from './MaterialIcon'

type Props = {
  order: BakeryOrder | null
  onClose: () => void
}

export function DualPrintBillModal({ order, onClose }: Props) {
  return (
    <AnimatePresence>
      {order && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full max-w-2xl rounded-[28px] bg-[var(--cream)] p-6 shadow-2xl border-2 border-[var(--maroon)]/15"
          >
            <div className="no-print flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-extrabold text-[var(--maroon)]">Preview Cetak 2 Bill Otomatis</h3>
                <p className="text-xs text-[var(--slate)]">Siap cetak ke printer thermal 58mm/80mm untuk Dapur &amp; Label Box Customer</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="cherish-sticker !text-[11px]">{order.id}</span>
                <button
                  onClick={onClose}
                  aria-label="Tutup preview"
                  className="w-9 h-9 rounded-full bg-[var(--ivory)] flex items-center justify-center text-[var(--espresso)] hover:bg-[var(--cream-deep)]"
                >
                  <MaterialIcon name="close" />
                </button>
              </div>
            </div>

            <div className="print-bills-container grid sm:grid-cols-2 gap-4">
              {/* 1. TIKET DAPUR */}
              <div className="bg-white border-2 border-dashed border-stone-300 rounded-2xl p-4 font-mono text-xs shadow-sm">
                <div className="bg-[var(--yellow)] text-[var(--espresso)] font-sans font-extrabold text-center py-1.5 rounded-lg mb-3">
                  1. TIKET DAPUR (KITCHEN)
                </div>
                <div className="flex justify-between font-bold mb-1">
                  <span>{order.id}</span>
                  <span>{order.source.toUpperCase()}</span>
                </div>
                <div className="text-[var(--slate)] mb-3">Jam: {order.createdAt} • {order.scheduleTime}</div>
                <div className="border-y border-dashed border-stone-300 py-2.5 space-y-1.5">
                  {order.items.map((item) => (
                    <div key={item.productId} className="flex justify-between font-semibold">
                      <span><strong className="text-sm">{item.qty}x</strong> {item.name}</span>
                    </div>
                  ))}
                </div>
                {order.note && (
                  <div className="mt-3 bg-[var(--maroon-soft)] text-[var(--maroon)] p-2 rounded-lg font-sans font-bold">
                    Catatan: {order.note}
                  </div>
                )}
              </div>

              {/* 2. LABEL PAKET CUSTOMER */}
              <div className="bg-white border-2 border-[var(--maroon)] rounded-2xl overflow-hidden text-xs shadow-sm flex flex-col justify-between">
                <div>
                  <div className="bg-[var(--ivory)] px-3 py-2.5 text-center border-b-2 border-dotted border-[var(--maroon)]">
                    <div className="cherish-script text-lg text-[var(--maroon)]">cherish 21</div>
                    <div className="text-[9px] font-extrabold tracking-widest text-[var(--maroon)]">
                      2. LABEL PAKET CUSTOMER
                    </div>
                  </div>
                  <div className="p-3.5 space-y-2">
                    <div>
                      <div className="font-extrabold text-sm text-[var(--espresso)]">{order.customerName}</div>
                      <div className="text-[11px] text-[var(--slate)]">{order.phone} • {order.fulfillment}</div>
                    </div>
                    <div className="border-t border-dashed border-stone-200 pt-2 space-y-1 text-[11px]">
                      {order.items.map((item) => (
                        <div key={item.productId}>☑ {item.qty}x {item.name}</div>
                      ))}
                    </div>
                    <div className="pt-1 font-extrabold text-[var(--maroon)]">
                      Total: {formatRupiah(order.total)} ({order.paymentMethod})
                    </div>
                  </div>
                </div>
                <div className="cherish-maroon-grid text-[var(--ivory)] text-[10px] font-bold text-center py-1.5">
                  @cherish21bakery • Surabaya Timur
                </div>
              </div>
            </div>

            <div className="no-print mt-5 flex flex-wrap items-center justify-end gap-3">
              <button
                onClick={onClose}
                className="m3-pill bg-[var(--ivory)] text-[var(--espresso)] border border-stone-300"
              >
                Tutup
              </button>
              <button
                onClick={() => window.print()}
                className="m3-pill bg-[var(--maroon)] text-[var(--ivory)] shadow-md hover:bg-[var(--maroon-dark)]"
              >
                <MaterialIcon name="print" />
                Cetak Keduanya (Thermal Printer)
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
