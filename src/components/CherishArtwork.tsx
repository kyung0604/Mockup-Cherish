import { motion } from 'motion/react'

export function RibbonBow({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={Math.round(size * 0.77)} viewBox="0 0 26 20" fill="none" aria-hidden="true">
      <path d="M13 10C9 4 2 3 2 8.5C2 13 8 12 13 10ZM13 10C17 4 24 3 24 8.5C24 13 18 12 13 10Z" fill="#9B1B26" />
      <path d="M11 11L7 19M15 11L19 19" stroke="#9B1B26" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="13" cy="10" r="2.6" fill="#7A121C" />
    </svg>
  )
}

export function CherishBoxHero() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 180, damping: 18 }}
      className="relative inline-block"
    >
      <div className="bg-[var(--cream)] px-7 py-6 rounded-[32px] border-3 border-[var(--ivory)] shadow-[0_20px_44px_rgba(0,0,0,0.28)]">
        <svg className="w-[260px] sm:w-[300px] h-auto animate-float-bob" viewBox="0 0 310 230" fill="none" aria-label="Box Cherish 21 Bakery">
          <defs>
            <pattern id="heroBoxGrid" width="14" height="14" patternUnits="userSpaceOnUse">
              <path d="M 14 0 L 0 0 0 14" fill="none" stroke="rgba(255,253,248,0.22)" strokeWidth="1" />
            </pattern>
          </defs>
          <ellipse cx="155" cy="206" rx="125" ry="16" fill="rgba(45,27,25,0.22)" />
          <rect x="42" y="96" width="226" height="102" rx="8" fill="#9B1B26" />
          <rect x="42" y="96" width="226" height="102" rx="8" fill="url(#heroBoxGrid)" />
          <text x="155" y="154" textAnchor="middle" fill="#FFFDF8" fontSize="13" fontWeight="600" fontFamily="Segoe UI, sans-serif">
            Roti Sisir &amp; Marble Cake
          </text>
          <text x="155" y="172" textAnchor="middle" fill="#FDE992" fontSize="11" fontWeight="700" fontFamily="Segoe UI, sans-serif">
            SPECIALIST • SURABAYA
          </text>
          <path
            d="M34 52 H276 V106 C266 116 252 116 242 106 C232 116 218 116 208 106 C198 116 184 116 174 106 C164 116 150 116 140 106 C130 116 116 116 106 106 C96 116 82 116 72 106 C62 116 44 116 34 106 Z"
            fill="#FFFDF8"
            stroke="#E8DEC8"
            strokeWidth="1.5"
          />
          <text x="155" y="83" textAnchor="middle" fill="#9B1B26" fontSize="25" fontStyle="italic" fontWeight="700" fontFamily="Georgia, serif">
            cherish 21
          </text>
          <text x="195" y="96" textAnchor="middle" fill="#9B1B26" fontSize="9" letterSpacing="2" fontFamily="Segoe UI, sans-serif">
            BAKERY
          </text>
          <path d="M84 52 V198" stroke="#B71C2B" strokeWidth="5" />
          <path d="M34 78 H276" stroke="#B71C2B" strokeWidth="4" opacity="0.35" />
          <circle cx="84" cy="52" r="6" fill="#9B1B26" />
          <path d="M84 52 C68 34 50 42 58 55 C64 62 78 56 84 52 Z" fill="#B71C2B" />
          <path d="M84 52 C100 34 118 42 110 55 C104 62 90 56 84 52 Z" fill="#B71C2B" />
        </svg>
      </div>

      <motion.span
        animate={{ rotate: [5, 8, 5], y: [0, -4, 0] }}
        transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
        className="cherish-sticker absolute -top-3.5 -right-3"
      >
        ★ 4.9 Best Seller!
      </motion.span>
      <motion.span
        animate={{ y: [0, 4, 0] }}
        transition={{ repeat: Infinity, duration: 3.6, ease: 'easeInOut' }}
        className="cherish-sticker absolute -bottom-3 -left-3 !bg-[var(--ivory)] !text-[var(--maroon)] !border-[var(--yellow)]"
      >
        Freshly Baked Daily
      </motion.span>
    </motion.div>
  )
}

export function CuteRotiMascot({ label = 'Sedang Dipanggang!' }: { label?: string }) {
  return (
    <div className="flex flex-col items-center">
      <motion.svg
        width="210"
        height="175"
        viewBox="0 0 210 175"
        fill="none"
        aria-label={label}
        animate={{ y: [0, -5, 0] }}
        transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
      >
        <defs>
          <pattern id="mascotGrid" width="12" height="12" patternUnits="userSpaceOnUse">
            <path d="M 12 0 L 0 0 0 12" fill="none" stroke="rgba(255,253,248,0.22)" strokeWidth="1" />
          </pattern>
        </defs>
        <motion.path
          d="M72 28 C66 18 78 12 72 4"
          stroke="#9B1B26"
          strokeWidth="3"
          strokeLinecap="round"
          animate={{ opacity: [0.3, 0.85, 0.3], y: [0, -3, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        />
        <motion.path
          d="M105 22 C99 12 111 6 105 -2"
          stroke="#9B1B26"
          strokeWidth="3"
          strokeLinecap="round"
          animate={{ opacity: [0.5, 1, 0.5], y: [0, -4, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, delay: 0.3 }}
        />
        <motion.path
          d="M138 28 C132 18 144 12 138 4"
          stroke="#9B1B26"
          strokeWidth="3"
          strokeLinecap="round"
          animate={{ opacity: [0.3, 0.85, 0.3], y: [0, -3, 0] }}
          transition={{ repeat: Infinity, duration: 2, delay: 0.6 }}
        />
        <rect x="62" y="34" width="86" height="62" rx="22" fill="#F2B84B" stroke="#C77B1E" strokeWidth="3" />
        <path d="M84 36 V64 M105 34 V64 M126 36 V64" stroke="#D99028" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="88" cy="64" r="4" fill="#2D1B19" />
        <circle cx="122" cy="64" r="4" fill="#2D1B19" />
        <circle cx="78" cy="70" r="5" fill="#F48B8B" opacity="0.7" />
        <circle cx="132" cy="70" r="5" fill="#F48B8B" opacity="0.7" />
        <path d="M98 70 Q105 77 112 70" stroke="#2D1B19" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <rect x="35" y="92" width="140" height="68" rx="8" fill="#9B1B26" />
        <rect x="35" y="92" width="140" height="68" rx="8" fill="url(#mascotGrid)" />
        <path
          d="M30 82 H180 V98 C172 105 162 105 154 98 C146 105 136 105 128 98 C120 105 110 105 102 98 C94 105 84 105 76 98 C68 105 58 105 50 98 C42 105 36 105 30 98 Z"
          fill="#FFFDF8"
        />
        <text x="105" y="133" textAnchor="middle" fill="#FDE992" fontSize="14" fontStyle="italic" fontWeight="700" fontFamily="Georgia, serif">
          cherish 21
        </text>
        <path d="M24 52 L28 44 L32 52 L40 56 L32 60 L28 68 L24 60 L16 56 Z" fill="#FDE992" />
        <path d="M180 42 L183 36 L186 42 L192 45 L186 48 L183 54 L180 48 L174 45 Z" fill="#FDE992" />
      </motion.svg>
    </div>
  )
}
