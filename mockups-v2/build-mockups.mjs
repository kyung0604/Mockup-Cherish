import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const outDir = 'c:/xampp/htdocs/Mockup-Cherish/mockups-v2';
const htmlDir = path.join(outDir, 'html');
fs.mkdirSync(htmlDir, { recursive: true });

const chromePath = 'C:/Program Files/Google/Chrome/Application/chrome.exe';

// Material Symbols Rounded (crisp inline SVGs)
const icons = {
  shopping_bag: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M6 22q-.825 0-1.412-.587T4 20V8q0-.825.588-1.412T6 6h2q0-1.65 1.175-2.825T12 2t2.825 1.175T16 6h2q.825 0 1.413.588T20 8v12q0 .825-.587 1.413T18 22zm4-16h4q0-.825-.587-1.412T12 4t-1.412.588T10 6m5 5q.425 0 .713-.288T16 10V8h-2v2q0 .425.288.713T15 11m-6 0q.425 0 .713-.288T10 10V8H8v2q0 .425.288.713T9 11"/></svg>`,
  add: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M11 13H6q-.425 0-.712-.288T5 12t.288-.712T6 11h5V6q0-.425.288-.712T12 5t.713.288T13 6v5h5q.425 0 .713.288T19 12t-.288.713T18 13h-5v5q0 .425-.288.713T12 19t-.712-.288T11 18z"/></svg>`,
  search: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M9.5 16q-2.725 0-4.612-1.888T3 9.5t1.888-4.612T9.5 3t4.613 1.888T16 9.5q0 1.1-.35 2.075T14.7 13.3l5.6 5.6q.275.275.275.7t-.275.7t-.7.275t-.7-.275l-5.6-5.6q-.75.6-1.725.95T9.5 16m0-2q1.875 0 3.188-1.312T14 9.5t-1.312-3.187T9.5 5T6.313 6.313T5 9.5t1.313 3.188T9.5 14"/></svg>`,
  arrow_forward: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M16.175 13H5q-.425 0-.712-.288T4 12t.288-.712T5 11h11.175l-4.9-4.9q-.3-.3-.288-.7t.313-.7q.3-.275.7-.288t.7.288l6.6 6.6q.15.15.213.325t.062.375t-.062.375t-.213.325l-6.6 6.6q-.275.275-.687.275T11.3 19.3q-.3-.3-.3-.712t.3-.713z"/></svg>`,
  print: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M16 8V5H8v3H6V4q0-.425.288-.712T7 3h10q.425 0 .713.288T18 4v4zm2 4.5q.425 0 .713-.288T19 11.5t-.288-.712T18 10.5t-.712.288T17 11.5t.288.713t.712.287M16 19v-4H8v4zm1 2H7q-.425 0-.712-.288T6 20v-3H3q-.425 0-.712-.288T2 16v-5q0-1.25.875-2.125T5 8h14q1.25 0 2.125.875T22 11v5q0 .425-.288.713T21 17h-3v3q0 .425-.288.713T17 21"/></svg>`,
  point_of_sale: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M4 22q-.825 0-1.412-.587T2 20v-3q0-.425.288-.712T3 16h18q.425 0 .713.288T22 17v3q0 .825-.587 1.413T20 22zm1-7l1.35-5.4q.125-.5.538-.8T7.8 8.5h8.4q.5 0 .913.3t.537.8L19 15zm5-8V3q0-.425.288-.712T11 2h6q.425 0 .713.288T18 3v4q0 .425-.288.713T17 8h-6q-.425 0-.712-.288T10 7m2-1h4V4h-4zm-3 6h2v-1.5H9zm4 0h2v-1.5h-2zm-4 2.5h2V13H9zm4 0h2V13h-2z"/></svg>`,
  bakery_dining: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M4.2 18q-.85 0-1.45-.587T2.05 16l-.9-4.5q-.15-.725.263-1.362T2.55 9.3l3.1-.775L7 15.5V18zm4.8 0v-2.7l-1.375-7q-.1-.525.2-.962T8.65 6.8l3.35-.675l3.35.675q.525.1.825.538t.2.962l-1.375 7V18zm8 0v-2.5l1.35-6.975l3.1.775q.725.2 1.138.838t.262 1.362l-.9 4.5q-.15.825-.75 1.413T19.8 18z"/></svg>`,
  receipt_long: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M5 21q-.825 0-1.412-.587T3 19v-2h3V4.5q0-.625.438-1.062T7.5 3q.3 0 .563.113t.437.312L9.5 4.4l1-.975q.35-.35.813-.35t.812.35l1 .975l1-.975q.35-.35.813-.35t.812.35l1 .975l1-.975q.175-.2.438-.312T19.5 3q.625 0 1.063.438T21 4.5V19q0 .825-.587 1.413T19 21zm12-2q.425 0 .713-.288T18 18V6.15l-.5.475q-.35.35-.812.35t-.813-.35l-1-.975l-1 .975q-.35.35-.812.35t-.813-.35l-1-.975l-1 .975q-.35.35-.812.35t-.813-.35L8 6.15V17h7q.425 0 .713.288T16 18v1zM9 11v-2h7v2zm0 3v-2h7v2z"/></svg>`,
  analytics: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M5 21q-.825 0-1.412-.587T3 19V5q0-.825.588-1.412T5 3h14q.825 0 1.413.588T21 5v14q0 .825-.587 1.413T19 21zm3-4q.425 0 .713-.288T9 16v-5q0-.425-.288-.712T8 10t-.712.288T7 11v5q0 .425.288.713T8 17m4 0q.425 0 .713-.288T13 16V8q0-.425-.288-.712T12 7t-.712.288T11 8v8q0 .425.288.713T12 17m4 0q.425 0 .713-.288T17 16v-2q0-.425-.288-.712T16 13t-.712.288T15 14v2q0 .425.288.713T16 17"/></svg>`,
  check_circle: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="m10.6 16.6l7.05-7.05l-1.4-1.4l-5.65 5.65l-2.85-2.85l-1.4 1.4zM12 22q-2.075 0-3.9-.788t-3.175-2.137T2.788 15.9T2 12t.788-3.9t2.137-3.175T8.1 2.788T12 2t3.9.788t3.175 2.137T21.213 8.1T22 12t-.788 3.9t-2.137 3.175t-3.175 2.138T12 22"/></svg>`,
  favorite: `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5C2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54z"/></svg>`,
  storefront: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M4 20q-.825 0-1.412-.587T2 18v-5.3q-.65-.55-.875-1.362T1.15 9.6L2.2 4.8q.15-.65.663-1.075T4.1 3h15.8q.725 0 1.238.425t.662 1.075l1.05 4.8q.25.925.025 1.738T22 12.7V18q0 .825-.587 1.413T20 20zm8-10q.825 0 1.413-.587T14 8V5h-4v3q0 .825.588 1.413T12 10m-5.5 0q.85 0 1.425-.587T8.5 8V5H4.1l-.9 4.1q-.125.5.2.9t.825.4q.95 0 1.625-.575T6.5 10m11 0q.75 0 1.325-.4T19.7 9.1L18.8 5h-4.3v3q0 .825.588 1.413T17.5 10"/></svg>`,
  local_shipping: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M6 20q-1.25 0-2.125-.875T3 17H1V6q0-.825.588-1.412T3 4h14v4h3l3 4v5h-2q0 1.25-.875 2.125T18 20t-2.125-.875T15 17H9q0 1.25-.875 2.125T6 20m0-2q.425 0 .713-.288T7 17t-.288-.712T6 16t-.712.288T5 17t.288.713T6 18m12 0q.425 0 .713-.288T19 17t-.288-.712T18 16t-.712.288T17 17t.288.713T18 18m-1-5h4.25L19 10h-2z"/></svg>`,
  download: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 16l-5-5l1.4-1.45l2.6 2.6V4h2v8.15l2.6-2.6L17 11zm-6 4q-.825 0-1.412-.587T4 18v-3h2v3h12v-3h2v3q0 .825-.587 1.413T18 20z"/></svg>`,
};

