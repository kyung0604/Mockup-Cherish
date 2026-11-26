import atlas from '../assets/product-atlas.png'

export type ProductReview = {
  id: string
  user: string
  rating: number
  variant: string
  comment: string
  hasPhoto: boolean
  date: string
}

export type Product = {
  id: number
  slug: string
  name: string
  category: 'Roti Sisir' | 'Marble Cake' | 'Cookies' | 'Hampers'
  price: number
  description: string
  position: string
  rating: number
  reviewCount: number
  soldLabel: string
  stock: number
  active: boolean
  badge: string
  accentColor: string
  reviews: ProductReview[]
}

export type PromoVoucher = {
  id: string
  code: string
  title: string
  desc: string
  discountLabel: string
  active: boolean
}

export type LoyalCustomer = {
  id: string
  memberNo: string
  name: string
  phone: string
  email: string
  totalOrders: number
  totalSpent: number
  favorite: string
  isReseller: boolean
  weeklyPcs: number
}

export const productAtlas = atlas

export const products: Product[] = [
  {
    id: 1,
    slug: 'roti-sisir-mentega-klasik',
    name: 'Roti Sisir Mentega Klasik',
    category: 'Roti Sisir',
    price: 45000,
    description: 'Isi 8 slice lembut dengan olesan butter premium & gula halus.',
    position: '100% 0%',
    rating: 4.9,
    reviewCount: 328,
    soldLabel: '1.2rb+ terjual',
    stock: 24,
    active: true,
    badge: 'Best Seller',
    accentColor: '#E8A849',
    reviews: [
      { id: 'r1', user: 'Shania S.', rating: 5, variant: 'Mentega Klasik', comment: 'Roti sisirnya lembuuut banget, butternya berasa klasik! Box pitanya cantik buat hampers.', hasPhoto: true, date: '2 hari lalu' },
      { id: 'r2', user: 'Angela S.', rating: 5, variant: 'Mentega + Keju', comment: 'Langganan terus kalau ke Surabaya Timur. Masih hangat pas sampai rumah!', hasPhoto: true, date: '4 hari lalu' },
      { id: 'r3', user: 'Kevin T.', rating: 5, variant: 'Box Pita', comment: 'Packing rapi banget, ada label nama & kartu ucapan. Worth every penny.', hasPhoto: false, date: '1 minggu lalu' },
    ],
  },
  {
    id: 2,
    slug: 'roti-sisir-coklat-meses',
    name: 'Roti Sisir Coklat Meses',
    category: 'Roti Sisir',
    price: 52000,
    description: 'Roti sisir empuk dengan cream mocca dan taburan meses melimpah.',
    position: '0% 0%',
    rating: 4.9,
    reviewCount: 214,
    soldLabel: '850+ terjual',
    stock: 18,
    active: true,
    badge: 'Fresh Oven',
    accentColor: '#8C4A27',
    reviews: [
      { id: 'r4', user: 'Nadia P.', rating: 5, variant: 'Coklat Meses', comment: 'Mesesnya melimpah dan nggak bikin seret. Anak-anak suka banget!', hasPhoto: true, date: '3 hari lalu' },
      { id: 'r5', user: 'Rico W.', rating: 5, variant: 'Coklat Meses', comment: 'Cream moccanya wangi, cocok buat teman ngopi pagi.', hasPhoto: false, date: '6 hari lalu' },
    ],
  },
  {
    id: 3,
    slug: 'roti-sisir-keju-melted',
    name: 'Roti Sisir Keju Melted',
    category: 'Roti Sisir',
    price: 55000,
    description: 'Gurih manis perpaduan butter dan keju parut spesial Cherish 21.',
    position: '100% 100%',
    rating: 4.8,
    reviewCount: 176,
    soldLabel: '620+ terjual',
    stock: 16,
    active: true,
    badge: 'Favorit',
    accentColor: '#F0B840',
    reviews: [
      { id: 'r6', user: 'Felicia K.', rating: 5, variant: 'Keju Melted', comment: 'Kejunya beneran royal, gurih ketemu roti manisnya pas!', hasPhoto: true, date: '2 hari lalu' },
    ],
  },
  {
    id: 4,
    slug: 'marble-cake-jadul',
    name: 'Marble Cake Jadul',
    category: 'Marble Cake',
    price: 85000,
    description: 'Bolu marmer klasik coklat-vanilla super moist dari oven Surabaya.',
    position: '50% 0%',
    rating: 5.0,
    reviewCount: 189,
    soldLabel: '640+ terjual',
    stock: 12,
    active: true,
    badge: 'Signature',
    accentColor: '#7A3E1D',
    reviews: [
      { id: 'r7', user: 'Ibu Ratna', rating: 5, variant: 'Loyang Bulat', comment: 'Rasa nostalgia banget, teksturnya padet tapi lumer di mulut.', hasPhoto: true, date: '1 hari lalu' },
    ],
  },
  {
    id: 5,
    slug: 'giant-choco-cookie',
    name: 'Giant Choco Cookie',
    category: 'Cookies',
    price: 32000,
    description: 'Chunky dark chocolate cookie renyah di luar, chewy di dalam.',
    position: '50% 100%',
    rating: 4.8,
    reviewCount: 95,
    soldLabel: '390+ terjual',
    stock: 30,
    active: true,
    badge: 'Baru Oven',
    accentColor: '#5A3825',
    reviews: [
      { id: 'r8', user: 'Dina M.', rating: 5, variant: 'Dark Choco', comment: 'Ukurannya gede beneran, coklatnya lumer!', hasPhoto: true, date: '5 hari lalu' },
    ],
  },
  {
    id: 6,
    slug: 'cherish-box-hampers-pita',
    name: 'Cherish Box Hampers Pita',
    category: 'Hampers',
    price: 145000,
    description: 'Paket spesial dalam box maroon grid + pita merah & kartu ucapan.',
    position: '50% 50%',
    rating: 4.9,
    reviewCount: 142,
    soldLabel: '410+ terjual',
    stock: 15,
    active: true,
    badge: 'Gift Box',
    accentColor: '#9B1B26',
    reviews: [
      { id: 'r9', user: 'Clarissa', rating: 5, variant: 'Box Hampers Pita', comment: 'Boxnya mewah banget ada pita merahnya, penerima seneng banget!', hasPhoto: true, date: '2 hari lalu' },
    ],
  },
  {
    id: 7,
    slug: 'marble-cake-pandan-coklat',
    name: 'Marble Cake Pandan Coklat',
    category: 'Marble Cake',
    price: 88000,
    description: 'Aroma pandan wangi berpadu manisnya coklat klasik.',
    position: '0% 50%',
    rating: 4.8,
    reviewCount: 84,
    soldLabel: '290+ terjual',
    stock: 10,
    active: true,
    badge: 'Harum',
    accentColor: '#6B8E4E',
    reviews: [],
  },
  {
    id: 8,
    slug: 'double-dark-choco-cookie',
    name: 'Double Dark Choco Cookie',
    category: 'Cookies',
    price: 35000,
    description: 'Cookie coklat pekat dengan lelehan Belgian chocolate chunks.',
    position: '100% 50%',
    rating: 4.9,
    reviewCount: 73,
    soldLabel: '240+ terjual',
    stock: 20,
    active: true,
    badge: 'Choco Lover',
    accentColor: '#42271D',
    reviews: [],
  },
]

