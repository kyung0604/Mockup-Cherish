import { Navigate, NavLink, Outlet } from 'react-router-dom'
import { MaterialIcon } from '../components/MaterialIcon'
import { useStoreOperations } from '../context/StoreOperationsContext'

export function StaffPortalLayout() {
  const { staff, logoutStaff, orders, storeOpen, toggleStoreOpen } = useStoreOperations()

  if (!staff) {
    return <Navigate to="/staff/login" replace />
  }

  const pendingVerifyCount = orders.filter(
    (o) => o.source === 'Online Web' && o.paymentStatus === 'Menunggu Verifikasi',
  ).length

  const navItems = [
    { to: '/staff/kasir', icon: 'point_of_sale', label: 'Kasir POS', show: true, badge: 0 },
    { to: '/staff/pesanan', icon: 'receipt_long', label: 'Manajemen Pesanan', show: true, badge: pendingVerifyCount },
    { to: '/staff/dapur', icon: 'bakery_dining', label: 'Produksi & Dapur', show: true, badge: 0 },
    { to: '/staff/pengiriman', icon: 'local_shipping', label: 'Pengiriman', show: true, badge: 0 },
    { to: '/staff/master', icon: 'inventory', label: 'Master Data', show: true, badge: 0 },
    { to: '/staff/keuangan', icon: 'analytics', label: 'Laporan Keuangan', show: staff.role === 'owner', badge: 0 },
    { to: '/staff/pengaturan', icon: 'settings', label: 'Pengaturan Toko', show: staff.role === 'owner', badge: 0 },
  ].filter((item) => item.show)

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[var(--ivory)]">
      <aside className="cherish-maroon-grid lg:w-64 p-5 flex lg:flex-col justify-between text-[var(--ivory)] shrink-0">
        <div>
          <div className="bg-[var(--ivory)] text-[var(--maroon)] px-4 py-3 rounded-2xl text-center mb-4 shadow-md">
            <div className="cherish-script text-2xl leading-none">cherish 21</div>
            <div className="text-[10px] font-extrabold tracking-[0.2em] mt-1">STAFF &amp; OWNER PORTAL</div>
          </div>

          <div className="hidden lg:flex justify-center mb-5">
            <span className="cherish-sticker !text-[10px] !py-1 !px-3">🔒 {staff.name}</span>
          </div>

          <nav className="flex lg:flex-col gap-1.5 overflow-x-auto">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-full text-[13px] font-bold whitespace-nowrap transition ${
                    isActive
                      ? 'bg-[var(--yellow)] !text-[var(--espresso)] shadow-md'
                      : '!text-[var(--ivory)]/90 hover:bg-white/10'
                  }`
                }
              >
                <span className="flex items-center gap-2.5">
                  <MaterialIcon name={item.icon} className="!text-[18px]" />
                  <span>{item.label}</span>
                </span>
                {item.badge > 0 && (
                  <span className="bg-[var(--maroon)] text-[var(--ivory)] text-[10px] font-extrabold px-2 py-0.5 rounded-full border border-white/60">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="hidden lg:block space-y-3 mt-4">
          <button
            type="button"
            onClick={toggleStoreOpen}
            className="w-full bg-white/12 border border-white/25 rounded-2xl p-3 text-xs text-left hover:bg-white/20 transition"
          >
            <div className="flex items-center justify-between font-bold">
              <span className="text-[var(--yellow)]">{staff.branch}</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] ${
                  storeOpen ? 'bg-[#E3F3E6] text-[#246A34]' : 'bg-[var(--maroon-soft)] text-[var(--maroon)]'
                }`}
              >
                {storeOpen ? 'Toko: Buka' : 'Toko: Tutup'}
              </span>
            </div>
            <div className="opacity-85 mt-1">Printer Thermal: Siap ✓</div>
          </button>

          <button
            type="button"
            onClick={logoutStaff}
            className="m3-pill w-full bg-black/25 text-[var(--ivory)] !py-2.5 !text-xs hover:bg-black/40"
          >
            <MaterialIcon name="logout" className="!text-[16px]" />
            Keluar Staf
          </button>
        </div>
      </aside>

      <main className="flex-1 p-5 sm:p-7 overflow-x-hidden">
        <Outlet />
      </main>
    </div>
  )
}