const baseStyles = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --ivory: #FFFDF8;
    --cream: #FAF3E3;
    --cream-deep: #F3E6CE;
    --maroon: #9B1B26;
    --maroon-dark: #7A121C;
    --maroon-soft: #FDF0F1;
    --yellow: #FDE992;
    --yellow-bright: #FCE166;
    --espresso: #2D1B19;
    --slate: #6D5A57;
  }
  body {
    width: 1440px;
    height: 900px;
    overflow: hidden;
    font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
    background: var(--ivory);
    color: var(--espresso);
    -webkit-font-smoothing: antialiased;
  }
  .script-logo {
    font-family: 'Georgia', 'Times New Roman', serif;
    font-style: italic;
    font-weight: 700;
    letter-spacing: -0.02em;
  }
  .maroon-grid {
    background-color: var(--maroon);
    background-image:
      linear-gradient(rgba(255, 253, 248, 0.14) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255, 253, 248, 0.14) 1px, transparent 1px);
    background-size: 22px 22px;
  }
  .scallop-bottom {
    position: relative;
  }
  .scallop-bottom::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    bottom: -14px;
    height: 15px;
    background-image: radial-gradient(circle at 18px 0px, var(--ivory) 15px, transparent 15.5px);
    background-size: 36px 15px;
    background-repeat: repeat-x;
    z-index: 5;
  }
  .m3-pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 10px 20px;
    border-radius: 999px;
    font-weight: 600;
    font-size: 14px;
    border: none;
  }
  .m3-card {
    background: var(--cream);
    border-radius: 24px;
    border: 1px solid rgba(155, 27, 38, 0.08);
    box-shadow: 0 6px 24px rgba(45, 27, 25, 0.06);
  }
  .sticker-yellow {
    background: var(--yellow);
    color: var(--espresso);
    border-radius: 999px;
    padding: 6px 14px;
    font-size: 12px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    box-shadow: 0 3px 10px rgba(45, 27, 25, 0.12);
    border: 2px solid #FFFDF8;
  }
  .ribbon-bow {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    color: var(--maroon);
  }
`;

const ribbonSvg = `<svg width="26" height="20" viewBox="0 0 26 20" fill="none"><path d="M13 10C9 4 2 3 2 8.5C2 13 8 12 13 10ZM13 10C17 4 24 3 24 8.5C24 13 18 12 13 10Z" fill="#9B1B26"/><path d="M11 11L7 19M15 11L19 19" stroke="#9B1B26" stroke-width="2.4" stroke-linecap="round"/><circle cx="13" cy="10" r="2.6" fill="#7A121C"/></svg>`;

const boxIllustration = `
<svg width="310" height="230" viewBox="0 0 310 230" fill="none">
  <defs>
    <pattern id="boxGrid" width="14" height="14" patternUnits="userSpaceOnUse">
      <path d="M 14 0 L 0 0 0 14" fill="none" stroke="rgba(255,253,248,0.22)" stroke-width="1"/>
    </pattern>
  </defs>
  <!-- shadow -->
  <ellipse cx="155" cy="206" rx="125" ry="16" fill="rgba(45,27,25,0.24)"/>
  <!-- box base maroon -->
  <rect x="42" y="96" width="226" height="102" rx="8" fill="#9B1B26"/>
  <rect x="42" y="96" width="226" height="102" rx="8" fill="url(#boxGrid)"/>
  <!-- box text -->
  <text x="155" y="154" text-anchor="middle" fill="#FFFDF8" font-size="13" font-weight="600" font-family="Segoe UI, sans-serif">Roti Sisir &amp; Marble Cake</text>
  <text x="155" y="172" text-anchor="middle" fill="#FDE992" font-size="11" font-weight="700" font-family="Segoe UI, sans-serif">SPECIALIST • SURABAYA</text>
  <!-- scalloped ivory lid -->
  <path d="M34 52 H276 V106 C266 116 252 116 242 106 C232 116 218 116 208 106 C198 116 184 116 174 106 C164 116 150 116 140 106 C130 116 116 116 106 106 C96 116 82 116 72 106 C62 116 44 116 34 106 Z" fill="#FFFDF8" stroke="#E8DEC8" stroke-width="1.5"/>
  <!-- logo on lid -->
  <text x="155" y="83" text-anchor="middle" fill="#9B1B26" font-size="25" font-style="italic" font-weight="700" font-family="Georgia, serif">cherish 21</text>
  <text x="195" y="96" text-anchor="middle" fill="#9B1B26" font-size="9" letter-spacing="2" font-family="Segoe UI, sans-serif">BAKERY</text>
  <!-- red ribbon -->
  <path d="M84 52 V198" stroke="#B71C2B" stroke-width="5"/>
  <path d="M34 78 H276" stroke="#B71C2B" stroke-width="4" opacity="0.35"/>
  <circle cx="84" cy="52" r="6" fill="#9B1B26"/>
  <path d="M84 52 C68 34 50 42 58 55 C64 62 78 56 84 52 Z" fill="#B71C2B"/>
  <path d="M84 52 C100 34 118 42 110 55 C104 62 90 56 84 52 Z" fill="#B71C2B"/>
