import { createContext, useContext, useState, type ReactNode } from 'react'

export type OrderStatus = 'masuk' | 'diproses' | 'packing' | 'selesai'
export type OrderSource = 'Online Web' | 'Kasir Toko'
export type FulfillmentType = 'Ambil di Toko' | 'Kurir Instan'

export type OrderItem = {
  productId: number
  name: string
  qty: number
  price: number
}

export type BakeryOrder = {
  id: string
  customerName: string
  phone: string
  source: OrderSource
  fulfillment: FulfillmentType
  scheduleTime: string
  paymentMethod: 'QRIS' | 'Transfer BCA' | 'Cash' | 'Debit'
  items: OrderItem[]
  total: number
  note?: string
  status: OrderStatus
  createdAt: string
}

export type FinanceEntry = {
  id: string
  date: string
  description: string
  type: 'Pemasukan' | 'Pengeluaran'
  category: string
  amount: number
}

export type StaffRole = 'kasir' | 'dapur' | 'owner'

export type StaffSession = {
  name: string
  role: StaffRole
  branch: string
}

type StoreOperationsContextValue = {
  orders: BakeryOrder[]
  transactions: FinanceEntry[]
  staff: StaffSession | null
  loginWithPin: (pin: string) => { ok: boolean; message?: string }
  logoutStaff: () => void
  createOrder: (input: Omit<BakeryOrder, 'id' | 'status' | 'createdAt'>) => BakeryOrder
  updateOrderStatus: (orderId: string, status: OrderStatus) => void
  addExpense: (description: string, category: string, amount: number) => void
}

const initialOrders: BakeryOrder[] = [
  {
    id: '#CH-2048',
    customerName: 'Rina Aulia',
    phone: '0812-8899-1122',
    source: 'Online Web',
    fulfillment: 'Kurir Instan',
    scheduleTime: 'Hari Ini • 14:30 WIB',
    paymentMethod: 'QRIS',
    items: [
      { productId: 1, name: 'Roti Sisir Mentega Klasik', qty: 2, price: 45000 },
      { productId: 4, name: 'Marble Cake Jadul', qty: 1, price: 85000 },
    ],
    total: 175000,
    note: 'Tolong pita merah ya kak',
    status: 'masuk',
    createdAt: '14:10 WIB',
  },
  {
    id: '#CH-2047',
    customerName: 'Walk-in #4 (Pak Hendra)',
    phone: '0811-3344-5566',
    source: 'Kasir Toko',
    fulfillment: 'Ambil di Toko',
    scheduleTime: 'Langsung',
    paymentMethod: 'Cash',
    items: [
      { productId: 3, name: 'Roti Sisir Keju Melted', qty: 2, price: 55000 },
      { productId: 5, name: 'Giant Choco Cookie', qty: 1, price: 32000 },
    ],
    total: 142000,
    note: 'Potong 8',
    status: 'masuk',
    createdAt: '14:05 WIB',
  },
  {
    id: '#CH-2045',
    customerName: 'Budi Santoso',
    phone: '0813-7766-2211',
    source: 'Online Web',
    fulfillment: 'Ambil di Toko',
    scheduleTime: 'Hari Ini • 14:30 WIB',
    paymentMethod: 'Transfer BCA',
    items: [{ productId: 2, name: 'Roti Sisir Coklat Meses', qty: 3, price: 52000 }],
    total: 156000,
    note: 'Hangat baru keluar oven',
    status: 'diproses',
    createdAt: '13:45 WIB',
  },
  {
    id: '#CH-2044',
    customerName: 'Kak Shania',
    phone: '0812-3456-7890',
    source: 'Online Web',
    fulfillment: 'Kurir Instan',
    scheduleTime: 'Hari Ini • 14:30 WIB',
    paymentMethod: 'QRIS',
    items: [{ productId: 6, name: 'Cherish Box Hampers Pita', qty: 2, price: 145000 }],
    total: 290000,
    note: 'Kartu ucapan: Happy Birthday!',
    status: 'packing',
    createdAt: '13:20 WIB',
  },
  {
    id: '#CH-2041',
    customerName: 'Dewi Lestari',
    phone: '0815-9900-4433',
    source: 'Online Web',
    fulfillment: 'Ambil di Toko',
    scheduleTime: 'Hari Ini • 13:00 WIB',
    paymentMethod: 'QRIS',
    items: [{ productId: 4, name: 'Marble Cake Jadul', qty: 1, price: 85000 }],
    total: 85000,
    status: 'selesai',
    createdAt: '12:40 WIB',
  },
]

