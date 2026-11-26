import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { MaterialIcon } from '../components/MaterialIcon'
import { useStoreOperations } from '../context/StoreOperationsContext'
import { formatRupiah, type LoyalCustomer } from '../data/products'

type MasterTab = 'produk' | 'promo' | 'pelanggan'
type CustomerFilter = 'Semua' | 'Reseller' | 'Perlu Reminder' | 'Reguler'

const MIN_RESELLER_WEEKLY_PCS = 50

export function StaffMasterPage() {
  const {
    masterProducts,
    vouchers,
    customers,
    toggleProductActive,
    updateProductStock,
    toggleVoucher,
    upsertCustomer,
  } = useStoreOperations()

  const [tab, setTab] = useState<MasterTab>('produk')
  const [custQuery, setCustQuery] = useState('')
  const [custFilter, setCustFilter] = useState<CustomerFilter>('Semua')
  const [editingCustomer, setEditingCustomer] = useState<LoyalCustomer | null>(null)

  const resellerNeedReminder = customers.filter(
    (c) => c.isReseller && c.weeklyPcs < MIN_RESELLER_WEEKLY_PCS,
  )

  const filteredCustomers = customers.filter((c) => {
    const q = custQuery.toLowerCase()
    const matchQ =
      c.name.toLowerCase().includes(q) ||
      c.phone.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      c.memberNo.toLowerCase().includes(q)
    if (!matchQ) return false
    if (custFilter === 'Reseller') return c.isReseller
    if (custFilter === 'Perlu Reminder') return c.isReseller && c.weeklyPcs < MIN_RESELLER_WEEKLY_PCS
    if (custFilter === 'Reguler') return !c.isReseller
    return true
  })

  const openNewCustomerModal = () => {
    const nextNo = String(customers.length + 1).padStart(3, '0')
    setEditingCustomer({
      id: `c-${Date.now()}`,
      memberNo: `MEM-${nextNo}`,
      name: '',
      phone: '',
      email: '',
      totalOrders: 0,
      totalSpent: 0,
      favorite: masterProducts[0]?.name ?? 'Roti Sisir Mentega Klasik',
      isReseller: false,
      weeklyPcs: 0,
    })
  }

  const handleSaveCustomer = (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingCustomer || !editingCustomer.name.trim() || !editingCustomer.phone.trim()) return
    upsertCustomer(editingCustomer)
    setEditingCustomer(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[var(--espresso)]">
            Master Data (Produk, Promo &amp; Pelanggan)
          </h1>
          <p className="text-xs text-[var(--slate)]">
            Kelola katalog menu, stok oven harian, voucher promo, serta member &amp; reseller
          </p>
        </div>
        {tab === 'pelanggan' && (
          <button
            type="button"
            onClick={openNewCustomerModal}
            className="m3-pill bg-[var(--maroon)] text-[var(--ivory)] !py-2 !px-4 !text-xs"
          >
            + Tambah Pelanggan
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { key: 'produk', label: 'Master Produk & Katalog' },
          { key: 'promo', label: 'Promo & Voucher' },
          { key: 'pelanggan', label: `Data Pelanggan & Reseller (${customers.length})` },
        ].map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key as MasterTab)}
            className={`m3-pill !py-2 !px-4 !text-xs ${
              tab === t.key ? 'bg-[var(--maroon)] text-[var(--ivory)]' : 'bg-[var(--cream)] text-[var(--espresso)]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'produk' && (
        <div className="m3-card p-5 overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="text-[var(--slate)] border-b border-[var(--maroon)]/10">
                <th className="py-2">Produk</th>
                <th className="py-2">Kategori</th>
                <th className="py-2">Harga</th>
                <th className="py-2">Stok Harian</th>
                <th className="py-2">Rating &amp; Terjual</th>
                <th className="py-2 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--maroon)]/5">
              {masterProducts.map((p) => (
                <tr key={p.id}>
                  <td className="py-3 font-bold">{p.name}</td>
                  <td className="py-3">
                    <span className="cherish-sticker !text-[10px] !py-0.5 !px-2.5">{p.category}</span>
                  </td>
                  <td className="py-3 font-extrabold text-[var(--maroon)]">{formatRupiah(p.price)}</td>
                  <td className="py-3">
                    <div className="inline-flex items-center gap-2 bg-[var(--ivory)] px-2.5 py-1 rounded-full">
                      <button type="button" onClick={() => updateProductStock(p.id, p.stock - 1)} className="font-bold px-1">−</button>
                      <span className="font-extrabold">{p.stock}</span>
                      <button type="button" onClick={() => updateProductStock(p.id, p.stock + 1)} className="font-bold px-1">+</button>
                    </div>
                  </td>
                  <td className="py-3">★ {p.rating} ({p.soldLabel})</td>
                  <td className="py-3 text-right">
                    <button
                      type="button"
                      onClick={() => toggleProductActive(p.id)}
                      className={`px-3 py-1 rounded-full font-bold text-[11px] ${
                        p.active ? 'bg-[#E3F3E6] text-[#246A34]' : 'bg-[var(--maroon-soft)] text-[var(--maroon)]'
                      }`}
                    >
                      {p.active ? 'Aktif' : 'Nonaktif'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'promo' && (
        <div className="grid md:grid-cols-3 gap-4">
          {vouchers.map((v) => (
            <div key={v.id} className="m3-card p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-sm text-[var(--maroon)]">{v.code}</span>
                <span className="cherish-sticker !text-[10px]">{v.discountLabel}</span>
              </div>
              <div className="font-bold text-sm">{v.title}</div>
              <div className="text-xs text-[var(--slate)]">{v.desc}</div>
              <button
                type="button"
                onClick={() => toggleVoucher(v.id)}
                className={`m3-pill w-full !py-2 !text-xs ${
                  v.active ? 'bg-[#E3F3E6] text-[#246A34]' : 'bg-[var(--ivory)] text-[var(--slate)]'
                }`}
              >
                {v.active ? 'Voucher Aktif ✓' : 'Nonaktif (Klik untuk Aktifkan)'}
              </button>
            </div>
          ))}
        </div>
      )}

      {tab === 'pelanggan' && (
        <div className="space-y-4">
          {/* Reseller Weekly Minimum Alert Banner */}
          {resellerNeedReminder.length > 0 && (
            <div className="bg-[var(--yellow)] rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 border border-[var(--maroon)]/15 shadow-sm">
              <div className="flex items-center gap-3">
                <MaterialIcon name="notifications_active" className="text-[var(--maroon)]" />
                <div className="text-xs">
                  <strong className="text-[var(--maroon)]">
                    {resellerNeedReminder.length} Reseller belum mencapai target minimal 50 pcs minggu ini!
                  </strong>
                  <div className="text-[var(--espresso)] mt-0.5">
                    {resellerNeedReminder
                      .map((r) => `${r.name} (${r.weeklyPcs}/50 pcs, kurang ${MIN_RESELLER_WEEKLY_PCS - r.weeklyPcs} pcs)`)
                      .join(' • ')}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setCustFilter('Perlu Reminder')}
                className="m3-pill bg-[var(--maroon)] text-[var(--ivory)] !py-1.5 !px-3.5 !text-xs"
              >
                Lihat Daftar Reminder
              </button>
            </div>
          )}

          {/* Search & Filter */}
          <div className="m3-card p-5 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex-1 min-w-[220px] flex items-center gap-2 bg-[var(--ivory)] px-4 py-2 rounded-full border border-[var(--maroon)]/10">
                <MaterialIcon name="search" className="!text-[18px] text-[var(--slate)]" />
                <input
                  value={custQuery}
                  onChange={(e) => setCustQuery(e.target.value)}
                  placeholder="Cari No. Member, No. HP/WA, Email, atau Nama..."
                  className="bg-transparent outline-none text-xs w-full"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {(['Semua', 'Reseller', 'Perlu Reminder', 'Reguler'] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setCustFilter(f)}
                    className={`m3-pill !py-1.5 !px-3.5 !text-xs ${
                      custFilter === f
                        ? 'bg-[var(--maroon)] text-[var(--ivory)]'
                        : 'bg-[var(--ivory)] text-[var(--espresso)]'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="text-[var(--slate)] border-b border-[var(--maroon)]/10">
                    <th className="py-2">No. Member</th>
                    <th className="py-2">Pelanggan &amp; Email</th>
                    <th className="py-2">No. HP / WA (Primary)</th>
                    <th className="py-2">Pesanan &amp; Belanja</th>
                    <th className="py-2">Produk Favorit</th>
                    <th className="py-2">Status &amp; Kuota Mingguan</th>
                    <th className="py-2 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--maroon)]/5">
                  {filteredCustomers.map((c) => {
                    const shortage = Math.max(0, MIN_RESELLER_WEEKLY_PCS - c.weeklyPcs)
                    return (
                      <tr key={c.id}>
                        <td className="py-3 font-extrabold text-[var(--maroon)]">{c.memberNo}</td>
                        <td className="py-3">
                          <div className="font-bold text-[var(--espresso)]">{c.name}</div>
                          <div className="text-[11px] text-[var(--slate)]">{c.email || '-'}</div>
                        </td>
                        <td className="py-3 font-semibold">{c.phone}</td>
                        <td className="py-3">
                          <div className="font-bold">{c.totalOrders}x order</div>
                          <div className="text-[11px] font-extrabold text-[var(--maroon)]">
                            {formatRupiah(c.totalSpent)}
                          </div>
                        </td>
                        <td className="py-3">{c.favorite}</td>
                        <td className="py-3">
                          {c.isReseller ? (
                            <div className="space-y-1">
                              <span className="inline-block bg-[var(--maroon)] text-[var(--ivory)] px-2.5 py-0.5 rounded-full text-[10px] font-extrabold">
                                Reseller (Harga Khusus)
                              </span>
                              {shortage > 0 ? (
                                <div className="text-[10px] font-bold text-[var(--maroon)] bg-[var(--yellow)] px-2 py-0.5 rounded-lg inline-block">
                                  ⚠ {c.weeklyPcs}/50 pcs minggu ini (Kurang {shortage} pcs — Beli lagi!)
                                </div>
                              ) : (
                                <div className="text-[10px] font-bold text-[#246A34]">
                                  ✓ {c.weeklyPcs}/50 pcs minggu ini (Aman)
                                </div>
                              )}
                            </div>
                          ) : (
                            <span className="bg-[var(--ivory)] text-[var(--slate)] px-2.5 py-0.5 rounded-full text-[10px] font-bold">
                              Reguler
                            </span>
                          )}
                        </td>
                        <td className="py-3 text-right">
                          <button
                            type="button"
                            onClick={() => setEditingCustomer({ ...c })}
                            className="m3-pill bg-[var(--ivory)] text-[var(--maroon)] !py-1.5 !px-3 !text-[11px] border border-[var(--maroon)]/15 hover:bg-[var(--yellow)]"
                          >
                            <MaterialIcon name="edit" className="!text-[14px]" />
                            Edit
                          </button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Modal Edit / Tambah Pelanggan & Reseller */}
      <AnimatePresence>
        {editingCustomer && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs">
            <motion.form
              onSubmit={handleSaveCustomer}
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg rounded-[28px] bg-[var(--ivory)] p-6 shadow-2xl border-2 border-[var(--maroon)]/15 space-y-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-extrabold text-[var(--maroon)]">Edit Data Pelanggan &amp; Reseller</h3>
                  <p className="text-xs text-[var(--slate)]">No. HP/WA digunakan sebagai identitas utama member</p>
                </div>
                <button
                  type="button"
                  onClick={() => setEditingCustomer(null)}
                  className="w-8 h-8 rounded-full bg-[var(--cream)] flex items-center justify-center"
                >
                  <MaterialIcon name="close" className="!text-[18px]" />
                </button>
              </div>

              <div className="grid sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block font-bold text-[var(--slate)] mb-1">No. Member</label>
                  <input
                    required
                    value={editingCustomer.memberNo}
                    onChange={(e) => setEditingCustomer({ ...editingCustomer, memberNo: e.target.value })}
                    className="w-full bg-[var(--cream)] px-3 py-2.5 rounded-xl outline-none font-bold"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[var(--slate)] mb-1">No. HP / WA (Primary)*</label>
                  <input
                    required
                    value={editingCustomer.phone}
                    onChange={(e) => setEditingCustomer({ ...editingCustomer, phone: e.target.value })}
                    placeholder="0812-xxxx-xxxx"
                    className="w-full bg-[var(--cream)] px-3 py-2.5 rounded-xl outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[var(--slate)] mb-1">Nama Pelanggan*</label>
                  <input
                    required
                    value={editingCustomer.name}
                    onChange={(e) => setEditingCustomer({ ...editingCustomer, name: e.target.value })}
                    className="w-full bg-[var(--cream)] px-3 py-2.5 rounded-xl outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[var(--slate)] mb-1">Email</label>
                  <input
                    type="email"
                    value={editingCustomer.email}
                    onChange={(e) => setEditingCustomer({ ...editingCustomer, email: e.target.value })}
                    placeholder="nama@email.com"
                    className="w-full bg-[var(--cream)] px-3 py-2.5 rounded-xl outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[var(--slate)] mb-1">Total Pesanan</label>
                  <input
                    type="number"
                    min="0"
                    value={editingCustomer.totalOrders}
                    onChange={(e) =>
                      setEditingCustomer({ ...editingCustomer, totalOrders: Number(e.target.value) || 0 })
                    }
                    className="w-full bg-[var(--cream)] px-3 py-2.5 rounded-xl outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[var(--slate)] mb-1">Total Belanja (Rp)</label>
                  <input
                    type="number"
                    min="0"
                    value={editingCustomer.totalSpent}
                    onChange={(e) =>
                      setEditingCustomer({ ...editingCustomer, totalSpent: Number(e.target.value) || 0 })
                    }
                    className="w-full bg-[var(--cream)] px-3 py-2.5 rounded-xl outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-bold text-[var(--slate)] mb-1">Produk Favorit</label>
                  <input
                    value={editingCustomer.favorite}
                    onChange={(e) => setEditingCustomer({ ...editingCustomer, favorite: e.target.value })}
                    className="w-full bg-[var(--cream)] px-3 py-2.5 rounded-xl outline-none"
                  />
                </div>
              </div>

              {/* Reseller Toggle & 50 pcs/minggu Rule */}
              <div className="bg-[var(--cream)] rounded-2xl p-4 space-y-3 border border-[var(--maroon)]/15">
                <label className="flex items-center justify-between cursor-pointer">
                  <div>
                    <div className="font-extrabold text-sm text-[var(--maroon)]">Jadikan Reseller (Harga Lebih Murah)</div>
                    <div className="text-[11px] text-[var(--slate)]">Syarat aktif: minimal pembelian 50 pcs / minggu</div>
                  </div>
                  <input
                    type="checkbox"
                    checked={editingCustomer.isReseller}
                    onChange={(e) => setEditingCustomer({ ...editingCustomer, isReseller: e.target.checked })}
                    className="w-5 h-5 accent-[var(--maroon)]"
                  />
                </label>

                {editingCustomer.isReseller && (
                  <div className="pt-2 border-t border-[var(--maroon)]/10 space-y-2 text-xs">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-bold">Pembelian Minggu Ini (pcs):</span>
                      <input
                        type="number"
                        min="0"
                        value={editingCustomer.weeklyPcs}
                        onChange={(e) =>
                          setEditingCustomer({ ...editingCustomer, weeklyPcs: Number(e.target.value) || 0 })
                        }
                        className="w-24 bg-[var(--ivory)] px-3 py-1.5 rounded-xl font-extrabold text-center outline-none"
                      />
                    </div>
                    {editingCustomer.weeklyPcs < MIN_RESELLER_WEEKLY_PCS ? (
                      <div className="bg-[var(--yellow)] text-[var(--espresso)] p-2.5 rounded-xl font-bold text-[11px]">
                        ⚠ Belum mencapai 50 pcs/minggu (Kurang {MIN_RESELLER_WEEKLY_PCS - editingCustomer.weeklyPcs} pcs lagi). Kirim notif reminder untuk beli lagi!
                      </div>
                    ) : (
                      <div className="bg-[#E3F3E6] text-[#246A34] p-2.5 rounded-xl font-bold text-[11px]">
                        ✓ Memenuhi minimal 50 pcs/minggu. Harga Reseller aktif!
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingCustomer(null)}
                  className="m3-pill bg-[var(--cream)] text-[var(--espresso)] !py-2.5 !px-4 !text-xs"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="m3-pill bg-[var(--maroon)] text-[var(--ivory)] !py-2.5 !px-5 !text-xs"
                >
                  Simpan Data Pelanggan
                </button>
              </div>
            </motion.form>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
