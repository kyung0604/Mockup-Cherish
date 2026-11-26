import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { CherishBoxHero } from '../components/CherishArtwork'
import { MaterialIcon } from '../components/MaterialIcon'
import { ProductCard, SectionHeading } from '../components/Storefront'
import { products } from '../data/products'

export function HomePage() {
  const featured = products.slice(0, 4)

  return (
    <div>
      {/* Hero Section with Cherish 21 Maroon Grid */}
      <section className="cherish-maroon-grid text-[var(--ivory)] py-12 sm:py-16 px-4 sm:px-8">
        <div className="max-w-[1220px] mx-auto grid lg:grid-cols-[1.15fr_0.85fr] gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <span className="cherish-sticker mb-5">
              ✨ Rasa Klasik dari Oven • Surabaya Timur
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.08] tracking-tight mb-4">
              Roti Sisir Lembut &amp;<br />Marble Cake Hangat
            </h1>
            <p className="text-base sm:text-lg text-[var(--ivory)]/90 max-w-xl leading-relaxed mb-7">
              Dipanggang fresh setiap pagi dengan mentega pilihan. Dikemas cantik dalam box pita Cherish 21 untuk dinikmati sendiri maupun hadiah spesial.
            </p>
            <div className="flex flex-wrap gap-3.5">
              <Link
                to="/menu"
                className="m3-pill bg-[var(--yellow)] !text-[var(--espresso)] px-7 py-3.5 text-base shadow-md hover:bg-[var(--yellow-bright)]"
              >
                <MaterialIcon name="shopping_bag" />
                Pesan Sekarang
              </Link>
              <Link
                to="/promo"
                className="m3-pill bg-transparent text-[var(--ivory)] border-2 border-[var(--ivory)]/75 px-6 py-3 text-base hover:bg-white/10"
              >
                Lihat Box Hampers
                <MaterialIcon name="arrow_forward" />
              </Link>
            </div>
          </motion.div>

          <div className="flex justify-center">
            <CherishBoxHero />
          </div>
        </div>
      </section>

      {/* Signature Menu Section */}
      <section className="max-w-[1220px] mx-auto px-4 sm:px-8 py-12">
        <SectionHeading
          eyebrow="SPESIALIS KAMI"
          title="Favorit Pelanggan Hari Ini"
          action={
            <Link to="/menu" className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--maroon)] hover:underline">
              Lihat Semua Menu <MaterialIcon name="arrow_forward" />
            </Link>
          }
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Why Cherish 21 */}
      <section className="max-w-[1220px] mx-auto px-4 sm:px-8 pb-6">
        <div className="grid md:grid-cols-3 gap-5">
          {[
            { icon: 'bakery_dining', title: 'Fresh Dari Oven', desc: 'Batch panggang pagi & siang di Surabaya Timur agar selalu lembut.' },
            { icon: 'redeem', title: 'Box Pita Ikonik', desc: 'Cocok untuk oleh-oleh, arisan, ulang tahun, hingga hampers musiman.' },
            { icon: 'schedule', title: 'Ambil atau Kirim Instan', desc: 'Pesan online dan pantau langsung proses baking hingga packing.' },
          ].map((item) => (
            <div key={item.title} className="m3-card p-6 flex items-start gap-4">
              <div className="w-11 h-11 rounded-2xl bg-[var(--yellow)] text-[var(--maroon)] flex items-center justify-center shrink-0">
                <MaterialIcon name={item.icon} filled />
              </div>
              <div>
                <h3 className="font-bold text-base text-[var(--espresso)]">{item.title}</h3>
                <p className="text-xs text-[var(--slate)] mt-1 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
