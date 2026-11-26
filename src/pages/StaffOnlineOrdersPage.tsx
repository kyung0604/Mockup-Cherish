import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { DualPrintBillModal } from '../components/DualPrintBillModal'
import { MaterialIcon } from '../components/MaterialIcon'
import {
  useStoreOperations,
  type BakeryOrder,
  type OrderStatus,
  type PaymentStatus,
} from '../context/StoreOperationsContext'
import { formatRupiah } from '../data/products'
import { buildOrderWaLink } from '../utils/whatsapp'

type FilterTab = 'Semua' | 'Perlu Verifikasi' | 'Siap Kirim / Ambil' | 'Selesai'

const orderStatusLabel: Record<OrderStatus, string> = {
  masuk: 'Baru Masuk',
  diproses: 'Diproses / Oven',
  packing: 'Siap Packing',
  selesai: 'Selesai',
}

export function StaffOnlineOrdersPage() {
  const { orders, updatePaymentStatus, updateOrderStatus } = useStoreOperations()
  const [tab, setTab] = useState<FilterTab>('Semua')
  const [query, setQuery] = useState('')
  const [printOrder, setPrintOrder] = useState<BakeryOrder | null>(null)

  const [manageOrder, setManageOrder] = useState<BakeryOrder | null>(null)
  const [draftPaymentStatus, setDraftPaymentStatus] = useState<PaymentStatus>('Menunggu Verifikasi')
  const [draftOrderStatus, setDraftOrderStatus] = useState<OrderStatus>('masuk')

  const needVerifyCount = orders.filter((o) => o.paymentStatus === 'Menunggu Verifikasi').length
  const inProgressCount = orders.filter((o) => o.status !== 'selesai').length
  const doneCount = orders.filter((o) => o.status === 'selesai').length

  const filtered = orders.filter((o) => {
    const matchQuery =
      o.id.toLowerCase().includes(query.toLowerCase()) ||
      o.customerName.toLowerCase().includes(query.toLowerCase())
    if (!matchQuery) return false
    if (tab === 'Perlu Verifikasi') return o.paymentStatus === 'Menunggu Verifikasi'
    if (tab === 'Siap Kirim / Ambil') return o.paymentStatus === 'Terverifikasi' && o.shippingStatus !== 'Selesai'
    if (tab === 'Selesai') return o.status === 'selesai'
    return true
  })

  const openManageModal = (order: BakeryOrder) => {
    setManageOrder(order)
    setDraftPaymentStatus(order.paymentStatus)
    setDraftOrderStatus(order.status)
  }

  const handleSaveStatus = (e: React.FormEvent) => {
    e.preventDefault()
    if (!manageOrder) return
    updatePaymentStatus(manageOrder.id, draftPaymentStatus)
    updateOrderStatus(manageOrder.id, draftOrderStatus)
    setManageOrder(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[var(--espresso)]">
            Manajemen Pesanan &amp; Verifikasi Pembayaran
          </h1>
          <p className="text-xs text-[var(--slate)]">
            Cek bukti transfer/QRIS, ubah status pembayaran &amp; status pesanan, dan cetak bill
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {needVerifyCount > 0 && (
            <span className="cherish-sticker">⏳ {needVerifyCount} Perlu Verifikasi Bayar</span>
          )}
          <Link to="/staff/kasir" className="m3-pill bg-[var(--maroon)] text-[var(--ivory)] !py-2 !px-4 !text-xs">
            + Buat Pesanan
          </Link>
        </div>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="m3-card p-4">
          <div className="text-xs font-bold text-[var(--slate)]">Total Pesanan</div>
          <div className="text-2xl font-extrabold text-[var(--maroon)] mt-1">{243 + orders.length}</div>
        </div>
        <div className="bg-[var(--yellow)] rounded-3xl p-4 shadow-sm">
          <div className="text-xs font-bold text-[var(--espresso)]">Perlu Verifikasi Bayar</div>
          <div className="text-2xl font-extrabold text-[var(--maroon)] mt-1">{needVerifyCount}</div>
        </div>
        <div className="m3-card p-4">
          <div className="text-xs font-bold text-[var(--slate)]">Dalam Proses / Kirim</div>
          <div className="text-2xl font-extrabold text-[var(--maroon)] mt-1">{inProgressCount}</div>
        </div>
        <div className="m3-card p-4">
          <div className="text-xs font-bold text-[var(--slate)]">Selesai Hari Ini</div>
          <div className="text-2xl font-extrabold text-[var(--maroon)] mt-1">{doneCount + 21}</div>
        </div>
      </div>

      {/* Search & Filter + Table */}
      <div className="m3-card p-5 space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex-1 min-w-[220px] flex items-center gap-2 bg-[var(--ivory)] px-4 py-2 rounded-full border border-[var(--maroon)]/10">
            <MaterialIcon name="search" className="!text-[18px] text-[var(--slate)]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari ID pesanan, nama pelanggan..."
              className="bg-transparent outline-none text-xs w-full"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {(['Semua', 'Perlu Verifikasi', 'Siap Kirim / Ambil', 'Selesai'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`m3-pill !py-1.5 !px-3.5 !text-xs ${
                  tab === t ? 'bg-[var(--maroon)] text-[var(--ivory)]' : 'bg-[var(--ivory)] text-[var(--espresso)]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="text-[var(--slate)] border-b border-[var(--maroon)]/10">
                <th className="py-2">ID</th>
                <th className="py-2">Pelanggan &amp; Sumber</th>
                <th className="py-2">Detail Item</th>
                <th className="py-2">Pembayaran</th>
                <th className="py-2">Status Pesanan</th>
                <th className="py-2">Total</th>
                <th className="py-2 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--maroon)]/5">
              {filtered.map((order) => {
                const isVerified = order.paymentStatus === 'Terverifikasi'
                const isRejected = order.paymentStatus === 'Ditolak'
                return (
                  <tr key={order.id}>
                    <td className="py-3 font-extrabold text-[var(--maroon)]">{order.id}</td>
                    <td className="py-3 font-semibold">
                      {order.customerName}
                      <span className="text-[var(--slate)] font-normal"> • {order.source}</span>
                    </td>
                    <td className="py-3 text-[var(--slate)]">
                      {order.items.map((i) => `${i.qty}x ${i.name}`).join(', ')}
                    </td>
                    <td className="py-3">
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-bold text-[11px] ${
                          isVerified
                            ? 'bg-[#E3F3E6] text-[#246A34]'
                            : isRejected
                              ? 'bg-[var(--maroon-soft)] text-[var(--maroon)]'
                              : 'bg-[var(--yellow)] text-[var(--espresso)]'
                        }`}
                      >
                        {order.paymentStatus} ({order.paymentMethod})
                      </span>
                    </td>
                    <td className="py-3">
                      <span className="px-2.5 py-0.5 rounded-full font-bold text-[11px] bg-[var(--ivory)] border border-[var(--maroon)]/15">
                        {orderStatusLabel[order.status]}
                      </span>
                    </td>
                    <td className="py-3 font-extrabold">{formatRupiah(order.total)}</td>
                    <td className="py-3 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openManageModal(order)}
                          title="Kelola & Verifikasi Pembayaran"
                          className="m3-pill bg-[var(--yellow)] text-[var(--espresso)] !py-1.5 !px-3 !text-[11px] hover:bg-[var(--yellow-bright)]"
                        >
                          <MaterialIcon name="edit" className="!text-[14px]" />
                          Kelola Status
                        </button>
                        <a
                          href={buildOrderWaLink(order, 'konfirmasi')}
                          target="_blank"
                          rel="noreferrer"
                          title="WA #1: Konfirmasi Pesanan & Mulai Diproses"
                          className="m3-pill bg-[#E3F3E6] text-[#246A34] !py-1.5 !px-3 !text-[11px] hover:bg-[#cdebd2]"
                        >
                          <MaterialIcon name="chat" className="!text-[14px]" />
                          WA Konfirmasi
                        </a>
                        <button
                          type="button"
                          onClick={() => setPrintOrder(order)}
                          title="Cetak 2 Bill"
                          className="m3-pill bg-[var(--maroon)] text-[var(--ivory)] !py-1.5 !px-2.5 !text-[11px]"
                        >
                          <MaterialIcon name="print" className="!text-[14px]" />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Popup Kelola Status Pesanan & Verifikasi Pembayaran */}
      <AnimatePresence>
        {manageOrder && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs">
            <motion.form
              onSubmit={handleSaveStatus}
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg rounded-[28px] bg-[var(--ivory)] p-6 shadow-2xl border-2 border-[var(--maroon)]/15 space-y-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-extrabold text-[var(--maroon)]">
                    Kelola Pesanan {manageOrder.id}
                  </h3>
                  <p className="text-xs text-[var(--slate)]">
                    {manageOrder.customerName} • {manageOrder.fulfillment} ({formatRupiah(manageOrder.total)})
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setManageOrder(null)}
                  className="w-8 h-8 rounded-full bg-[var(--cream)] flex items-center justify-center"
                >
                  <MaterialIcon name="close" className="!text-[18px]" />
                </button>
              </div>

              {/* Bukti Pembayaran Pelanggan */}
              <div className="bg-[var(--cream)] rounded-2xl p-4 space-y-2 border border-[var(--maroon)]/10">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span>Bukti Pembayaran ({manageOrder.paymentMethod})</span>
                  <span className="text-[var(--maroon)]">{manageOrder.paymentProofName || 'Bukti_Transfer.jpg'}</span>
                </div>
                {manageOrder.paymentProofUrl ? (
                  <img
                    src={manageOrder.paymentProofUrl}
                    alt="Bukti pembayaran pelanggan"
                    className="w-full max-h-48 object-contain rounded-xl bg-white border border-[var(--maroon)]/10"
                  />
                ) : (
                  <div className="bg-white rounded-xl p-4 text-center border border-dashed border-[var(--maroon)]/30 text-xs text-[var(--slate)]">
                    <MaterialIcon name="receipt_long" className="text-[var(--maroon)] mb-1" />
                    <div>Bukti {manageOrder.paymentMethod} sebesar <strong>{formatRupiah(manageOrder.total)}</strong> terlampir</div>
                  </div>
                )}
              </div>

              {/* Ubah Status Pembayaran */}
              <div className="space-y-2">
                <label className="block text-xs font-extrabold text-[var(--espresso)]">
                  Status Pembayaran
                </label>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  {(['Menunggu Verifikasi', 'Terverifikasi', 'Ditolak'] as const).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => {
                        setDraftPaymentStatus(st)
                        if (st === 'Terverifikasi' && draftOrderStatus === 'masuk') {
                          setDraftOrderStatus('diproses')
                        }
                      }}
                      className={`py-2 px-2 rounded-xl font-bold border transition ${
                        draftPaymentStatus === st
                          ? st === 'Terverifikasi'
                            ? 'bg-[#E3F3E6] border-[#246A34] text-[#246A34]'
                            : st === 'Ditolak'
                              ? 'bg-[var(--maroon-soft)] border-[var(--maroon)] text-[var(--maroon)]'
                              : 'bg-[var(--yellow)] border-[var(--espresso)] text-[var(--espresso)]'
                          : 'bg-[var(--cream)] border-transparent text-[var(--slate)]'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {/* Ubah Status Pesanan */}
              <div className="space-y-2">
                <label className="block text-xs font-extrabold text-[var(--espresso)]">
                  Status Pesanan / Dapur
                </label>
                <select
                  value={draftOrderStatus}
                  onChange={(e) => setDraftOrderStatus(e.target.value as OrderStatus)}
                  className="w-full bg-[var(--cream)] px-3.5 py-2.5 rounded-xl text-xs font-bold outline-none border border-[var(--maroon)]/15"
                >
                  <option value="masuk">Baru Masuk</option>
                  <option value="diproses">Diproses / Oven</option>
                  <option value="packing">Siap Packing Box</option>
                  <option value="selesai">Selesai</option>
                </select>
              </div>

              <div className="flex flex-wrap justify-between items-center gap-2 pt-2">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setManageOrder(null)
                      setPrintOrder(manageOrder)
                    }}
                    className="m3-pill bg-[var(--cream)] text-[var(--maroon)] !py-2.5 !px-3.5 !text-xs"
                  >
                    <MaterialIcon name="print" className="!text-[16px]" />
                    2 Bill
                  </button>
                  <a
                    href={buildOrderWaLink(
                      {
                        ...manageOrder,
                        paymentStatus: draftPaymentStatus,
                        status: draftOrderStatus,
                      },
                      'konfirmasi',
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="m3-pill bg-[#E3F3E6] text-[#246A34] !py-2.5 !px-3.5 !text-xs"
                  >
                    <MaterialIcon name="chat" className="!text-[16px]" />
                    WA Konfirmasi Proses
                  </a>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setManageOrder(null)}
                    className="m3-pill bg-[var(--cream)] text-[var(--espresso)] !py-2.5 !px-4 !text-xs"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="m3-pill bg-[var(--maroon)] text-[var(--ivory)] !py-2.5 !px-5 !text-xs"
                  >
                    Simpan &amp; Konfirmasi
                  </button>
                </div>
              </div>
            </motion.form>
          </div>
        )}
      </AnimatePresence>

      <DualPrintBillModal order={printOrder} onClose={() => setPrintOrder(null)} />
    </div>
  )
}