export const initialVouchers: PromoVoucher[] = [
  { id: 'v1', code: 'CHERISH10', title: 'Diskon 10% Semua Menu', desc: 'Min. belanja Rp 150.000 via web', discountLabel: '10% OFF', active: true },
  { id: 'v2', code: 'HAMPERSFREE', title: 'Gratis Kartu Ucapan & Pita', desc: 'Berlaku untuk setiap Box Hampers Pita', discountLabel: 'FREE GIFT', active: true },
  { id: 'v3', code: 'PAGIHANGAT', title: 'Potongan Rp 10.000', desc: 'Khusus pickup pagi 08:00 - 11:00 WIB', discountLabel: '-Rp 10rb', active: false },
]

export const initialCustomers: LoyalCustomer[] = [
  {
    id: 'c1',
    memberNo: 'MEM-001',
    name: 'Kak Shania',
    phone: '0812-3456-7890',
    email: 'shania@email.com',
    totalOrders: 14,
    totalSpent: 2150000,
    favorite: 'Cherish Box Hampers Pita',
    isReseller: true,
    weeklyPcs: 58,
  },
  {
    id: 'c2',
    memberNo: 'MEM-002',
    name: 'Rina Aulia',
    phone: '0812-8899-1122',
    email: 'rina.aulia@email.com',
    totalOrders: 9,
    totalSpent: 1340000,
    favorite: 'Roti Sisir Mentega Klasik',
    isReseller: true,
    weeklyPcs: 34,
  },
  {
    id: 'c3',
    memberNo: 'MEM-003',
    name: 'Budi Santoso',
    phone: '0813-7766-2211',
    email: 'budi.s@email.com',
    totalOrders: 7,
    totalSpent: 980000,
    favorite: 'Roti Sisir Coklat Meses',
    isReseller: false,
    weeklyPcs: 12,
  },
  {
    id: 'c4',
    memberNo: 'MEM-004',
    name: 'Dewi Lestari',
    phone: '0815-9900-4433',
    email: 'dewi.lestari@email.com',
    totalOrders: 5,
    totalSpent: 625000,
    favorite: 'Marble Cake Jadul',
    isReseller: true,
    weeklyPcs: 20,
  },
]

export const formatRupiah = (value: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value)
