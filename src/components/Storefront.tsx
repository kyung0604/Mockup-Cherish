import { NavLink, Outlet, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatRupiah, productAtlas, type Product } from '../data/products'
import { RibbonBow } from './CherishArtwork'
import { MaterialIcon } from './MaterialIcon'

export function ProductImage({ product, className = '' }: { product: Product; className?: string }) {
  return (
    <div
      className={`rounded-2xl bg-cover bg-no-repeat ${className}`}
      style={{
        backgroundImage: `url(${productAtlas})`,
        backgroundSize: '300% 300%',
        backgroundPosition: product.position,
      }}
      role="img"
      aria-label={product.name}
    />
  )
}

export function SectionHeading({ eyebrow, title, action }: { eyebrow?: string; title: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
      <div>
        {eyebrow && (
          <span className="block text-xs font-extrabold tracking-widest uppercase text-[var(--maroon)] mb-1">
            {eyebrow}
          </span>
        )}
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--espresso)]">{title}</h2>
      </div>
      {action}
    </div>
  )
}

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart()
  return (
    <article className="m3-card p-4 flex flex-col justify-between">
      <div>
        <Link to={`/menu/${product.slug}`} className="block relative h-36 rounded-2xl overflow-hidden bg-[var(--cream-deep)] mb-3">
          <ProductImage product={product} className="w-full h-full" />
          <span className="cherish-sticker absolute top-2.5 left-2.5 !text-[10px] !py-1 !px-2.5">
            {product.badge}
          </span>
        </Link>
        <Link to={`/menu/${product.slug}`} className="block font-bold text-base text-[var(--espresso)] hover:text-[var(--maroon)]">
          {product.name}
        </Link>
        {/* Shopee-style Rating & Terjual */}
        <div className="flex items-center gap-1.5 text-[11px] text-[var(--slate)] mt-1">
          <MaterialIcon name="star" filled className="!text-[14px] text-amber-500" />
          <strong className="text-[var(--espresso)]">{product.rating}</strong>
          <span>({product.reviewCount})</span>
          <span>• {product.soldLabel}</span>
        </div>
        <p className="text-xs text-[var(--slate)] mt-1.5 leading-relaxed line-clamp-2">{product.description}</p>
      </div>
      <div className="flex items-center justify-between mt-4 pt-2">
        <span className="font-extrabold text-base text-[var(--maroon)]">{formatRupiah(product.price)}</span>
        <button
          type="button"
          onClick={() => addItem(product.id)}
          aria-label={`Tambah ${product.name} ke keranjang`}
          className="w-9 h-9 rounded-xl bg-[var(--maroon)] text-[var(--ivory)] flex items-center justify-center hover:bg-[var(--maroon-dark)] active:scale-95 transition"
        >
          <MaterialIcon name="add" />
        </button>
      </div>
    </article>
  )
}

export function Brand() {
  return (
    <Link to="/" className="flex items-center gap-2.5 shrink-0">
      <RibbonBow size={26} />
      <div className="leading-none">
        <span className="cherish-script text-2xl sm:text-[27px] text-[var(--maroon)]">cherish 21</span>
        <span className="ml-1.5 text-[10px] font-extrabold tracking-[0.2em] text-[var(--maroon)]">BAKERY</span>
      </div>
    </Link>
  )
}

export function StorefrontLayout() {
  const { count } = useCart()

  return (
    <div className="min-h-screen flex flex-col bg-[var(--ivory)]">
      <header className="sticky top-0 z-40 bg-[var(--ivory)] cherish-scallop-bottom border-b border-[var(--maroon)]/10">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-8 h-[74px] flex items-center justify-between gap-4">
          <Brand />

          <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-[var(--espresso)]">
            <NavLink to="/" end className={({ isActive }) => (isActive ? 'text-[var(--maroon)] font-bold' : 'hover:text-[var(--maroon)]')}>
              Beranda
            </NavLink>
            <NavLink to="/menu" className={({ isActive }) => (isActive ? 'text-[var(--maroon)] font-bold' : 'hover:text-[var(--maroon)]')}>
              Menu
            </NavLink>
            <NavLink to="/promo" className={({ isActive }) => (isActive ? 'text-[var(--maroon)] font-bold' : 'hover:text-[var(--maroon)]')}>
              Promo
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => (isActive ? 'text-[var(--maroon)] font-bold' : 'hover:text-[var(--maroon)]')}>
              Tentang Kami
            </NavLink>
            <NavLink to="/contact" className={({ isActive }) => (isActive ? 'text-[var(--maroon)] font-bold' : 'hover:text-[var(--maroon)]')}>
              Kontak
            </NavLink>
            <NavLink to="/orders" className={({ isActive }) => (isActive ? 'text-[var(--maroon)] font-bold' : 'hover:text-[var(--maroon)]')}>
              Cek Pesanan
            </NavLink>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              to="/cart"
              className="m3-pill bg-[var(--yellow)] !text-[var(--espresso)] shadow-sm hover:bg-[var(--yellow-bright)] !py-2.5 !px-4 sm:!px-5"
            >
              <MaterialIcon name="shopping_bag" />
              <span className="hidden sm:inline">Pesan Online</span>
              {count > 0 && (
                <span className="ml-1 bg-[var(--maroon)] text-[var(--ivory)] text-xs font-extrabold px-2 py-0.5 rounded-full">
                  {count}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      {/* Cherish 21 Maroon-Grid Footer (Tetap Dipertahankan) */}
      <footer className="cherish-maroon-grid text-[var(--ivory)] mt-14">
        <div className="max-w-[1220px] mx-auto px-6 py-10 grid sm:grid-cols-3 gap-8 items-center">
          <div>
            <div className="cherish-script text-2xl text-[var(--yellow)]">cherish 21 bakery</div>
            <p className="text-xs text-[var(--ivory)]/85 mt-2 leading-relaxed">
              Rasa Klasik dari Oven • Spesialis Roti Sisir &amp; Marble Cake<br />
              Surabaya Timur • IG: @cherish21bakery
            </p>
          </div>
          <div className="flex flex-wrap gap-5 text-xs font-semibold">
            <Link to="/menu" className="hover:text-[var(--yellow)]">Menu</Link>
            <Link to="/promo" className="hover:text-[var(--yellow)]">Promo &amp; Hampers</Link>
            <Link to="/about" className="hover:text-[var(--yellow)]">Tentang Kami</Link>
            <Link to="/contact" className="hover:text-[var(--yellow)]">Kontak</Link>
            <Link to="/orders" className="hover:text-[var(--yellow)]">Lacak Pesanan</Link>
          </div>
          <div className="sm:text-right text-xs text-[var(--ivory)]/80">
            © 2026 Cherish 21 Bakery Surabaya
          </div>
        </div>
      </footer>
    </div>
  )
}
