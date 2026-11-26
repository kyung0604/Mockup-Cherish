import { createContext, useContext, useState, type ReactNode } from 'react'
import {
  initialCustomers,
  initialVouchers,
  products as initialProducts,
  type LoyalCustomer,
  type Product,
  type PromoVoucher,
} from '../data/products'

export type OrderStatus = 'masuk' | 'diproses' | 'packing' | 'selesai'
export type OrderSource = 'Online Web' | 'Kasir Toko'
export type FulfillmentType = 'Ambil di Toko' | 'Kurir Instan'
export type PaymentStatus = 'Menunggu Verifikasi' | 'Terverifikasi' | 'Ditolak'
export type ShippingStatus = 'Menunggu Proses' | 'Siap Diambil' | 'Sedang Dikirim' | 'Selesai'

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
  paymentStatus: PaymentStatus
  paymentProofUrl?: string
  paymentProofName?: string
  shippingStatus: ShippingStatus
  courierNote?: string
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

export type StaffRole = 'admin' | 'owner'

export type StaffSession = {
  name: string
  role: StaffRole
  branch: string
}

type CreateOrderInput = Omit<
  BakeryOrder,
  'id' | 'status' | 'createdAt' | 'paymentStatus' | 'shippingStatus'
>

type StoreOperationsContextValue = {
  orders: BakeryOrder[]
  transactions: FinanceEntry[]
  masterProducts: Product[]
  vouchers: PromoVoucher[]
  customers: LoyalCustomer[]
  staff: StaffSession | null
  storeOpen: boolean
  toggleStoreOpen: () => void
  loginWithPin: (pin: string) => { ok: boolean; message?: string }
  logoutStaff: () => void
  createOrder: (input: CreateOrderInput) => BakeryOrder
  verifyPayment: (orderId: string) => void
  updatePaymentStatus: (orderId: string, paymentStatus: PaymentStatus) => void
  updateOrderStatus: (orderId: string, status: OrderStatus) => void
  updateShipping: (orderId: string, shippingStatus: ShippingStatus, courierNote?: string) => void
  addExpense: (description: string, category: string, amount: number) => void
  toggleProductActive: (id: number) => void
  updateProductStock: (id: number, stock: number) => void
  toggleVoucher: (id: string) => void
  upsertCustomer: (customer: LoyalCustomer) => void
}

const initialOrders: BakeryOrder[] = [
  {
    id: '#CH-2048',
    customerName: 'Rina Aulia',
    phone: '0812-8899-1122',
    source: 'Online Web',
    fulfillment: 'Kurir Instan',
    scheduleTime: 'Hari Ini • 14:30 WIB',
    paymentMethod: 'Transfer BCA',
    paymentStatus: 'Menunggu Verifikasi',
    shippingStatus: 'Menunggu Proses',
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
    paymentStatus: 'Terverifikasi',
    shippingStatus: 'Menunggu Proses',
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
    paymentMethod: 'QRIS',
    paymentStatus: 'Terverifikasi',
    shippingStatus: 'Menunggu Proses',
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
    paymentStatus: 'Terverifikasi',
    shippingStatus: 'Sedang Dikirim',
    courierNote: 'GoSend Instant • Pak Slamet',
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
    paymentStatus: 'Terverifikasi',
    shippingStatus: 'Selesai',
    items: [{ productId: 4, name: 'Marble Cake Jadul', qty: 1, price: 85000 }],
    total: 85000,
    status: 'selesai',
    createdAt: '12:40 WIB',
  },
]