</svg>`;

const cuteMascotBox = `
<svg width="210" height="175" viewBox="0 0 210 175" fill="none">
  <defs>
    <pattern id="miniGrid" width="12" height="12" patternUnits="userSpaceOnUse">
      <path d="M 12 0 L 0 0 0 12" fill="none" stroke="rgba(255,253,248,0.22)" stroke-width="1"/>
    </pattern>
  </defs>
  <!-- steam puffs -->
  <path d="M72 28 C66 18 78 12 72 4" stroke="#9B1B26" stroke-width="3" stroke-linecap="round" opacity="0.5"/>
  <path d="M105 22 C99 12 111 6 105 -2" stroke="#9B1B26" stroke-width="3" stroke-linecap="round" opacity="0.7"/>
  <path d="M138 28 C132 18 144 12 138 4" stroke="#9B1B26" stroke-width="3" stroke-linecap="round" opacity="0.5"/>
  <!-- cute smiling roti sisir -->
  <rect x="62" y="34" width="86" height="62" rx="22" fill="#F2B84B" stroke="#C77B1E" stroke-width="3"/>
  <path d="M84 36 V64 M105 34 V64 M126 36 V64" stroke="#D99028" stroke-width="2.5" stroke-linecap="round"/>
  <!-- cute eyes & blush -->
  <circle cx="88" cy="64" r="4" fill="#2D1B19"/>
  <circle cx="122" cy="64" r="4" fill="#2D1B19"/>
  <circle cx="78" cy="70" r="5" fill="#F48B8B" opacity="0.7"/>
  <circle cx="132" cy="70" r="5" fill="#F48B8B" opacity="0.7"/>
  <path d="M98 70 Q105 77 112 70" stroke="#2D1B19" stroke-width="2.5" stroke-linecap="round" fill="none"/>
  <!-- Cherish box bottom -->
  <rect x="35" y="92" width="140" height="68" rx="8" fill="#9B1B26"/>
  <rect x="35" y="92" width="140" height="68" rx="8" fill="url(#miniGrid)"/>
  <!-- scalloped ivory rim -->
  <path d="M30 82 H180 V98 C172 105 162 105 154 98 C146 105 136 105 128 98 C120 105 110 105 102 98 C94 105 84 105 76 98 C68 105 58 105 50 98 C42 105 36 105 30 98 Z" fill="#FFFDF8"/>
  <text x="105" y="133" text-anchor="middle" fill="#FDE992" font-size="14" font-style="italic" font-weight="700" font-family="Georgia, serif">cherish 21</text>
  <!-- sparkles -->
  <path d="M24 52 L28 44 L32 52 L40 56 L32 60 L28 68 L24 60 L16 56 Z" fill="#FDE992"/>
  <path d="M180 42 L183 36 L186 42 L192 45 L186 48 L183 54 L180 48 L174 45 Z" fill="#FDE992"/>
