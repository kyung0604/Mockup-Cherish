import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { MaterialIcon } from '../components/MaterialIcon'
import { ProductCard, ProductImage, SectionHeading } from '../components/Storefront'
import { useCart } from '../context/CartContext'
import { formatRupiah, products } from '../data/products'

export function ProductDetailPage() {
  const { slug } = useParams()
  const product = products.find((item) => item.slug === slug)
  const [quantity, setQuantity] = useState(1)
  const [reviewFilter, setReviewFilter] = useState<'Semua' | '5★' | 'Dengan Foto'>('Semua')
  const { addItem } = useCart()

  if (!product) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-extrabold mb-3">Produk tidak ditemukan</h1>
        <Link className="m3-pill bg-[var(--maroon)] text-[var(--ivory)]" to="/menu">
          Kembali ke Katalog
        </Link>
      </div>
    )
  }

  const filteredReviews = product.reviews.filter((rv) => {
    if (reviewFilter === '5★') return rv.rating === 5
    if (reviewFilter === 'Dengan Foto') return rv.hasPhoto
    return true
  })

  return (
    <div className="max-w-[1140px] mx-auto px-4 sm:px-8 py-10 space-y-12">
      <section className="grid md:grid-cols-2 gap-8 items-center m3-card p-6 sm:p-8">
        <div className="relative h-72 sm:h-96 rounded-3xl overflow-hidden bg-[var(--cream-deep)]">
          <ProductImage product={product} className="w-full h-full" />
          <span className="cherish-sticker absolute top-4 left-4">{product.badge}</span>
        </div>

        <div className="space-y-4">
          <Link className="inline-flex items-center gap-1 text-xs font-bold text-[var(--maroon)] hover:underline" to="/menu">
            ← Kembali ke Katalog
          </Link>
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-[var(--maroon)]">
              {product.category}
            </span>
            <h1 className="text-3xl font-extrabold text-[var(--espresso)] mt-1">{product.name}</h1>
          </div>
          <div className="inline-flex items-center gap-2 text-sm font-bold text-[var(--espresso)]">
            <MaterialIcon name="star" filled className="text-amber-500" />
            <span>{product.rating}</span>
            <span className="text-xs font-normal text-[var(--slate)]">({product.reviewCount} ulasan)</span>
            <span className="text-xs font-semibold text-[var(--maroon)]">• {product.soldLabel}</span>
          </div>
          <div className="text-2xl font-extrabold text-[var(--maroon)]">{formatRupiah(product.price)}</div>
          <p className="text-sm text-[var(--slate)] leading-relaxed">
            {product.description} Dibuat segar setiap hari di dapur Surabaya Timur dengan mentega &amp; bahan pilihan.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-3 bg-[var(--yellow)] rounded-full px-4 py-2 font-extrabold text-sm">
              <button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                <MaterialIcon name="remove" className="!text-[18px]" />
              </button>
              <span className="min-w-[20px] text-center">{quantity}</span>
              <button type="button" onClick={() => setQuantity(quantity + 1)}>
                <MaterialIcon name="add" className="!text-[18px]" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => addItem(product.id, quantity)}
              className="m3-pill flex-1 bg-[var(--maroon)] text-[var(--ivory)] !py-3 hover:bg-[var(--maroon-dark)]"
            >
              <MaterialIcon name="shopping_bag" />
              Tambah ke Keranjang
            </button>
          </div>
        </div>
      </section>

      {/* Penilaian Pembeli Ala Shopee */}
      <section className="m3-card p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-extrabold text-[var(--maroon)]">Penilaian Pembeli</h2>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-3xl font-extrabold text-[var(--maroon)]">{product.rating}</span>
              <span className="text-sm text-[var(--slate)]">/ 5.0 • {product.reviewCount} Ulasan • {product.soldLabel}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {(['Semua', '5★', 'Dengan Foto'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setReviewFilter(tab)}
                className={`m3-pill !py-1.5 !px-4 !text-xs ${
                  reviewFilter === tab
                    ? 'bg-[var(--maroon)] text-[var(--ivory)]'
                    : 'bg-[var(--ivory)] text-[var(--espresso)]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {filteredReviews.length === 0 ? (
            <p className="text-xs text-[var(--slate)] col-span-3">Belum ada ulasan pada filter ini.</p>
          ) : (
            filteredReviews.map((rv) => (
              <div key={rv.id} className="bg-[var(--ivory)] rounded-2xl p-4 border border-[var(--maroon)]/10 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span>{rv.user}</span>
                  <span className="text-amber-500">{'★'.repeat(rv.rating)}</span>
                </div>
                <div className="text-[11px] font-bold text-[var(--maroon)]">Varian: {rv.variant}</div>
                <p className="text-xs text-[var(--espresso)] leading-relaxed">"{rv.comment}"</p>
                <div className="text-[10px] text-[var(--slate)]">{rv.date}</div>
              </div>
            ))
          )}
        </div>
      </section>

      <section>
        <SectionHeading eyebrow="REKOMENDASI" title="Mungkin Anda Suka" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {products
            .filter((item) => item.id !== product.id)
            .slice(0, 3)
            .map((item) => (
              <ProductCard product={item} key={item.id} />
            ))}
        </div>
      </section>
    </div>
  )
}
