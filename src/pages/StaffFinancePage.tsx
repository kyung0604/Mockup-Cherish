import { useState } from 'react'
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { MaterialIcon } from '../components/MaterialIcon'
import { useStoreOperations } from '../context/StoreOperationsContext'
import { formatRupiah } from '../data/products'

const dailyChartData = [
  { day: 'Sen', pemasukan: 6200000, pengeluaran: 2100000 },
  { day: 'Sel', pemasukan: 5400000, pengeluaran: 1900000 },
  { day: 'Rab', pemasukan: 7100000, pengeluaran: 2600000 },
  { day: 'Kam', pemasukan: 6500000, pengeluaran: 2000000 },
  { day: 'Jum', pemasukan: 7900000, pengeluaran: 2900000 },
  { day: 'Sab', pemasukan: 8600000, pengeluaran: 3200000 },
  { day: 'Min', pemasukan: 7050000, pengeluaran: 2450000 },
]

export function StaffFinancePage() {
  const { transactions, orders, addExpense } = useStoreOperations()
  const [desc, setDesc] = useState('')
  const [category, setCategory] = useState('Bahan Baku')
  const [amount, setAmount] = useState('')

  const totalPemasukan = transactions
    .filter((t) => t.type === 'Pemasukan')
    .reduce((sum, t) => sum + t.amount, 0) + 48000000

  const totalPengeluaran = transactions
    .filter((t) => t.type === 'Pengeluaran')
    .reduce((sum, t) => sum + t.amount, 0) + 16900000

  const labaBersih = totalPemasukan - totalPengeluaran

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault()
    const num = Number(amount)
    if (!desc.trim() || !num || num <= 0) return
    addExpense(desc.trim(), category, num)
    setDesc('')
    setAmount('')
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[var(--espresso)]">Laporan Pemasukan &amp; Pengeluaran</h1>
          <p className="text-xs text-[var(--slate)]">Rekap otomatis dari Order Online, Kasir Toko, dan Belanja Bahan</p>
        </div>
        <span className="cherish-sticker">📅 November 2026</span>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="m3-card p-5">
          <div className="text-xs font-bold text-[var(--slate)]">Total Pemasukan</div>
          <div className="text-2xl font-extrabold text-[var(--maroon)] my-1.5">{formatRupiah(totalPemasukan)}</div>
          <div className="text-[11px] text-[var(--slate)]">Online Web + Kasir Toko</div>
        </div>
        <div className="m3-card p-5">
          <div className="text-xs font-bold text-[var(--slate)]">Total Pengeluaran</div>
          <div className="text-2xl font-extrabold text-[var(--espresso)] my-1.5">{formatRupiah(totalPengeluaran)}</div>
          <div className="text-[11px] text-[var(--slate)]">Bahan Baku, Box &amp; Operasional</div>
        </div>
        <div className="bg-[var(--yellow)] rounded-3xl p-5 shadow-md">
          <div className="text-xs font-bold text-[var(--espresso)]">Laba Bersih (Profit)</div>
          <div className="text-2xl font-extrabold text-[var(--maroon)] my-1.5">{formatRupiah(labaBersih)}</div>
          <div className="text-[11px] font-bold">Margin Sehat ✓</div>
        </div>
        <div className="m3-card p-5">
          <div className="text-xs font-bold text-[var(--slate)]">Total Pesanan Tercatat</div>
          <div className="text-2xl font-extrabold text-[var(--espresso)] my-1.5">{407 + orders.length} Order</div>
          <div className="text-[11px] text-[var(--slate)]">Bulan Ini</div>
        </div>
      </div>

      {/* Chart + Add Expense */}
      <div className="grid lg:grid-cols-[1.6fr_1fr] gap-5">
        <div className="m3-card p-5">
          <h2 className="font-extrabold text-base mb-4">Pemasukan vs Pengeluaran Mingguan</h2>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dailyChartData}>
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#6D5A57' }} axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip formatter={(v) => formatRupiah(Number(v))} />
                <Bar dataKey="pemasukan" name="Pemasukan" fill="#9B1B26" radius={[6, 6, 0, 0]} />
                <Bar dataKey="pengeluaran" name="Pengeluaran" fill="#FDE992" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <form onSubmit={handleAddExpense} className="m3-card p-5 space-y-3">
          <h2 className="font-extrabold text-base flex items-center gap-2">
            <MaterialIcon name="add_circle" className="text-[var(--maroon)]" />
            Catat Pengeluaran Baru
          </h2>
          <input
            required
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            placeholder="Contoh: Beli Butter & Tepung"
            className="w-full bg-[var(--ivory)] px-3.5 py-2.5 rounded-xl text-xs outline-none border border-[var(--maroon)]/10"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-[var(--ivory)] px-3.5 py-2.5 rounded-xl text-xs outline-none border border-[var(--maroon)]/10"
          >
            <option value="Bahan Baku">Bahan Baku</option>
            <option value="Packaging">Packaging &amp; Pita Box</option>
            <option value="Operasional">Listrik, Gas &amp; Operasional</option>
          </select>
          <input
            required
            type="number"
            min="1000"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Nominal (Rp)"
            className="w-full bg-[var(--ivory)] px-3.5 py-2.5 rounded-xl text-xs outline-none border border-[var(--maroon)]/10"
          />
          <button type="submit" className="m3-pill w-full bg-[var(--maroon)] text-[var(--ivory)] !py-2.5 !text-xs">
            Simpan Pengeluaran
          </button>
        </form>
      </div>

      {/* Transaction Table */}
      <div className="m3-card p-5 overflow-x-auto">
        <h2 className="font-extrabold text-base mb-3">Riwayat Transaksi Terbaru</h2>
        <table className="w-full text-xs text-left">
          <thead>
            <tr className="text-[var(--slate)] border-b border-[var(--maroon)]/10">
              <th className="py-2">Tanggal</th>
              <th className="py-2">Keterangan</th>
              <th className="py-2">Tipe</th>
              <th className="py-2 text-right">Nominal</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--maroon)]/5">
            {transactions.slice(0, 8).map((tx) => (
              <tr key={tx.id}>
                <td className="py-2.5 whitespace-nowrap">{tx.date}</td>
                <td className="py-2.5 font-semibold">{tx.description}</td>
                <td className="py-2.5">
                  <span
                    className={`px-2.5 py-0.5 rounded-full font-bold text-[11px] ${
                      tx.type === 'Pemasukan'
                        ? 'bg-[var(--yellow)] text-[var(--espresso)]'
                        : 'bg-[var(--maroon-soft)] text-[var(--maroon)]'
                    }`}
                  >
                    {tx.type}
                  </span>
                </td>
                <td
                  className={`py-2.5 text-right font-extrabold whitespace-nowrap ${
                    tx.type === 'Pemasukan' ? 'text-[#2E7D32]' : 'text-[var(--maroon)]'
                  }`}
                >
                  {tx.type === 'Pemasukan' ? '+' : '-'} {formatRupiah(tx.amount)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