const initialTransactions: FinanceEntry[] = [
  { id: 'TX-101', date: '24 Nov 2026', description: 'Penjualan Online #CH-2048 (Rina Aulia)', type: 'Pemasukan', category: 'Online Web', amount: 175000 },
  { id: 'TX-102', date: '24 Nov 2026', description: 'Penjualan Kasir #CH-2047 (Walk-in)', type: 'Pemasukan', category: 'Kasir Toko', amount: 142000 },
  { id: 'TX-103', date: '24 Nov 2026', description: 'Restock Butter Wisjman & Coklat Meses', type: 'Pengeluaran', category: 'Bahan Baku', amount: 1450000 },
  { id: 'TX-104', date: '24 Nov 2026', description: 'Penjualan Online #CH-2044 (Kak Shania)', type: 'Pemasukan', category: 'Online Web', amount: 290000 },
  { id: 'TX-105', date: '23 Nov 2026', description: 'Cetak Box Maroon Grid & Pita Merah (500 pcs)', type: 'Pengeluaran', category: 'Packaging', amount: 850000 },
]

const StoreOperationsContext = createContext<StoreOperationsContextValue | null>(null)

const STAFF_KEY = 'cherish21_staff_session'

export function StoreOperationsProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<BakeryOrder[]>(initialOrders)
  const [transactions, setTransactions] = useState<FinanceEntry[]>(initialTransactions)
  const [staff, setStaff] = useState<StaffSession | null>(() => {
    try {
      const saved = sessionStorage.getItem(STAFF_KEY)
      return saved ? (JSON.parse(saved) as StaffSession) : null
    } catch {
      return null
    }
  })

  const loginWithPin = (pin: string) => {
    const clean = pin.trim()
    let session: StaffSession | null = null
    if (clean === '2121') session = { name: 'Owner Cherish 21', role: 'owner', branch: 'Surabaya Timur' }
    else if (clean === '1234') session = { name: 'Kasir Toko', role: 'kasir', branch: 'Surabaya Timur' }
    else if (clean === '2222') session = { name: 'Tim Dapur', role: 'dapur', branch: 'Surabaya Timur' }

    if (!session) {
      return { ok: false, message: 'PIN staf salah. Akses ditolak.' }
    }
    setStaff(session)
    sessionStorage.setItem(STAFF_KEY, JSON.stringify(session))
    return { ok: true }
  }

  const logoutStaff = () => {
    setStaff(null)
    sessionStorage.removeItem(STAFF_KEY)
  }

  const createOrder = (input: Omit<BakeryOrder, 'id' | 'status' | 'createdAt'>) => {
    const nextNum = 2049 + orders.length
    const now = new Date()
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')} WIB`
    const newOrder: BakeryOrder = {
      ...input,
      id: `#CH-${nextNum}`,
      status: 'masuk',
      createdAt: timeStr,
    }
    setOrders((prev) => [newOrder, ...prev])
    setTransactions((prev) => [
      {
        id: `TX-${Date.now()}`,
        date: '24 Nov 2026',
        description: `Penjualan ${input.source} ${newOrder.id} (${input.customerName})`,
        type: 'Pemasukan',
        category: input.source,
        amount: input.total,
      },
      ...prev,
    ])
    return newOrder
  }

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)))
  }

  const addExpense = (description: string, category: string, amount: number) => {
    setTransactions((prev) => [
      {
        id: `TX-${Date.now()}`,
        date: '24 Nov 2026',
        description,
        type: 'Pengeluaran',
        category,
        amount,
      },
      ...prev,
    ])
  }

  return (
    <StoreOperationsContext.Provider
      value={{
        orders,
        transactions,
        staff,
        loginWithPin,
        logoutStaff,
        createOrder,
        updateOrderStatus,
        addExpense,
      }}
    >
      {children}
    </StoreOperationsContext.Provider>
  )
}

export function useStoreOperations() {
  const ctx = useContext(StoreOperationsContext)
  if (!ctx) throw new Error('useStoreOperations must be used inside StoreOperationsProvider')
  return ctx
}
