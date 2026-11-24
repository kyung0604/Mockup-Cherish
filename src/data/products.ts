import atlas from '../assets/product-atlas.png'

export type Product = {
  id: number
  slug: string
  name: string
  category: 'Roti Sisir' | 'Marble Cake' | 'Cookies' | 'Hampers'
  price: number
  description: string
  position: string
  rating: number
  badge: string
  accentColor: string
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
    badge: 'Best Seller',
    accentColor: '#E8A849',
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
    badge: 'Fresh Oven',
    accentColor: '#8C4A27',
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
    badge: 'Favorit',
    accentColor: '#F0B840',
  },
  {
    id: 4,
    slug: 'marble-cake-jadul',
    name: 'Marble Cake Jadul',
    category: 'Marble Cake',
    price: 85000,
    description: 'Bolu marmer klasik coklat-vanilla super moist dari oven Surabaya.',
    position: '50% 0%',
    rating: 4.9,
    badge: 'Signature',
    accentColor: '#7A3E1D',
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
    badge: 'Baru Oven',
    accentColor: '#5A3825',
  },
  {
    id: 6,
    slug: 'cherish-box-hampers-pita',
    name: 'Cherish Box Hampers Pita',
    category: 'Hampers',
    price: 145000,
    description: 'Paket spesial dalam box maroon grid + pita merah & kartu ucapan.',
    position: '50% 50%',
    rating: 5.0,
    badge: 'Gift Box',
    accentColor: '#9B1B26',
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
    badge: 'Harum',
    accentColor: '#6B8E4E',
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
    badge: 'Choco Lover',
    accentColor: '#42271D',
  },
]

export const formatRupiah = (value: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value)
