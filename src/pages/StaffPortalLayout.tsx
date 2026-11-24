import { Navigate, NavLink, Outlet } from 'react-router-dom'
import { MaterialIcon } from '../components/MaterialIcon'
import { useStoreOperations } from '../context/StoreOperationsContext'

export function StaffPortalLayout() {
  const { staff, logoutStaff } = useStoreOperations()

  if (!staff) {
    return <Navigate to="/staff/login" replace />
  }

  const navItems = [
    { to: '/staff/kasir', icon: 'point_of_sale', label: 'Kasir POS', show: staff.role === 'kasir' || staff.role === 'owner' },
    { to: '/staff/dapur', icon: 'bakery_dining', label: 'Antrian Dapur', show: true },
    { to: '/staff/keuangan', icon: 'analytics', label: 'Keuangan', show: staff.role === 'owner' },
  ].filter((item) => item.show)

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[var(--ivory)]">
      {/* M3 Navigation Rail in Bright Maroon Grid */}
      <aside className="cherish-maroon-grid lg:w-60 p-5 flex lg:flex-col justify-between text-[var(--ivory)] shrink-0">
        <div>
          <div className="bg-[var(--ivory)] text-[var(--maroon)] px-4 py-3 rounded-2xl text-center mb-4 shadow-md">
            <div className="cherish-script text-2xl leading-none">cherish 21</div>
            <div className="text-[10px] font-extrabold tracking-[0.2em] mt-1">STAFF PORTAL</div>
          </div>

          <div className="hidden lg:flex justify-center mb-5">
            <span className="cherish-sticker !text-[10px] !py-1 !px-3">🔒 {staff.name}</span>
          </div>

          <nav className="flex lg:flex-col gap-2 overflow-x-auto">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-full text-sm font-bold whitespace-nowrap transition ${
                    isActive
                      ? 'bg-[var(--yellow)] text-[var(--espresso)] shadow-md'
                      : 'text-[var(--ivory)]/90 hover:bg-white/10'
                  }`
                }
              >
                <MaterialIcon name={item.icon} />
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="hidden lg:block space-y-3">
          <div className="bg-white/12 border border-white/25 rounded-2xl p-3 text-xs">
            <div className="font-bold text-[var(--yellow)]">{staff.branch}</div>
            <div className="opacity-85 mt-0.5">Printer Thermal: Siap ✓</div>
          </div>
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
