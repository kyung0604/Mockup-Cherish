import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { MaterialIcon } from '../components/MaterialIcon'
import { useStoreOperations } from '../context/StoreOperationsContext'

export function StaffLoginPage() {
  const { staff, loginWithPin } = useStoreOperations()
  const [pin, setPin] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  if (staff) {
    return <Navigate to={staff.role === 'dapur' ? '/staff/dapur' : '/staff/kasir'} replace />
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const res = loginWithPin(pin)
    if (!res.ok) {
      setError(res.message || 'PIN tidak valid')
      return
    }
    navigate('/staff/kasir')
  }

  return (
    <div className="min-h-screen cherish-maroon-grid flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-[var(--ivory)] rounded-[32px] p-8 shadow-2xl border-2 border-[var(--cream)]">
        <div className="text-center mb-6">
          <div className="cherish-script text-3xl text-[var(--maroon)]">cherish 21</div>
          <div className="text-[10px] font-extrabold tracking-[0.25em] text-[var(--maroon)] mt-0.5">
            INTERNAL STAFF PORTAL
          </div>
          <span className="cherish-sticker mt-3 !text-[11px]">
            <MaterialIcon name="lock" className="!text-[14px]" /> Khusus Staf Toko Surabaya Timur
          </span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[var(--slate)] mb-1.5">Masukkan PIN Akses Staf</label>
            <input
              type="password"
              inputMode="numeric"
              maxLength={6}
              value={pin}
              onChange={(e) => {
                setPin(e.target.value)
                setError('')
              }}
              placeholder="••••"
              className="w-full text-center text-2xl tracking-[0.4em] font-extrabold bg-[var(--cream)] rounded-2xl py-3.5 px-4 outline-none border-2 border-transparent focus:border-[var(--maroon)]"
              required
            />
          </div>

          {error && (
            <div className="bg-[var(--maroon-soft)] text-[var(--maroon)] text-xs font-bold px-3.5 py-2.5 rounded-xl text-center">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="m3-pill w-full bg-[var(--maroon)] text-[var(--ivory)] !py-3.5 hover:bg-[var(--maroon-dark)]"
          >
            Masuk Portal Staf
            <MaterialIcon name="arrow_forward" />
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-[var(--maroon)]/10 text-[11px] text-[var(--slate)] text-center">
          Demo PIN: Kasir <strong>1234</strong> • Dapur <strong>2222</strong> • Owner <strong>2121</strong>
        </div>
      </div>
    </div>
  )
}