</svg>`;

function navRail(active) {
  const items = [
    { id: 'kasir', icon: icons.point_of_sale, label: 'Kasir POS' },
    { id: 'dapur', icon: icons.bakery_dining, label: 'Antrian Dapur' },
    { id: 'laporan', icon: icons.analytics, label: 'Keuangan' },
  ];
  return `
  <aside class="maroon-grid" style="width:220px;height:100%;padding:24px 16px;display:flex;flex-direction:column;justify-content:space-between;color:#FFFDF8;flex-shrink:0;">
    <div>
      <div style="background:var(--ivory);color:var(--maroon);padding:14px 16px;border-radius:18px;text-align:center;margin-bottom:18px;box-shadow:0 4px 14px rgba(0,0,0,0.18);">
        <div class="script-logo" style="font-size:24px;line-height:1;">cherish 21</div>
        <div style="font-size:10px;letter-spacing:2.5px;font-weight:700;margin-top:2px;">BAKERY • STAFF</div>
      </div>
      <div style="display:flex;justify-content:center;margin-bottom:22px;">
        <span class="sticker-yellow" style="font-size:11px;padding:4px 12px;">🔒 INTERNAL PORTAL</span>
      </div>
      <nav style="display:flex;flex-direction:column;gap:8px;">
        ${items.map(it => `
          <div style="display:flex;align-items:center;gap:12px;padding:12px 16px;border-radius:999px;font-weight:600;font-size:14px;${it.id === active ? 'background:var(--yellow);color:var(--espresso);box-shadow:0 4px 12px rgba(0,0,0,0.18);' : 'color:rgba(255,253,248,0.88);'}">
            ${it.icon} <span>${it.label}</span>
          </div>
        `).join('')}
      </nav>
    </div>
    <div style="background:rgba(255,253,248,0.12);border:1px solid rgba(255,253,248,0.25);padding:12px 14px;border-radius:16px;font-size:12px;">
      <div style="font-weight:700;color:var(--yellow);">Cabang Surabaya Timur</div>
      <div style="opacity:0.85;margin-top:2px;">Printer Thermal: Siap ✓</div>
    </div>
  </aside>`;
}

function wrapPage(body) {
  return `<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><style>${baseStyles}</style></head><body>${body}</body></html>`;
}

// 1. Homepage
const page1 = wrapPage(`
  <div style="height:100%;display:flex;flex-direction:column;">
    <header class="scallop-bottom" style="height:76px;background:var(--ivory);padding:0 56px;display:flex;align-items:center;justify-content:space-between;">
      <div style="display:flex;align-items:center;gap:12px;">
        ${ribbonSvg}
        <div>
          <span class="script-logo" style="font-size:28px;color:var(--maroon);">cherish 21</span>
          <span style="font-size:11px;font-weight:700;color:var(--maroon);letter-spacing:2px;margin-left:4px;">BAKERY</span>
        </div>
      </div>
      <nav style="display:flex;gap:32px;font-weight:600;font-size:15px;color:var(--espresso);">
        <span style="color:var(--maroon);">Beranda</span>
        <span>Menu Roti &amp; Cake</span>
        <span>Hampers Box</span>
        <span>Cek Pesanan</span>
      </nav>
      <div class="m3-pill" style="background:var(--yellow);color:var(--espresso);box-shadow:0 3px 10px rgba(155,27,38,0.12);">
        ${icons.shopping_bag} Pesan Online
      </div>
    </header>

    <section class="maroon-grid" style="padding:44px 56px 38px;display:grid;grid-template-columns:1.15fr 0.85fr;align-items:center;gap:36px;color:var(--ivory);">
      <div>
        <div class="sticker-yellow" style="margin-bottom:18px;">✨ Rasa Klasik dari Oven • Surabaya Timur</div>
        <h1 style="font-size:48px;line-height:1.12;font-weight:800;margin-bottom:16px;">Roti Sisir Lembut &amp;<br>Marble Cake Hangat</h1>
        <p style="font-size:17px;line-height:1.55;color:rgba(255,253,248,0.9);max-width:540px;margin-bottom:26px;">
          Dipanggang fresh setiap pagi dengan mentega pilihan. Dikemas cantik dalam box pita Cherish 21 untuk dinikmati sendiri maupun hadiah spesial.
        </p>
        <div style="display:flex;gap:14px;align-items:center;">
          <div class="m3-pill" style="background:var(--yellow);color:var(--espresso);padding:13px 26px;font-size:15px;">
            ${icons.shopping_bag} Pesan Sekarang
          </div>
          <div class="m3-pill" style="background:transparent;color:var(--ivory);border:1.5px solid rgba(255,253,248,0.7);padding:12px 24px;font-size:15px;">
            Lihat Box Hampers ${icons.arrow_forward}
          </div>
        </div>
      </div>
      <div style="position:relative;display:flex;justify-content:center;align-items:center;">
        <div style="background:var(--cream);padding:26px 32px;border-radius:32px;box-shadow:0 18px 40px rgba(0,0,0,0.28);border:3px solid var(--ivory);position:relative;">
          ${boxIllustration}
          <div class="sticker-yellow" style="position:absolute;top:-14px;right:-16px;transform:rotate(6deg);">★ 4.9 Best Seller!</div>
          <div class="sticker-yellow" style="position:absolute;bottom:-12px;left:-14px;background:var(--ivory);color:var(--maroon);border-color:var(--yellow);">Freshly Baked Daily</div>
        </div>
      </div>
    </section>

    <section style="flex:1;padding:28px 56px;background:var(--ivory);">
      <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:18px;">
        <div>
          <span style="font-size:12px;font-weight:800;color:var(--maroon);letter-spacing:1.5px;">SPESIALIS KAMI</span>
          <h2 style="font-size:24px;font-weight:800;">Favorit Pelanggan Hari Ini</h2>
        </div>
        <span style="font-size:14px;font-weight:700;color:var(--maroon);display:flex;align-items:center;gap:4px;">Lihat Semua Menu ${icons.arrow_forward}</span>
      </div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:20px;">
        ${[
          { name: 'Roti Sisir Mentega Klasik', tag: 'Best Seller', price: 'Rp 45.000', desc: 'Isi 8 slice lembut, olesan butter melimpah', color: '#E8A849' },
          { name: 'Marble Cake Jadul', tag: 'Signature', price: 'Rp 85.000', desc: 'Motif coklat-vanilla klasik super moist', color: '#8C4A27' },
          { name: 'Giant Choco Cookie', tag: 'Baru Oven', price: 'Rp 32.000', desc: 'Chunky dark chocolate renyah di luar', color: '#5A3825' },
          { name: 'Cherish Box Hampers Pita', tag: 'Hadiah', price: 'Rp 145.000', desc: 'Box maroon grid + pita & kartu ucapan', color: '#9B1B26' },
        ].map(p => `
          <div class="m3-card" style="padding:16px;display:flex;flex-direction:column;justify-content:space-between;">
            <div>
              <div style="height:105px;border-radius:16px;background:linear-gradient(135deg, ${p.color}22, ${p.color}55);display:flex;align-items:center;justify-content:center;position:relative;margin-bottom:12px;">
                <div style="width:74px;height:52px;border-radius:16px;background:${p.color};box-shadow:0 6px 14px rgba(0,0,0,0.15);"></div>
                <span class="sticker-yellow" style="position:absolute;top:8px;left:8px;font-size:10px;padding:3px 9px;">${p.tag}</span>
              </div>
              <div style="font-weight:700;font-size:15px;margin-bottom:4px;">${p.name}</div>
              <div style="font-size:12px;color:var(--slate);line-height:1.4;">${p.desc}</div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:14px;">
              <span style="font-weight:800;font-size:16px;color:var(--maroon);">${p.price}</span>
              <div style="width:36px;height:36px;border-radius:12px;background:var(--maroon);color:var(--ivory);display:flex;align-items:center;justify-content:center;">${icons.add}</div>
            </div>
          </div>
        `).join('')}
      </div>
    </section>
  </div>