const initialTransactions: FinanceEntry[] = [
  { id: 'TX-101', date: '24 Nov 2026', description: 'Penjualan Online #CH-2045 (Budi Santoso)', type: 'Pemasukan', category: 'Online Web', amount: 156000 },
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
  const [masterProducts, setMasterProducts] = useState<Product[]>(initialProducts)
  const [vouchers, setVouchers] = useState<PromoVoucher[]>(initialVouchers)
  const [customers, setCustomers] = useState<LoyalCustomer[]>(initialCustomers)
  const [storeOpen, setStoreOpen] = useState(true)
  const [staff, setStaff] = useState<StaffSession | null>(() => {
    try {
      const saved = sessionStorage.getItem(STAFF_KEY)
      return saved ? (JSON.parse(saved) as StaffSession) : null
    } catch {
      return null
    }
  })

  const toggleStoreOpen = () => setStoreOpen((prev) => !prev)

  const loginWithPin = (pin: string) => {
    const clean = pin.trim()
    let session: StaffSession | null = null
    if (clean === '2121') session = { name: 'Owner Cherish 21', role: 'owner', branch: 'Surabaya Timur' }
    else if (clean === '1234') session = { name: 'Admin / Kasir', role: 'admin', branch: 'Surabaya Timur' }

    if (!session) {
      return { ok: false, message: 'PIN salah. Gunakan PIN Admin/Kasir (1234) atau Owner (2121).' }
    }
    setStaff(session)
    sessionStorage.setItem(STAFF_KEY, JSON.stringify(session))
    return { ok: true }
  }

  const logoutStaff = () => {
    setStaff(null)
    sessionStorage.removeItem(STAFF_KEY)
  }

  const createOrder = (input: CreateOrderInput) => {
    const nextNum = 2049 + orders.length
    const now = new Date()
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')} WIB`
    const isWalkIn = input.source === 'Kasir Toko'
    const newOrder: BakeryOrder = {
      ...input,
      id: `#CH-${nextNum}`,
      status: 'masuk',
      paymentStatus: isWalkIn ? 'Terverifikasi' : 'Menunggu Verifikasi',
      shippingStatus: 'Menunggu Proses',
      createdAt: timeStr,
    }
    setOrders((prev) => [newOrder, ...prev])
    if (isWalkIn) {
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
    }
    return newOrder
  }

  const verifyPayment = (orderId: string) => {
    updatePaymentStatus(orderId, 'Terverifikasi')
  }

  const updatePaymentStatus = (orderId: string, paymentStatus: PaymentStatus) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o
        if (paymentStatus === 'Terverifikasi' && o.paymentStatus !== 'Terverifikasi') {
          setTransactions((txPrev) => [
            {
              id: `TX-${Date.now()}`,
              date: '24 Nov 2026',
              description: `Verifikasi Online ${o.id} (${o.customerName})`,
              type: 'Pemasukan',
              category: o.source,
              amount: o.total,
            },
            ...txPrev,
          ])
        }
        return { ...o, paymentStatus }
      }),
    )
  }

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)))
  }

  const updateShipping = (orderId: string, shippingStatus: ShippingStatus, courierNote?: string) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              shippingStatus,
              courierNote: courierNote !== undefined ? courierNote : o.courierNote,
              status: shippingStatus === 'Selesai' ? 'selesai' : o.status,
            }
          : o,
      ),
    )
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

  const toggleProductActive = (id: number) => {
    setMasterProducts((prev) => prev.map((p) => (p.id === id ? { ...p, active: !p.active } : p)))
  }

  const updateProductStock = (id: number, stock: number) => {
    setMasterProducts((prev) => prev.map((p) => (p.id === id ? { ...p, stock: Math.max(0, stock) } : p)))
  }

  const toggleVoucher = (id: string) => {
    setVouchers((prev) => prev.map((v) => (v.id === id ? { ...v, active: !v.active } : v)))
  }

  const upsertCustomer = (customer: LoyalCustomer) => {
    setCustomers((prev) => {
      const exists = prev.some((c) => c.id === customer.id)
      if (exists) {
        return prev.map((c) => (c.id === customer.id ? customer : c))
      }
      return [customer, ...prev]
    })
  }

  return (
    <StoreOperationsContext.Provider
      value={{
        orders,
        transactions,
        masterProducts,
        vouchers,
        customers,
        staff,
        storeOpen,
        toggleStoreOpen,
        loginWithPin,
        logoutStaff,
        createOrder,
        verifyPayment,
        updatePaymentStatus,
        updateOrderStatus,
        updateShipping,
        addExpense,
        toggleProductActive,
        updateProductStock,
        toggleVoucher,
        upsertCustomer,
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
