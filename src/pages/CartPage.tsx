import { Link } from 'react-router-dom'
import { RibbonBow } from '../components/CherishArtwork'
import { MaterialIcon } from '../components/MaterialIcon'
import { ProductImage } from '../components/Storefront'
import { useCart } from '../context/CartContext'
import { formatRupiah, products } from '../data/products'

export function CartPage() {
  const { lines, subtotal, setQuantity, removeItem } = useCart()

  return (
    <section className="max-w-[1140px] mx-auto px-4 sm:px-8 py-10">
      <div className="mb-7">
        <span className="text-xs font-extrabold tracking-widest uppercase text-[var(--maroon)]">
          PILIHAN MANISMU
        </span>
        <h1 className="text-3xl font-extrabold text-[var(--espresso)] mt-1">Keranjang Belanja</h1>
        <p className="text-sm text-[var(--slate)] mt-1">
          Periksa kembali roti &amp; cake pilihanmu sebelum lanjut ke checkout.
        </p>
      </div>

      {lines.length === 0 ? (
        <div className="m3-card p-12 text-center max-w-lg mx-auto">
          <div className="w-16 h-16 rounded-full bg-[var(--yellow)] text-[var(--maroon)] flex items-center justify-center mx-auto mb-4">
            <MaterialIcon name="shopping_bag" className="!text-[32px]" />
          </div>
          <h2 className="text-xl font-extrabold text-[var(--espresso)]">Keranjang masih kosong</h2>
          <p className="text-sm text-[var(--slate)] mt-1 mb-6">
            Yuk pilih Roti Sisir lembut dan Marble Cake hangat dari katalog kami.
          </p>
          <Link to="/menu" className="m3-pill bg-[var(--maroon)] text-[var(--ivory)]">
            Lihat Menu Roti &amp; Cake
          </Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-[1.6fr_1fr] gap-7 items-start">
          <div className="space-y-4">
            {lines.map((line) => {
              const product = products.find((item) => item.id === line.productId)
              if (!product) return null
              return (
                <article
                  key={line.productId}
                  className="m3-card p-4 flex flex-wrap sm:flex-nowrap items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-20 h-20 rounded-2xl overflow-hidden bg-[var(--cream-deep)] shrink-0">
                      <ProductImage product={product} className="w-full h-full" />
                    </div>
                    <div className="min-w-0">
                      <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider text-[var(--maroon)] bg-[var(--yellow)] px-2.5 py-0.5 rounded-full mb-1">
                        {product.category}
                      </span>
                      <h3 className="font-bold text-base text-[var(--espresso)] truncate">{product.name}</h3>
                      <strong className="text-sm font-extrabold text-[var(--maroon)]">
                        {formatRupiah(product.price)}
                      </strong>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 ml-auto">
                    <div className="flex items-center gap-3 bg-[var(--yellow)] rounded-full px-3 py-1.5 font-extrabold text-sm">
                      <button
                        type="button"
                        onClick={() => setQuantity(product.id, line.quantity - 1)}
                        aria-label="Kurangi jumlah"
                        className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-black/10"
                      >
                        <MaterialIcon name="remove" className="!text-[16px]" />
                      </button>
                      <span className="min-w-[18px] text-center">{line.quantity}</span>
                      <button
                        type="button"
                        onClick={() => setQuantity(product.id, line.quantity + 1)}
                        aria-label="Tambah jumlah"
                        className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-black/10"
                      >
                        <MaterialIcon name="add" className="!text-[16px]" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeItem(product.id)}
                      aria-label={`Hapus ${product.name}`}
                      className="w-9 h-9 rounded-full bg-[var(--maroon-soft)] text-[var(--maroon)] flex items-center justify-center hover:bg-[var(--maroon)] hover:text-white transition"
                    >
                      <MaterialIcon name="delete" className="!text-[18px]" />
                    </button>
                  </div>
                </article>
              )
            })}
          </div>

          <aside className="rounded-[28px] overflow-hidden border-2 border-[var(--maroon)]/15 shadow-lg bg-[var(--ivory)]">
            <div className="cherish-maroon-grid px-5 py-4 text-[var(--ivory)] flex items-center justify-between">
              <div>
                <h2 className="font-extrabold text-lg">Ringkasan Pesanan</h2>
                <p className="text-xs text-[var(--yellow)]">Siap lanjut ke pengisian alamat &amp; jam ambil</p>
              </div>
              <div className="bg-[var(--ivory)] px-2.5 py-1.5 rounded-xl">
                <RibbonBow size={20} />
              </div>
            </div>

            <div className="p-5 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-[var(--slate)]">Subtotal</span>
                <strong className="text-[var(--espresso)]">{formatRupiah(subtotal)}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--slate)]">Pengiriman</span>
                <span className="text-xs font-semibold text-[var(--slate)]">Pilih di Checkout</span>
              </div>
              <div className="border-t border-dashed border-[var(--maroon)]/25 pt-3 flex justify-between items-center text-base font-extrabold">
                <span>Total Sementara</span>
                <span className="text-lg text-[var(--maroon)]">{formatRupiah(subtotal)}</span>
              </div>

              <div className="pt-2 space-y-2.5">
                <Link
                  to="/menu"
                  className="m3-pill w-full bg-[var(--maroon)] text-[var(--ivory)] !py-3 hover:bg-[var(--maroon-dark)]"
                >
                  Lanjutkan Checkout
                  <MaterialIcon name="arrow_forward" />
                </Link>
                <Link
                  to="/menu"
                  className="block text-center text-xs font-bold text-[var(--maroon)] hover:underline py-1"
                >
                  ← Tambah Menu Lainnya
                </Link>
              </div>
            </div>
          </aside>
        </div>
      )}
    </section>
  )
}