`);

// 2. Menu & Checkout
const page2 = wrapPage(`
  <div style="height:100%;display:flex;flex-direction:column;">
    <header class="scallop-bottom" style="height:70px;background:var(--ivory);padding:0 40px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid rgba(155,27,38,0.08);">
      <div style="display:flex;align-items:center;gap:10px;">
        ${ribbonSvg}
        <span class="script-logo" style="font-size:26px;color:var(--maroon);">cherish 21</span>
        <span style="font-size:11px;font-weight:700;color:var(--maroon);letter-spacing:2px;">BAKERY</span>
      </div>
      <div style="background:var(--cream);border-radius:999px;padding:9px 18px;width:420px;display:flex;align-items:center;gap:10px;color:var(--slate);font-size:14px;">
        ${icons.search} <span>Cari roti sisir, marble cake, giant cookie...</span>
      </div>
      <span class="sticker-yellow">📍 Surabaya Timur • Buka</span>
    </header>

    <div style="flex:1;display:grid;grid-template-columns:1.8fr 1fr;gap:28px;padding:28px 40px;background:var(--ivory);">
      <div>
        <div style="display:flex;gap:10px;margin-bottom:22px;">
          ${['Semua', 'Roti Sisir', 'Marble Cake', 'Giant Cookie', 'Hampers Box'].map((c, i) => `
            <div class="m3-pill" style="${i === 1 ? 'background:var(--maroon);color:var(--ivory);' : 'background:var(--cream);color:var(--espresso);'}padding:8px 18px;font-size:13px;">${c}</div>
          `).join('')}
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:18px;">
          ${[
            { n: 'Roti Sisir Mentega', p: 'Rp 45.000', q: 2, tag: 'Best Seller' },
            { n: 'Roti Sisir Coklat Meses', p: 'Rp 52.000', q: 0, tag: 'Fresh Oven' },
            { n: 'Roti Sisir Keju Melted', p: 'Rp 55.000', q: 1, tag: 'Favorit' },
            { n: 'Marble Cake Klasik', p: 'Rp 85.000', q: 1, tag: 'Signature' },
            { n: 'Giant Choco Cookie', p: 'Rp 32.000', q: 0, tag: 'Crispy' },
            { n: 'Box Hampers Pita', p: 'Rp 145.000', q: 0, tag: 'Gift Box' },
          ].map(item => `
            <div class="m3-card" style="padding:16px;">
              <div style="height:105px;border-radius:16px;background:var(--cream-deep);display:flex;align-items:center;justify-content:center;position:relative;margin-bottom:12px;">
                <div style="width:68px;height:46px;border-radius:14px;background:#D6913A;"></div>
                <span class="sticker-yellow" style="position:absolute;top:8px;left:8px;font-size:10px;padding:2px 8px;">${item.tag}</span>
              </div>
              <div style="font-weight:700;font-size:15px;">${item.n}</div>
              <div style="font-weight:800;color:var(--maroon);font-size:15px;margin:6px 0 12px;">${item.p}</div>
              ${item.q > 0
                ? `<div style="display:flex;align-items:center;justify-content:space-between;background:var(--yellow);border-radius:999px;padding:5px 12px;font-weight:800;font-size:14px;"><span>−</span><span>${item.q}</span><span>+</span></div>`
                : `<div class="m3-pill" style="width:100%;justify-content:center;background:var(--maroon);color:var(--ivory);padding:7px;font-size:13px;">+ Tambah</div>`
              }
            </div>
          `).join('')}
        </div>
      </div>

      <div style="border-radius:28px;overflow:hidden;border:2px solid rgba(155,27,38,0.15);box-shadow:0 12px 32px rgba(45,27,25,0.08);display:flex;flex-direction:column;background:var(--ivory);">
        <div class="maroon-grid" style="padding:18px 22px;color:var(--ivory);display:flex;align-items:center;justify-content:space-between;">
          <div>
            <div style="font-weight:800;font-size:18px;">Keranjang Manismu</div>
            <div style="font-size:12px;color:var(--yellow);">4 Item • Siap Dikemas Box Pita</div>
          </div>
          <div style="background:var(--ivory);padding:6px 10px;border-radius:12px;">${ribbonSvg}</div>
        </div>
        <div style="padding:20px;flex:1;display:flex;flex-direction:column;justify-content:space-between;">
          <div style="display:flex;flex-direction:column;gap:12px;">
            ${[
              { n: '2x Roti Sisir Mentega', s: 'Rp 90.000' },
              { n: '1x Roti Sisir Keju', s: 'Rp 55.000' },
              { n: '1x Marble Cake Klasik', s: 'Rp 85.000' },
            ].map(r => `
              <div style="display:flex;justify-content:space-between;align-items:center;background:var(--cream);padding:10px 14px;border-radius:14px;font-size:14px;">
                <span style="font-weight:600;">${r.n}</span>
                <span style="font-weight:800;color:var(--maroon);">${r.s}</span>
              </div>
            `).join('')}
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:6px;">
              <div class="m3-pill" style="justify-content:center;background:var(--maroon);color:var(--ivory);font-size:12px;padding:9px;">${icons.storefront} Ambil di Toko</div>
              <div class="m3-pill" style="justify-content:center;background:var(--cream);color:var(--espresso);font-size:12px;padding:9px;">${icons.local_shipping} Kurir Instan</div>
            </div>
            <div style="display:flex;gap:8px;margin-top:4px;">
              <span class="sticker-yellow" style="font-size:11px;">Hari Ini • 14:00 WIB ✓</span>
              <span style="background:var(--cream);padding:6px 12px;border-radius:999px;font-size:11px;font-weight:600;">Besok • 09:00 WIB</span>
            </div>
          </div>
          <div style="border-top:1px dashed rgba(155,27,38,0.25);padding-top:14px;">
            <div style="display:flex;justify-content:space-between;font-weight:800;font-size:17px;margin-bottom:14px;">
              <span>Total Pembayaran</span>
              <span style="color:var(--maroon);">Rp 230.000</span>
            </div>
            <div class="m3-pill" style="width:100%;justify-content:center;background:var(--maroon);color:var(--ivory);padding:14px;font-size:15px;">
              Buat Pesanan &amp; Bayar QRIS ${icons.arrow_forward}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
