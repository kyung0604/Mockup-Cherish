import { useStoreOperations } from '../context/StoreOperationsContext'

export function StaffSettingsPage() {
  const { storeOpen, toggleStoreOpen, staff } = useStoreOperations()

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-extrabold text-[var(--espresso)]">Pengaturan Toko &amp; Akses (Owner)</h1>
        <p className="text-xs text-[var(--slate)]">Kontrol operasional toko Surabaya Timur, printer thermal, &amp; PIN akses</p>
      </div>

      <div className="m3-card p-6 space-y-4">
        <div className="flex items-center justify-between bg-[var(--ivory)] p-4 rounded-2xl">
          <div>
            <div className="font-bold text-sm">Status Operasional Toko</div>
            <div className="text-xs text-[var(--slate)]">Atur apakah pelanggan dapat membuat pesanan online saat ini</div>
          </div>
          <button
            type="button"
            onClick={toggleStoreOpen}
            className={`m3-pill !py-2 !px-4 !text-xs ${
              storeOpen ? 'bg-[#E3F3E6] text-[#246A34]' : 'bg-[var(--maroon-soft)] text-[var(--maroon)]'
            }`}
          >
            {storeOpen ? 'Toko: Buka ✓' : 'Toko: Tutup'}
          </button>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 text-xs">
          <div className="bg-[var(--ivory)] p-4 rounded-2xl space-y-1">
            <div className="font-bold text-[var(--slate)]">PIN Admin / Kasir</div>
            <div className="text-lg font-extrabold text-[var(--maroon)]">1234</div>
            <div className="text-[11px] text-[var(--slate)]">Akses: Kasir POS, Pesanan, Dapur, Pengiriman, Master</div>
          </div>
          <div className="bg-[var(--ivory)] p-4 rounded-2xl space-y-1">
            <div className="font-bold text-[var(--slate)]">PIN Owner</div>
            <div className="text-lg font-extrabold text-[var(--maroon)]">2121</div>
            <div className="text-[11px] text-[var(--slate)]">Akses penuh termasuk Laporan Keuangan &amp; Pengaturan</div>
          </div>
        </div>

        <div className="bg-[var(--ivory)] p-4 rounded-2xl flex items-center justify-between text-xs">
          <div>
            <div className="font-bold text-sm">Printer Thermal Dual-Bill (58mm / 80mm)</div>
            <div className="text-[var(--slate)]">Cabang: {staff?.branch} • Mode Cetak: Tiket Dapur + Label Paket</div>
          </div>
          <span className="cherish-sticker">Aktif ✓</span>
        </div>
      </div>
    </div>
  )
}