`);

// 3. Mobile Storefront & Cute Box Animation
const page3 = wrapPage(`
  <div class="maroon-grid" style="height:100%;display:flex;align-items:center;justify-content:center;gap:64px;padding:30px;">
    <div style="max-width:340px;color:var(--ivory);">
      <span class="sticker-yellow" style="margin-bottom:16px;">📱 Mobile Experience</span>
      <h2 style="font-size:34px;font-weight:800;line-height:1.15;margin-bottom:14px;">Belanja Cepat &amp; Tracking Animasi Lucu</h2>
      <p style="font-size:15px;line-height:1.6;opacity:0.92;margin-bottom:20px;">
        Menggunakan animasi ringan Lottie/SVG saat pesanan dipanggang hingga dikemas ke dalam box pita Cherish 21.
      </p>
      <div style="background:rgba(255,253,248,0.14);padding:14px 18px;border-radius:18px;font-size:13px;">
        ✓ Material Design 3 Mobile Navigation<br>
        ✓ Mascot Roti Sisir &amp; Box Cherish 21<br>
        ✓ Update Status Real-time dari Dapur
      </div>
    </div>

    <!-- Phone 1 -->
    <div style="width:330px;height:690px;background:var(--ivory);border-radius:42px;border:10px solid #2D1B19;box-shadow:0 24px 60px rgba(0,0,0,0.4);overflow:hidden;display:flex;flex-direction:column;">
      <div class="scallop-bottom" style="padding:18px 20px 14px;background:var(--ivory);display:flex;justify-content:space-between;align-items:center;">
        <span class="script-logo" style="font-size:22px;color:var(--maroon);">cherish 21</span>
        <span class="sticker-yellow" style="font-size:10px;padding:4px 10px;">Surabaya</span>
      </div>
      <div style="padding:20px 18px;flex:1;display:flex;flex-direction:column;gap:14px;">
        <div style="background:var(--yellow);border-radius:20px;padding:16px;display:flex;justify-content:space-between;align-items:center;">
          <div>
            <div style="font-weight:800;font-size:15px;">Roti Sisir Hangat!</div>
            <div style="font-size:12px;">Keluar oven jam 10:00 &amp; 14:00</div>
          </div>
          ${ribbonSvg}
        </div>
        <div style="display:flex;gap:8px;overflow:hidden;">
          <span class="m3-pill" style="background:var(--maroon);color:var(--ivory);padding:6px 14px;font-size:12px;">Roti Sisir</span>
          <span class="m3-pill" style="background:var(--cream);padding:6px 14px;font-size:12px;">Marble Cake</span>
          <span class="m3-pill" style="background:var(--cream);padding:6px 14px;font-size:12px;">Cookies</span>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
          ${['Roti Sisir Mentega', 'Marble Cake', 'Giant Cookie', 'Box Hampers'].map(n => `
            <div class="m3-card" style="padding:12px;">
              <div style="height:70px;border-radius:12px;background:var(--cream-deep);position:relative;margin-bottom:8px;">
                <span style="position:absolute;top:6px;right:6px;color:var(--maroon);">${icons.favorite}</span>
              </div>
              <div style="font-weight:700;font-size:12px;">${n}</div>
              <div style="font-weight:800;font-size:12px;color:var(--maroon);margin-top:4px;">Rp 45.000</div>
            </div>
          `).join('')}
        </div>
      </div>
      <div style="padding:14px 18px;">
        <div class="m3-pill" style="width:100%;justify-content:space-between;background:var(--maroon);color:var(--ivory);padding:12px 18px;">
          <span>${icons.shopping_bag} 3 Item</span>
          <span>Rp 175.000 →</span>
        </div>
      </div>
    </div>

    <!-- Phone 2 -->
    <div style="width:330px;height:690px;background:var(--ivory);border-radius:42px;border:10px solid #2D1B19;box-shadow:0 24px 60px rgba(0,0,0,0.4);overflow:hidden;display:flex;flex-direction:column;padding:22px 20px;justify-content:space-between;">
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <span style="font-weight:800;font-size:16px;color:var(--maroon);">#CH-2045</span>
          <span class="sticker-yellow" style="font-size:11px;">Sedang Dipanggang 🔥</span>
        </div>
        <div style="background:var(--cream);border-radius:24px;padding:14px;display:flex;justify-content:center;margin-bottom:18px;">
          ${cuteMascotBox}
        </div>
        <div style="display:flex;flex-direction:column;gap:12px;font-size:13px;">
          ${[
            { t: 'Pesanan Diterima Kasir', d: '13:45 WIB • Terkonfirmasi', done: true },
            { t: 'Dipanggang di Oven Cherish', d: 'Roti sisirmu sedang dibuat hangat!', active: true },
            { t: 'Packing Box Pita Maroon', d: 'Menunggu proses selesai' },
            { t: 'Siap Diambil / Dikirim', d: 'Estimasi 14:30 WIB' },
          ].map(s => `
            <div style="display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:14px;${s.active ? 'background:var(--yellow);font-weight:700;' : s.done ? 'background:var(--cream);' : 'opacity:0.5;'}">
              <span style="color:${s.done || s.active ? 'var(--maroon)' : 'var(--slate)'};">${icons.check_circle}</span>
              <div>
                <div style="font-weight:700;">${s.t}</div>
                <div style="font-size:11px;color:var(--slate);">${s.d}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
      <div style="background:var(--maroon);color:var(--ivory);padding:12px 16px;border-radius:16px;text-align:center;font-size:13px;font-weight:600;">
        Butuh bantuan? Chat Admin Surabaya Timur
      </div>
    </div>
  </div>
`);

// 4. Kasir POS & Dual Print Bill
const page4 = wrapPage(`
  <div style="height:100%;display:flex;position:relative;">
    ${navRail('kasir')}
    <main style="flex:1;padding:24px 28px;display:grid;grid-template-columns:1.25fr 1fr;gap:24px;background:var(--ivory);">
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;">
          <div>
            <h1 style="font-size:24px;font-weight:800;">Kasir Toko (POS)</h1>
            <div style="font-size:13px;color:var(--slate);">Input pesanan pelanggan offline / walk-in</div>
          </div>
          <span class="sticker-yellow">🚶 Pelanggan Offline / Walk-in</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;">
          ${[
            { n: 'Roti Sisir Mentega', p: 'Rp 45.000' },
            { n: 'Roti Sisir Keju', p: 'Rp 55.000' },
            { n: 'Roti Sisir Coklat', p: 'Rp 52.000' },
            { n: 'Marble Cake Klasik', p: 'Rp 85.000' },
            { n: 'Giant Cookie', p: 'Rp 32.000' },
            { n: 'Box Hampers Pita', p: 'Rp 145.000' },
          ].map(p => `
            <div class="m3-card" style="padding:16px;">
              <div style="height:64px;border-radius:12px;background:var(--cream-deep);margin-bottom:10px;"></div>
              <div style="font-weight:700;font-size:14px;">${p.n}</div>
              <div style="font-weight:800;color:var(--maroon);font-size:14px;margin-top:4px;">${p.p}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Modal Preview Cetak 2 Bill -->
      <div style="background:var(--cream);border-radius:28px;padding:22px;border:2px solid rgba(155,27,38,0.18);display:flex;flex-direction:column;justify-content:space-between;">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
            <span style="font-weight:800;font-size:17px;color:var(--maroon);">Preview Cetak 2 Bill Otomatis</span>
            <span class="sticker-yellow" style="font-size:11px;">Order #CH-2046</span>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">
            <!-- Bill 1: Dapur -->
            <div style="background:#FFF;border:1.5px dashed #B5A8A4;border-radius:14px;padding:14px;font-family:'Consolas',monospace;font-size:12px;box-shadow:0 6px 16px rgba(0,0,0,0.06);">
              <div style="background:var(--yellow);padding:6px 8px;border-radius:8px;font-weight:800;text-align:center;margin-bottom:10px;font-family:'Segoe UI',sans-serif;">
                1. TIKET DAPUR
              </div>
              <div style="font-weight:700;margin-bottom:6px;">#CH-2046 • OFFLINE</div>
              <div style="color:var(--slate);margin-bottom:8px;">Jam: 14:15 WIB</div>
              <div style="border-top:1px dashed #CCC;border-bottom:1px dashed #CCC;padding:8px 0;line-height:1.7;">
                <div><strong>2x</strong> Roti Sisir Keju</div>
                <div><strong>1x</strong> Marble Cake</div>
              </div>
              <div style="margin-top:8px;background:var(--maroon-soft);color:var(--maroon);padding:6px;border-radius:6px;font-weight:700;">
                Catatan: Potong 8
              </div>
            </div>

            <!-- Bill 2: Label Paket Customer -->
            <div style="background:#FFF;border:1.5px solid var(--maroon);border-radius:14px;overflow:hidden;font-size:12px;box-shadow:0 6px 16px rgba(0,0,0,0.08);display:flex;flex-direction:column;justify-content:space-between;">
              <div>
                <div style="background:var(--ivory);padding:10px;text-align:center;border-bottom:2px dotted var(--maroon);">
                  <div class="script-logo" style="font-size:18px;color:var(--maroon);">cherish 21</div>
                  <div style="font-size:9px;font-weight:800;letter-spacing:1.5px;color:var(--maroon);">2. LABEL PAKET CUSTOMER</div>
                </div>
                <div style="padding:10px 12px;line-height:1.5;">
                  <div style="font-weight:800;font-size:13px;">Kak Shania</div>
                  <div style="color:var(--slate);font-size:11px;">0812-3456-7890 • Ambil Toko</div>
                  <div style="margin-top:8px;font-size:11px;border-top:1px dashed #DDD;padding-top:6px;">
                    ☑ 2x Roti Sisir Keju<br>
                    ☑ 1x Marble Cake Klasik
                  </div>
                </div>
              </div>
              <div class="maroon-grid" style="padding:6px 10px;color:var(--ivory);font-size:10px;text-align:center;font-weight:700;">
                @cherish21bakery • Surabaya
              </div>
            </div>
          </div>
        </div>

        <div style="margin-top:16px;">
          <div style="display:flex;justify-content:space-between;font-weight:800;font-size:16px;margin-bottom:12px;">
            <span>Total Bayar (QRIS)</span>
            <span style="color:var(--maroon);">Rp 195.000</span>
          </div>
          <div class="m3-pill" style="width:100%;justify-content:center;background:var(--maroon);color:var(--ivory);padding:13px;font-size:15px;">
            ${icons.print} Bayar &amp; Cetak 2 Bill (Dapur + Paket)
          </div>
        </div>
      </div>
    </main>
  </div>
`);

// 5. Staff Kitchen Monitor
const page5 = wrapPage(`
  <div style="height:100%;display:flex;">
    ${navRail('dapur')}
    <main style="flex:1;padding:24px 28px;display:flex;flex-direction:column;background:var(--ivory);">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;">
        <div>
          <h1 style="font-size:24px;font-weight:800;">Pantauan Pesanan Online &amp; Antrian Dapur</h1>
          <div style="font-size:13px;color:var(--slate);">Semua pesanan online &amp; kasir toko masuk ke satu antrean produksi</div>
        </div>
        <div style="display:flex;gap:10px;">
          <span class="sticker-yellow">🔥 12 Pesanan Aktif</span>
          <span class="m3-pill" style="background:var(--maroon);color:var(--ivory);padding:8px 16px;font-size:13px;">Semua</span>
          <span class="m3-pill" style="background:var(--cream);padding:8px 16px;font-size:13px;">Online Web</span>
          <span class="m3-pill" style="background:var(--cream);padding:8px 16px;font-size:13px;">Kasir Offline</span>
        </div>
      </div>

      <div style="flex:1;display:grid;grid-template-columns:repeat(4,1fr);gap:16px;">
        ${[
          {
            title: 'Pesanan Masuk (3)', bg: 'var(--maroon-soft)', cards: [
              { id: '#CH-2048', src: 'Online Web', srcCol: 'var(--maroon)', name: 'Rina Aulia', items: '2x Roti Sisir Mentega\n1x Marble Cake', btn: 'Terima & Print Dapur' },
              { id: '#CH-2047', src: 'Kasir Toko', srcCol: 'var(--espresso)', name: 'Walk-in #4', items: '1x Giant Cookie\n1x Roti Sisir Keju', btn: 'Terima & Print Dapur' },
            ]
          },
          {
            title: 'Diproses / Oven (2)', bg: 'var(--cream)', cards: [
              { id: '#CH-2045', src: 'Online Web', srcCol: 'var(--maroon)', name: 'Budi Santoso', items: '3x Roti Sisir Coklat\nNote: Hangat ya', btn: 'Lanjut Packing' },
            ]
          },
          {
            title: 'Siap Packing Box (2)', bg: 'var(--cream)', cards: [
              { id: '#CH-2044', src: 'Online Web', srcCol: 'var(--maroon)', name: 'Kak Shania', items: '2x Box Hampers Pita\nKurir Instan 14:30', btn: 'Print Label Paket', print: true },
            ]
          },
          {
            title: 'Selesai / Dikirim (5)', bg: '#EEF6EE', cards: [
              { id: '#CH-2041', src: 'Online Web', srcCol: 'var(--maroon)', name: 'Dewi Lestari', items: '1x Marble Cake Klasik', done: true },
              { id: '#CH-2040', src: 'Kasir Toko', srcCol: 'var(--espresso)', name: 'Walk-in #1', items: '2x Roti Sisir Mentega', done: true },
            ]
          }
        ].map(col => `
          <div style="background:${col.bg};border-radius:22px;padding:14px;display:flex;flex-direction:column;gap:12px;">
            <div style="font-weight:800;font-size:14px;padding:4px 6px;">${col.title}</div>
            ${col.cards.map(c => `
              <div style="background:var(--ivory);border-radius:16px;padding:14px;box-shadow:0 4px 12px rgba(45,27,25,0.06);border:1px solid rgba(155,27,38,0.08);">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                  <span style="font-weight:800;font-size:13px;color:var(--maroon);">${c.id}</span>
                  <span style="font-size:10px;font-weight:700;padding:3px 9px;border-radius:999px;background:${c.src === 'Online Web' ? 'var(--maroon)' : 'var(--yellow)'};color:${c.src === 'Online Web' ? '#FFF' : 'var(--espresso)'};">${c.src}</span>
                </div>
                <div style="font-weight:700;font-size:14px;margin-bottom:4px;">${c.name}</div>
                <div style="font-size:12px;color:var(--slate);white-space:pre-line;line-height:1.45;margin-bottom:12px;">${c.items}</div>
                ${c.done
                  ? `<div style="color:#2E7D32;font-weight:700;font-size:12px;display:flex;align-items:center;gap:4px;">${icons.check_circle} Selesai</div>`
                  : `<div class="m3-pill" style="width:100%;justify-content:center;background:${c.print ? 'var(--maroon)' : 'var(--yellow)'};color:${c.print ? 'var(--ivory)' : 'var(--espresso)'};padding:8px;font-size:12px;">${c.print ? icons.print : ''} ${c.btn}</div>`
                }
              </div>
            `).join('')}
          </div>
        `).join('')}
      </div>
    </main>
  </div>
`);

// 6. Laporan Pemasukan & Pengeluaran
const page6 = wrapPage(`
  <div style="height:100%;display:flex;">
    ${navRail('laporan')}
    <main style="flex:1;padding:24px 28px;display:flex;flex-direction:column;gap:18px;background:var(--ivory);">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <div>
          <h1 style="font-size:24px;font-weight:800;">Laporan Pemasukan &amp; Pengeluaran</h1>
          <div style="font-size:13px;color:var(--slate);">Rekap otomatis dari Order Online, Kasir Offline, dan Belanja Bahan</div>
        </div>
        <div style="display:flex;gap:10px;align-items:center;">
          <span class="sticker-yellow">📅 November 2026</span>
          <div class="m3-pill" style="background:var(--maroon);color:var(--ivory);padding:9px 18px;font-size:13px;">${icons.download} Export Excel / PDF</div>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:16px;">
        <div class="m3-card" style="padding:18px;">
          <div style="font-size:12px;font-weight:700;color:var(--slate);">Total Pemasukan</div>
          <div style="font-size:24px;font-weight:800;color:var(--maroon);margin:6px 0;">Rp 48.750.000</div>
          <div style="font-size:11px;color:var(--slate);">Online 62% • Kasir Offline 38%</div>
        </div>
        <div class="m3-card" style="padding:18px;">
          <div style="font-size:12px;font-weight:700;color:var(--slate);">Total Pengeluaran</div>
          <div style="font-size:24px;font-weight:800;color:var(--espresso);margin:6px 0;">Rp 19.200.000</div>
          <div style="font-size:11px;color:var(--slate);">Bahan Baku, Box &amp; Operasional</div>
        </div>
        <div style="background:var(--yellow);border-radius:24px;padding:18px;box-shadow:0 6px 20px rgba(45,27,25,0.08);">
          <div style="font-size:12px;font-weight:700;color:var(--espresso);">Laba Bersih (Profit)</div>
          <div style="font-size:24px;font-weight:800;color:var(--maroon);margin:6px 0;">Rp 29.550.000</div>
          <div style="font-size:11px;font-weight:700;">Margin +60.6% ↑</div>
        </div>
        <div class="m3-card" style="padding:18px;">
          <div style="font-size:12px;font-weight:700;color:var(--slate);">Total Pesanan</div>
          <div style="font-size:24px;font-weight:800;color:var(--espresso);margin:6px 0;">412 Order</div>
          <div style="font-size:11px;color:var(--slate);">255 Online • 157 Kasir Toko</div>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:1.7fr 1fr;gap:18px;">
        <div class="m3-card" style="padding:18px;">
          <div style="font-weight:800;font-size:15px;margin-bottom:12px;">Pemasukan vs Pengeluaran Harian</div>
          <svg width="100%" height="150" viewBox="0 0 600 150">
            ${[
              { d: 'Sen', inc: 110, exp: 42 }, { d: 'Sel', inc: 95, exp: 38 }, { d: 'Rab', inc: 125, exp: 50 },
              { d: 'Kam', inc: 115, exp: 40 }, { d: 'Jum', inc: 138, exp: 55 }, { d: 'Sab', inc: 145, exp: 60 }, { d: 'Min', inc: 132, exp: 48 }
            ].map((b, i) => `
              <rect x="${25 + i * 82}" y="${130 - b.inc}" width="24" height="${b.inc}" rx="6" fill="#9B1B26"/>
              <rect x="${53 + i * 82}" y="${130 - b.exp}" width="24" height="${b.exp}" rx="6" fill="#FDE992"/>
              <text x="${51 + i * 82}" y="146" text-anchor="middle" font-size="11" fill="#6D5A57" font-weight="600">${b.d}</text>
            `).join('')}
          </svg>
        </div>

        <div class="m3-card" style="padding:18px;display:flex;flex-direction:column;justify-content:space-between;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-weight:800;font-size:15px;">Rincian Pengeluaran</span>
            <span class="m3-pill" style="background:var(--maroon);color:var(--ivory);padding:5px 12px;font-size:11px;">+ Catat</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;font-size:13px;margin:10px 0;">
            <div style="display:flex;justify-content:space-between;"><span>🧈 Mentega, Tepung &amp; Telur</span><strong>48%</strong></div>
            <div style="display:flex;justify-content:space-between;"><span>🎁 Box Maroon &amp; Pita Cherish</span><strong>24%</strong></div>
            <div style="display:flex;justify-content:space-between;"><span>⚡ Listrik Oven &amp; Gas</span><strong>16%</strong></div>
            <div style="display:flex;justify-content:space-between;"><span>📦 Lainnya &amp; Stiker</span><strong>12%</strong></div>
          </div>
        </div>
      </div>

      <div class="m3-card" style="padding:16px 20px;flex:1;">
        <div style="font-weight:800;font-size:15px;margin-bottom:10px;">Riwayat Transaksi Terbaru</div>
        <table style="width:100%;border-collapse:collapse;font-size:13px;">
          <tr style="text-align:left;color:var(--slate);border-bottom:1px solid rgba(0,0,0,0.08);">
            <th style="padding:6px 0;">Tanggal</th><th>Keterangan</th><th>Kategori</th><th style="text-align:right;">Nominal</th>
          </tr>
          <tr>
            <td style="padding:8px 0;">24 Nov 2026</td><td>Penjualan Kasir #CH-2046 (Kak Shania)</td><td><span class="sticker-yellow" style="font-size:11px;padding:2px 8px;">Pemasukan</span></td><td style="text-align:right;font-weight:700;color:#2E7D32;">+ Rp 195.000</td>
          </tr>
          <tr>
            <td style="padding:8px 0;">24 Nov 2026</td><td>Restock Butter Wisjman &amp; Coklat Meses</td><td><span style="background:var(--maroon-soft);color:var(--maroon);font-size:11px;font-weight:700;padding:2px 8px;border-radius:999px;">Pengeluaran</span></td><td style="text-align:right;font-weight:700;color:var(--maroon);">- Rp 1.450.000</td>
          </tr>
        </table>
      </div>
    </main>
  </div>
`);

const pages = [
  ['01-homepage-v2', page1],
  ['02-menu-checkout-v2', page2],
  ['03-mobile-tracking-v2', page3],
  ['04-kasir-pos-bill-v2', page4],
  ['05-kitchen-monitor-v2', page5],
  ['06-laporan-keuangan-v2', page6],
];

for (const [name, content] of pages) {
  const htmlPath = path.join(htmlDir, `${name}.html`);
  const pngPath = path.join(outDir, `${name}.png`);
  fs.writeFileSync(htmlPath, content, 'utf8');
  execFileSync(chromePath, [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    '--user-data-dir=c:/xampp/htdocs/Mockup-Cherish/mockups-v2/.chrome-tmp',
    '--window-size=1440,900',
    '--hide-scrollbars',
    `--screenshot=${pngPath}`,
    `file:///${htmlPath}`
  ]);
  console.log('Generated:', pngPath);
}
