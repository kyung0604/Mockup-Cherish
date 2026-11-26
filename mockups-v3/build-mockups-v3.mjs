import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const outDir = 'c:/xampp/htdocs/Mockup-Cherish/mockups-v3';
const htmlDir = path.join(outDir, 'html');
fs.mkdirSync(htmlDir, { recursive: true });

const chromePath = 'C:/Program Files/Google/Chrome/Application/chrome.exe';

const icons = {
  shopping_bag: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M6 22q-.825 0-1.412-.587T4 20V8q0-.825.588-1.412T6 6h2q0-1.65 1.175-2.825T12 2t2.825 1.175T16 6h2q.825 0 1.413.588T20 8v12q0 .825-.587 1.413T18 22zm4-16h4q0-.825-.587-1.412T12 4t-1.412.588T10 6m5 5q.425 0 .713-.288T16 10V8h-2v2q0 .425.288.713T15 11m-6 0q.425 0 .713-.288T10 10V8H8v2q0 .425.288.713T9 11"/></svg>`,
  add: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M11 13H6q-.425 0-.712-.288T5 12t.288-.712T6 11h5V6q0-.425.288-.712T12 5t.713.288T13 6v5h5q.425 0 .713.288T19 12t-.288.713T18 13h-5v5q0 .425-.288.713T12 19t-.712-.288T11 18z"/></svg>`,
  search: `<svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor"><path d="M9.5 16q-2.725 0-4.612-1.888T3 9.5t1.888-4.612T9.5 3t4.613 1.888T16 9.5q0 1.1-.35 2.075T14.7 13.3l5.6 5.6q.275.275.275.7t-.275.7t-.7.275t-.7-.275l-5.6-5.6q-.75.6-1.725.95T9.5 16m0-2q1.875 0 3.188-1.312T14 9.5t-1.312-3.187T9.5 5T6.313 6.313T5 9.5t1.313 3.188T9.5 14"/></svg>`,
  arrow_forward: `<svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor"><path d="M16.175 13H5q-.425 0-.712-.288T4 12t.288-.712T5 11h11.175l-4.9-4.9q-.3-.3-.288-.7t.313-.7q.3-.275.7-.288t.7.288l6.6 6.6q.15.15.213.325t.062.375t-.062.375t-.213.325l-6.6 6.6q-.275.275-.687.275T11.3 19.3q-.3-.3-.3-.712t.3-.713z"/></svg>`,
  print: `<svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor"><path d="M16 8V5H8v3H6V4q0-.425.288-.712T7 3h10q.425 0 .713.288T18 4v4zm2 4.5q.425 0 .713-.288T19 11.5t-.288-.712T18 10.5t-.712.288T17 11.5t.288.713t.712.287M16 19v-4H8v4zm1 2H7q-.425 0-.712-.288T6 20v-3H3q-.425 0-.712-.288T2 16v-5q0-1.25.875-2.125T5 8h14q1.25 0 2.125.875T22 11v5q0 .425-.288.713T21 17h-3v3q0 .425-.288.713T17 21"/></svg>`,
  point_of_sale: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M4 22q-.825 0-1.412-.587T2 20v-3q0-.425.288-.712T3 16h18q.425 0 .713.288T22 17v3q0 .825-.587 1.413T20 22zm1-7l1.35-5.4q.125-.5.538-.8T7.8 8.5h8.4q.5 0 .913.3t.537.8L19 15zm5-8V3q0-.425.288-.712T11 2h6q.425 0 .713.288T18 3v4q0 .425-.288.713T17 8h-6q-.425 0-.712-.288T10 7"/></svg>`,
  bakery_dining: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M4.2 18q-.85 0-1.45-.587T2.05 16l-.9-4.5q-.15-.725.263-1.362T2.55 9.3l3.1-.775L7 15.5V18zm4.8 0v-2.7l-1.375-7q-.1-.525.2-.962T8.65 6.8l3.35-.675l3.35.675q.525.1.825.538t.2.962l-1.375 7V18zm8 0v-2.5l1.35-6.975l3.1.775q.725.2 1.138.838t.262 1.362l-.9 4.5q-.15.825-.75 1.413T19.8 18z"/></svg>`,
  receipt_long: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M5 21q-.825 0-1.412-.587T3 19v-2h3V4.5q0-.625.438-1.062T7.5 3q.3 0 .563.113t.437.312L9.5 4.4l1-.975q.35-.35.813-.35t.812.35l1 .975l1-.975q.35-.35.813-.35t.812.35l1 .975l1-.975q.175-.2.438-.312T19.5 3q.625 0 1.063.438T21 4.5V19q0 .825-.587 1.413T19 21z"/></svg>`,
  local_shipping: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M6 20q-1.25 0-2.125-.875T3 17H1V6q0-.825.588-1.412T3 4h14v4h3l3 4v5h-2q0 1.25-.875 2.125T18 20t-2.125-.875T15 17H9q0 1.25-.875 2.125T6 20"/></svg>`,
  inventory: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M5 21q-.825 0-1.412-.587T3 19V7.525q0-.425.15-.825t.45-.725l1.25-1.4q.275-.3.65-.437T6.3 4h11.4q.425 0 .8.138t.65.437l1.25 1.4q.3.325.45.725t.15.825V19q0 .825-.587 1.413T19 21zm4-8h6v-2H9z"/></svg>`,
  analytics: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M5 21q-.825 0-1.412-.587T3 19V5q0-.825.588-1.412T5 3h14q.825 0 1.413.588T21 5v14q0 .825-.587 1.413T19 21zm3-4V10h2v7zm4 0V7h2v10zm4 0v-4h2v4z"/></svg>`,
  settings: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="m10.125 21l-.35-2.9q-.475-.175-.912-.45t-.813-.6l-2.675 1.125l-1.875-3.25l2.325-1.75q-.05-.275-.075-.55t-.025-.575t.025-.575t.075-.55L3.5 9.125l1.875-3.25L8.05 7q.375-.325.813-.587t.912-.463L10.125 3h3.75l.35 2.95q.475.2.9.463t.8.587l2.7-1.125l1.875 3.25l-2.35 1.75q.05.275.075.55t.025.575t-.025.575t-.075.55l2.35 1.75l-1.875 3.25l-2.7-1.125q-.375.325-.8.6t-.9.45L13.875 21z"/></svg>`,
  star: `<svg viewBox="0 0 24 24" width="14" height="14" fill="#F59E0B"><path d="m12 17.27l-5.18 3.12q-.375.225-.788.188t-.687-.3t-.387-.625t.012-.775L6.35 13l-4.6-3.975q-.325-.275-.375-.662t.125-.738t.5-.55t.75-.175l6-.525L11.1 2.8q.175-.4.525-.6t.75-.2t.75.2t.525.6l2.35 5.575l6 .525q.425.05.75.175t.5.55t.125.738t-.375.662L18.65 13l1.375 5.888q.1.425-.012.775t-.388.625t-.687.3t-.788-.188z"/></svg>`,
  check_circle: `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="m10.6 16.6l7.05-7.05l-1.4-1.4l-5.65 5.65l-2.85-2.85l-1.4 1.4zM12 22q-2.075 0-3.9-.788t-3.175-2.137T2.788 15.9T2 12t.788-3.9t2.137-3.175T8.1 2.788T12 2t3.9.788t3.175 2.137T21.213 8.1T22 12t-.788 3.9t-2.137 3.175t-3.175 2.138T12 22"/></svg>`,
  verified: `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="m8.6 22.5l-1.9-3.2l-3.6-.8l.35-3.7L1 12l2.45-2.8l-.35-3.7l3.6-.8l1.9-3.2L12 2.95l3.4-1.45l1.9 3.2l3.6.8l-.35 3.7L23 12l-2.45 2.8l.35 3.7l-3.6.8l-1.9 3.2L12 21.05zM10.95 15.55L16.6 9.9l-1.4-1.45l-4.25 4.25l-2.15-2.1L7.4 12z"/></svg>`,
  download: `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 16l-5-5l1.4-1.45l2.6 2.6V4h2v8.15l2.6-2.6L17 11zm-6 4q-.825 0-1.412-.587T4 18v-3h2v3h12v-3h2v3q0 .825-.587 1.413T18 20z"/></svg>`,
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
  .script-logo { font-family: 'Georgia', 'Times New Roman', serif; font-style: italic; font-weight: 700; letter-spacing: -0.02em; }
  .maroon-grid {
    background-color: var(--maroon);
    background-image: linear-gradient(rgba(255, 253, 248, 0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 253, 248, 0.14) 1px, transparent 1px);
    background-size: 22px 22px;
  }
  .scallop-bottom { position: relative; }
  .scallop-bottom::after {
    content: ""; position: absolute; left: 0; right: 0; bottom: -14px; height: 15px;
    background-image: radial-gradient(circle at 18px 0px, var(--ivory) 15px, transparent 15.5px);
    background-size: 36px 15px; background-repeat: repeat-x; z-index: 5;
  }
  .m3-pill { display: inline-flex; align-items: center; justify-content: center; gap: 7px; padding: 9px 18px; border-radius: 999px; font-weight: 700; font-size: 13px; border: none; }
  .m3-card { background: var(--cream); border-radius: 22px; border: 1px solid rgba(155, 27, 38, 0.08); box-shadow: 0 5px 20px rgba(45, 27, 25, 0.06); }
  .sticker-yellow { background: var(--yellow); color: var(--espresso); border-radius: 999px; padding: 5px 13px; font-size: 11px; font-weight: 800; display: inline-flex; align-items: center; gap: 5px; box-shadow: 0 3px 10px rgba(45, 27, 25, 0.12); border: 2px solid #FFFDF8; }
`;

const ribbonSvg = `<svg width="24" height="19" viewBox="0 0 26 20" fill="none"><path d="M13 10C9 4 2 3 2 8.5C2 13 8 12 13 10ZM13 10C17 4 24 3 24 8.5C24 13 18 12 13 10Z" fill="#9B1B26"/><path d="M11 11L7 19M15 11L19 19" stroke="#9B1B26" stroke-width="2.4" stroke-linecap="round"/><circle cx="13" cy="10" r="2.6" fill="#7A121C"/></svg>`;

const boxSvg = `<svg width="275" height="205" viewBox="0 0 310 230" fill="none"><defs><pattern id="g1" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M 14 0 L 0 0 0 14" fill="none" stroke="rgba(255,253,248,0.22)" stroke-width="1"/></pattern></defs><ellipse cx="155" cy="206" rx="125" ry="16" fill="rgba(45,27,25,0.24)"/><rect x="42" y="96" width="226" height="102" rx="8" fill="#9B1B26"/><rect x="42" y="96" width="226" height="102" rx="8" fill="url(#g1)"/><text x="155" y="154" text-anchor="middle" fill="#FFFDF8" font-size="13" font-weight="600">Roti Sisir &amp; Marble Cake</text><text x="155" y="172" text-anchor="middle" fill="#FDE992" font-size="11" font-weight="700">SPECIALIST • SURABAYA</text><path d="M34 52 H276 V106 C266 116 252 116 242 106 C232 116 218 116 208 106 C198 116 184 116 174 106 C164 116 150 116 140 106 C130 116 116 116 106 106 C96 116 82 116 72 106 C62 116 44 116 34 106 Z" fill="#FFFDF8" stroke="#E8DEC8" stroke-width="1.5"/><text x="155" y="83" text-anchor="middle" fill="#9B1B26" font-size="25" font-style="italic" font-weight="700" font-family="Georgia, serif">cherish 21</text><text x="195" y="96" text-anchor="middle" fill="#9B1B26" font-size="9" letter-spacing="2">BAKERY</text><path d="M84 52 V198" stroke="#B71C2B" stroke-width="5"/><circle cx="84" cy="52" r="6" fill="#9B1B26"/><path d="M84 52 C68 34 50 42 58 55 C64 62 78 56 84 52 Z" fill="#B71C2B"/><path d="M84 52 C100 34 118 42 110 55 C104 62 90 56 84 52 Z" fill="#B71C2B"/></svg>`;

function customerHeader(activeNav) {
  const navs = ['Beranda', 'Menu', 'Promo', 'Tentang Kami', 'Kontak', 'Cek Pesanan'];
  return `
  <header class="scallop-bottom" style="height:74px;background:var(--ivory);padding:0 48px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid rgba(155,27,38,0.08);">
    <div style="display:flex;align-items:center;gap:10px;">
      ${ribbonSvg}
      <div><span class="script-logo" style="font-size:26px;color:var(--maroon);">cherish 21</span><span style="font-size:10px;font-weight:800;color:var(--maroon);letter-spacing:2px;margin-left:5px;">BAKERY</span></div>
    </div>
    <nav style="display:flex;gap:26px;font-weight:600;font-size:14px;">
      ${navs.map(n => `<span style="${n === activeNav ? 'color:var(--maroon);font-weight:800;' : 'color:var(--espresso);'}">${n}</span>`).join('')}
    </nav>
    <div class="m3-pill" style="background:var(--yellow);color:var(--espresso);">${icons.shopping_bag} Pesan Online</div>
  </header>`;
}

function staffRail(active, roleText = 'Admin / Kasir • Surabaya') {
  const items = [
    { id: 'kasir', icon: icons.point_of_sale, label: 'Kasir POS' },
    { id: 'pesanan', icon: icons.receipt_long, label: 'Manajemen Pesanan', badge: '3' },
    { id: 'produksi', icon: icons.bakery_dining, label: 'Produksi & Dapur' },
    { id: 'pengiriman', icon: icons.local_shipping, label: 'Pengiriman' },
    { id: 'master', icon: icons.inventory, label: 'Produk, Promo & Pelanggan' },
    { id: 'keuangan', icon: icons.analytics, label: 'Laporan Keuangan (Owner)' },
    { id: 'pengaturan', icon: icons.settings, label: 'Pengaturan Toko' },
  ];
  return `
  <aside class="maroon-grid" style="width:248px;height:100%;padding:20px 14px;display:flex;flex-direction:column;justify-content:space-between;color:var(--ivory);flex-shrink:0;">
    <div>
      <div style="background:var(--ivory);color:var(--maroon);padding:12px 14px;border-radius:18px;text-align:center;margin-bottom:14px;box-shadow:0 4px 12px rgba(0,0,0,0.2);">
        <div class="script-logo" style="font-size:22px;line-height:1;">cherish 21</div>
        <div style="font-size:9px;font-weight:800;letter-spacing:2px;margin-top:3px;">STAFF &amp; OWNER PORTAL</div>
      </div>
      <div style="text-align:center;margin-bottom:14px;"><span class="sticker-yellow" style="font-size:10px;padding:4px 10px;">🔒 ${roleText}</span></div>
      <nav style="display:flex;flex-direction:column;gap:5px;">
        ${items.map(it => `
          <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 14px;border-radius:999px;font-weight:700;font-size:12.5px;${it.id === active ? 'background:var(--yellow);color:var(--espresso);box-shadow:0 4px 10px rgba(0,0,0,0.18);' : 'color:rgba(255,253,248,0.9);'}">
            <span style="display:flex;align-items:center;gap:10px;">${it.icon} <span>${it.label}</span></span>
            ${it.badge ? `<span style="background:var(--maroon);color:#FFF;font-size:10px;padding:2px 7px;border-radius:999px;border:1px solid #FFF;">${it.badge}</span>` : ''}
          </div>
        `).join('')}
      </nav>
    </div>
    <div style="background:rgba(255,253,248,0.14);border:1px solid rgba(255,253,248,0.25);padding:10px 12px;border-radius:14px;font-size:11px;display:flex;justify-content:space-between;align-items:center;">
      <span>Status Toko</span>
      <span style="background:#E3F3E6;color:#246A34;padding:2px 8px;border-radius:999px;font-weight:800;">Toko: Buka</span>
    </div>
  </aside>`;
}

function wrap(body) {
  return `<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><style>${baseStyles}</style></head><body>${body}</body></html>`;
}

// 1. Storefront Home (with fixed yellow button contrast + Shopee rating on cards + full nav)
const p1 = wrap(`
  <div style="height:100%;display:flex;flex-direction:column;">
    ${customerHeader('Beranda')}
    <section class="maroon-grid" style="padding:36px 48px;display:grid;grid-template-columns:1.15fr 0.85fr;align-items:center;gap:32px;color:var(--ivory);">
      <div>
        <span class="sticker-yellow" style="margin-bottom:14px;">✨ Rasa Klasik dari Oven • Surabaya Timur</span>
        <h1 style="font-size:44px;line-height:1.1;font-weight:800;margin-bottom:14px;">Roti Sisir Lembut &amp;<br>Marble Cake Hangat</h1>
        <p style="font-size:15px;line-height:1.55;opacity:0.92;max-width:520px;margin-bottom:22px;">
          Dipanggang fresh setiap pagi dengan mentega pilihan. Dikemas cantik dalam box pita Cherish 21 untuk dinikmati sendiri maupun hadiah spesial.
        </p>
        <div style="display:flex;gap:12px;">
          <div class="m3-pill" style="background:var(--yellow);color:var(--espresso);padding:12px 24px;font-size:14px;">${icons.shopping_bag} Pesan Sekarang</div>
          <div class="m3-pill" style="background:transparent;color:var(--ivory);border:1.5px solid rgba(255,253,248,0.8);padding:11px 22px;font-size:14px;">Lihat Box Hampers ${icons.arrow_forward}</div>
        </div>
      </div>
      <div style="display:flex;justify-content:center;position:relative;">
        <div style="background:var(--cream);padding:22px 28px;border-radius:28px;border:3px solid var(--ivory);box-shadow:0 16px 36px rgba(0,0,0,0.28);position:relative;">
          ${boxSvg}
          <span class="sticker-yellow" style="position:absolute;top:-12px;right:-12px;">★ 4.9 Best Seller!</span>
          <span class="sticker-yellow" style="position:absolute;bottom:-10px;left:-12px;background:var(--ivory);color:var(--maroon);border-color:var(--yellow);">Freshly Baked Daily</span>
        </div>
      </div>
    </section>

    <section style="flex:1;padding:24px 48px;background:var(--ivory);">
      <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:16px;">
        <div><span style="font-size:11px;font-weight:800;color:var(--maroon);letter-spacing:1.5px;">SPESIALIS KAMI</span><h2 style="font-size:22px;font-weight:800;">Favorit Pelanggan Hari Ini</h2></div>
        <span style="font-size:13px;font-weight:700;color:var(--maroon);">Lihat Semua Menu →</span>
      </div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:18px;">
        ${[
          { n: 'Roti Sisir Mentega Klasik', p: 'Rp 45.000', tag: 'Best Seller', rate: '4.9', rev: '328', sold: '1.2rb+ terjual', col: '#E8A849' },
          { n: 'Roti Sisir Coklat Meses', p: 'Rp 52.000', tag: 'Fresh Oven', rate: '4.9', rev: '214', sold: '850+ terjual', col: '#8C4A27' },
          { n: 'Marble Cake Jadul', p: 'Rp 85.000', tag: 'Signature', rate: '5.0', rev: '189', sold: '640+ terjual', col: '#7A3E1D' },
          { n: 'Cherish Box Hampers Pita', p: 'Rp 145.000', tag: 'Gift Box', rate: '4.9', rev: '142', sold: '410+ terjual', col: '#9B1B26' },
        ].map(x => `
          <div class="m3-card" style="padding:14px;display:flex;flex-direction:column;justify-content:space-between;">
            <div>
              <div style="height:100px;border-radius:14px;background:${x.col}28;display:flex;align-items:center;justify-content:center;position:relative;margin-bottom:10px;">
                <div style="width:70px;height:46px;border-radius:14px;background:${x.col};"></div>
                <span class="sticker-yellow" style="position:absolute;top:8px;left:8px;font-size:10px;padding:2px 8px;">${x.tag}</span>
              </div>
              <div style="font-weight:700;font-size:14px;">${x.n}</div>
              <div style="display:flex;align-items:center;gap:5px;font-size:11px;color:var(--slate);margin-top:5px;">
                ${icons.star} <strong style="color:var(--espresso);">${x.rate}</strong> <span>(${x.rev} ulasan)</span> <span>• ${x.sold}</span>
              </div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px;">
              <span style="font-weight:800;font-size:15px;color:var(--maroon);">${x.p}</span>
              <div style="width:34px;height:34px;border-radius:10px;background:var(--maroon);color:var(--ivory);display:flex;align-items:center;justify-content:center;">${icons.add}</div>
            </div>
          </div>
        `).join('')}
      </div>
    </section>
  </div>
`);

// 2. Katalog + Shopee Rating & Ulasan Pembeli
const p2 = wrap(`
  <div style="height:100%;display:flex;flex-direction:column;">
    ${customerHeader('Menu')}
    <div style="flex:1;display:grid;grid-template-columns:1.45fr 1fr;gap:26px;padding:26px 48px;">
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <h1 style="font-size:24px;font-weight:800;">Katalog Menu &amp; Rating Pembeli</h1>
          <div style="background:var(--cream);padding:8px 16px;border-radius:999px;font-size:13px;color:var(--slate);display:flex;align-items:center;gap:8px;">${icons.search} Cari menu...</div>
        </div>
        <div style="display:flex;gap:8px;margin-bottom:16px;">
          ${['Semua', 'Roti Sisir', 'Marble Cake', 'Cookies', 'Hampers'].map((c, i) => `
            <span class="m3-pill" style="${i === 1 ? 'background:var(--maroon);color:#FFF;' : 'background:var(--cream);'}padding:7px 15px;font-size:12px;">${c}</span>
          `).join('')}
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;">
          ${[
            { n: 'Roti Sisir Mentega', p: 'Rp 45.000', r: '4.9', u: '328', s: '1.2rb+ terjual' },
            { n: 'Roti Sisir Coklat Meses', p: 'Rp 52.000', r: '4.9', u: '214', s: '850+ terjual' },
            { n: 'Roti Sisir Keju Melted', p: 'Rp 55.000', r: '4.8', u: '176', s: '620+ terjual' },
            { n: 'Marble Cake Jadul', p: 'Rp 85.000', r: '5.0', u: '189', s: '640+ terjual' },
            { n: 'Giant Choco Cookie', p: 'Rp 32.000', r: '4.8', u: '95', s: '390+ terjual' },
            { n: 'Box Hampers Pita', p: 'Rp 145.000', r: '4.9', u: '142', s: '410+ terjual' },
          ].map(item => `
            <div class="m3-card" style="padding:13px;">
              <div style="height:82px;border-radius:12px;background:var(--cream-deep);margin-bottom:8px;"></div>
              <div style="font-weight:700;font-size:13.5px;">${item.n}</div>
              <div style="display:flex;align-items:center;gap:4px;font-size:10.5px;color:var(--slate);margin:4px 0;">
                ${icons.star} <strong style="color:var(--espresso);">${item.r}</strong> (${item.u}) • ${item.s}
              </div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px;">
                <span style="font-weight:800;color:var(--maroon);font-size:14px;">${item.p}</span>
                <span style="background:var(--maroon);color:#FFF;padding:4px 10px;border-radius:999px;font-size:11px;font-weight:700;">+ Tambah</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Panel Penilaian & Ulasan Pembeli Ala Shopee -->
      <div class="m3-card" style="padding:20px;background:var(--ivory);border:2px solid rgba(155,27,38,0.12);display:flex;flex-direction:column;justify-content:space-between;">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <h2 style="font-size:17px;font-weight:800;color:var(--maroon);">Penilaian Pembeli</h2>
            <span class="sticker-yellow">Roti Sisir Mentega</span>
          </div>
          <div style="background:var(--cream);border-radius:18px;padding:14px;display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">
            <div>
              <div style="font-size:28px;font-weight:800;color:var(--maroon);">4.9 <span style="font-size:14px;color:var(--slate);">/ 5.0</span></div>
              <div style="font-size:11px;color:var(--slate);">328 Ulasan • 1.240 Box Terjual</div>
            </div>
            <div style="display:flex;gap:4px;flex-wrap:wrap;max-width:190px;justify-content:flex-end;">
              <span class="m3-pill" style="background:var(--maroon);color:#FFF;padding:4px 10px;font-size:10px;">Semua (328)</span>
              <span class="m3-pill" style="background:var(--ivory);padding:4px 10px;font-size:10px;">5★ (304)</span>
              <span class="m3-pill" style="background:var(--ivory);padding:4px 10px;font-size:10px;">Dengan Foto (92)</span>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${[
              { u: 'Shania S.', r: '★★★★★', txt: 'Roti sisirnya lembuuut banget, butternya berasa klasik! Box pitanya cantik buat hampers.', tag: 'Varian: Mentega Klasik' },
              { u: 'Angela S.', r: '★★★★★', txt: 'Langganan terus kalau ke Surabaya Timur. Masih hangat pas sampai rumah!', tag: 'Varian: Mentega + Keju' },
              { u: 'Kevin T.', r: '★★★★★', txt: 'Packing rapi banget, ada label nama & kartu ucapan. Worth every penny.', tag: 'Varian: Box Hampers' },
            ].map(rv => `
              <div style="background:var(--cream);padding:12px;border-radius:14px;font-size:12px;">
                <div style="display:flex;justify-content:space-between;font-weight:700;margin-bottom:4px;">
                  <span>${rv.u}</span><span style="color:#F59E0B;">${rv.r}</span>
                </div>
                <div style="font-size:10px;color:var(--maroon);font-weight:700;margin-bottom:4px;">${rv.tag}</div>
                <div style="color:var(--espresso);line-height:1.45;">"${rv.txt}"</div>
              </div>
            `).join('')}
          </div>
        </div>
        <div class="m3-pill" style="width:100%;background:var(--maroon);color:#FFF;padding:11px;">Tulis Ulasan Setelah Pesanan Selesai</div>
      </div>
    </div>
  </div>
`);

// 3. Promo, Tentang Kami & Kontak
const p3 = wrap(`
  <div style="height:100%;display:flex;flex-direction:column;">
    ${customerHeader('Promo')}
    <div style="flex:1;padding:26px 48px;display:grid;grid-template-rows:auto 1fr;gap:22px;">
      <div class="maroon-grid" style="border-radius:26px;padding:24px 32px;color:var(--ivory);display:flex;justify-content:space-between;align-items:center;">
        <div>
          <span class="sticker-yellow" style="margin-bottom:10px;">🎉 Promo &amp; Voucher Spesial</span>
          <h1 style="font-size:32px;font-weight:800;">Paket Hemat Box Pita Cherish 21</h1>
          <p style="font-size:14px;opacity:0.9;margin-top:4px;">Gunakan kode voucher di keranjang saat checkout online.</p>
        </div>
        <div style="display:flex;gap:14px;">
          <div style="background:var(--ivory);color:var(--espresso);padding:14px 18px;border-radius:18px;border:2px dashed var(--maroon);">
            <div style="font-size:11px;font-weight:800;color:var(--maroon);">KODE: CHERISH10</div>
            <div style="font-weight:800;font-size:16px;">Diskon 10%</div>
            <div style="font-size:11px;color:var(--slate);">Min. belanja Rp 150rb</div>
          </div>
          <div style="background:var(--yellow);color:var(--espresso);padding:14px 18px;border-radius:18px;border:2px dashed var(--maroon);">
            <div style="font-size:11px;font-weight:800;color:var(--maroon);">KODE: HAMPERSFREE</div>
            <div style="font-weight:800;font-size:16px;">Gratis Kartu &amp; Pita</div>
            <div style="font-size:11px;">Setiap pembelian Box Hampers</div>
          </div>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;">
        <div class="m3-card" style="padding:24px;display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <span style="font-size:11px;font-weight:800;color:var(--maroon);letter-spacing:1.5px;">TENTANG KAMI</span>
            <h2 style="font-size:24px;font-weight:800;margin:6px 0 10px;">Rasa Klasik dari Oven Surabaya Timur</h2>
            <p style="font-size:14px;line-height:1.65;color:var(--slate);">
              <strong>Cherish 21 Bakery</strong> berawal dari resep roti sisir dan marble cake keluarga yang dipanggang fresh setiap pagi. Kami percaya setiap box pita merah-ivory kami membawa kehangatan untuk momen spesial keluarga Anda.
            </p>
          </div>
          <div style="display:flex;gap:12px;margin-top:16px;">
            <span class="sticker-yellow">100% Butter Pilihan</span>
            <span class="sticker-yellow">Tanpa Pengawet</span>
            <span class="sticker-yellow">Halal &amp; Higienis</span>
          </div>
        </div>

        <div class="m3-card" style="padding:24px;display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <span style="font-size:11px;font-weight:800;color:var(--maroon);letter-spacing:1.5px;">KONTAK &amp; LOKASI TOKO</span>
            <h2 style="font-size:24px;font-weight:800;margin:6px 0 12px;">Kunjungi Dapur Kami</h2>
            <div style="font-size:14px;line-height:1.8;color:var(--espresso);">
              <div>📍 <strong>Alamat:</strong> Surabaya Timur, Jawa Timur</div>
              <div>🕒 <strong>Jam Buka:</strong> Setiap Hari • 08:00 – 19:00 WIB</div>
              <div>📱 <strong>WhatsApp:</strong> 0819-0407-0098</div>
              <div>📸 <strong>Instagram:</strong> @cherish21bakery</div>
            </div>
          </div>
          <div class="m3-pill" style="background:var(--maroon);color:var(--ivory);width:fit-content;padding:10px 20px;">Chat WhatsApp Admin</div>
        </div>
      </div>
    </div>
  </div>
`);

// 4. Kasir POS + 2 Bill
const p4 = wrap(`
  <div style="height:100%;display:flex;">
    ${staffRail('kasir')}
    <main style="flex:1;padding:24px;display:grid;grid-template-columns:1.25fr 1fr;gap:20px;">
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
          <div><h1 style="font-size:22px;font-weight:800;">Kasir Toko (POS)</h1><div style="font-size:12px;color:var(--slate);">Input pesanan walk-in &amp; cetak 2 bill otomatis</div></div>
          <span class="sticker-yellow">🚶 Pelanggan Offline / Walk-in</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;">
          ${['Roti Sisir Mentega • Rp 45.000', 'Roti Sisir Keju • Rp 55.000', 'Roti Sisir Coklat • Rp 52.000', 'Marble Cake • Rp 85.000', 'Giant Cookie • Rp 32.000', 'Box Hampers • Rp 145.000'].map(t => {
            const [n, pr] = t.split(' • ');
            return `<div class="m3-card" style="padding:14px;"><div style="height:60px;border-radius:12px;background:var(--cream-deep);margin-bottom:8px;"></div><div style="font-weight:700;font-size:13px;">${n}</div><div style="font-weight:800;color:var(--maroon);font-size:13px;margin-top:3px;">${pr}</div></div>`;
          }).join('')}
        </div>
      </div>
      <div class="m3-card" style="padding:20px;display:flex;flex-direction:column;justify-content:space-between;border:2px solid rgba(155,27,38,0.18);">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;"><span style="font-weight:800;color:var(--maroon);font-size:16px;">Preview Cetak 2 Bill Otomatis</span><span class="sticker-yellow">#CH-2046</span></div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
            <div style="background:#FFF;border:1.5px dashed #AAA;border-radius:12px;padding:12px;font-family:Consolas,monospace;font-size:11px;">
              <div style="background:var(--yellow);padding:5px;border-radius:6px;font-weight:800;text-align:center;font-family:Segoe UI,sans-serif;margin-bottom:8px;">1. TIKET DAPUR</div>
              <div><strong>#CH-2046</strong> • OFFLINE</div>
              <div style="border-y:1px dashed #CCC;margin:6px 0;padding:6px 0;"><strong>2x</strong> Roti Sisir Keju<br><strong>1x</strong> Marble Cake</div>
              <div style="background:var(--maroon-soft);color:var(--maroon);padding:5px;border-radius:5px;font-weight:700;">Note: Potong 8</div>
            </div>
            <div style="background:#FFF;border:1.5px solid var(--maroon);border-radius:12px;overflow:hidden;font-size:11px;display:flex;flex-direction:column;justify-content:space-between;">
              <div>
                <div style="padding:8px;text-align:center;border-bottom:2px dotted var(--maroon);"><div class="script-logo" style="font-size:16px;color:var(--maroon);">cherish 21</div><div style="font-size:8px;font-weight:800;color:var(--maroon);">2. LABEL PAKET CUSTOMER</div></div>
                <div style="padding:8px 10px;"><strong>Kak Shania</strong><br><span style="color:var(--slate);font-size:10px;">Ambil Toko</span><div style="margin-top:6px;font-size:10px;">☑ 2x Roti Sisir Keju<br>☑ 1x Marble Cake</div></div>
              </div>
              <div class="maroon-grid" style="color:#FFF;text-align:center;font-size:9px;padding:4px;font-weight:700;">@cherish21bakery</div>
            </div>
          </div>
        </div>
        <div class="m3-pill" style="width:100%;background:var(--maroon);color:#FFF;padding:12px;">${icons.print} Bayar &amp; Cetak 2 Bill (Dapur + Paket)</div>
      </div>
    </main>
  </div>
`);

// 5. Manajemen Pesanan & Verifikasi Pembayaran
const p5 = wrap(`
  <div style="height:100%;display:flex;">
    ${staffRail('pesanan')}
    <main style="flex:1;padding:24px;display:flex;flex-direction:column;gap:16px;">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <div><h1 style="font-size:22px;font-weight:800;">Manajemen Pesanan &amp; Verifikasi Pembayaran</h1><div style="font-size:12px;color:var(--slate);">Kelola seluruh pesanan Online Web &amp; Kasir Toko</div></div>
        <div style="display:flex;gap:10px;"><span class="sticker-yellow">⏳ 3 Perlu Verifikasi Bayar</span><span class="m3-pill" style="background:var(--maroon);color:#FFF;">+ Buat Pesanan</span></div>
      </div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px;">
        ${[
          { l: 'Total Pesanan', v: '248' },
          { l: 'Perlu Verifikasi Bayar', v: '3', hl: true },
          { l: 'Dalam Proses / Kirim', v: '14' },
          { l: 'Selesai Hari Ini', v: '22' },
        ].map(k => `<div class="m3-card" style="padding:14px;${k.hl ? 'background:var(--yellow);' : ''}"><div style="font-size:11px;font-weight:700;color:var(--slate);">${k.l}</div><div style="font-size:24px;font-weight:800;color:var(--maroon);margin-top:4px;">${k.v}</div></div>`).join('')}
      </div>
      <div class="m3-card" style="padding:16px;flex:1;">
        <div style="display:flex;gap:10px;margin-bottom:14px;">
          <div style="background:var(--ivory);padding:8px 14px;border-radius:999px;font-size:12px;color:var(--slate);flex:1;display:flex;align-items:center;gap:6px;">${icons.search} Cari ID pesanan, nama pelanggan...</div>
          <span class="m3-pill" style="background:var(--maroon);color:#FFF;padding:7px 14px;font-size:12px;">Semua</span>
          <span class="m3-pill" style="background:var(--ivory);padding:7px 14px;font-size:12px;">Perlu Verifikasi</span>
          <span class="m3-pill" style="background:var(--ivory);padding:7px 14px;font-size:12px;">Siap Kirim</span>
        </div>
        <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
          <tr style="text-align:left;color:var(--slate);border-bottom:1px solid rgba(0,0,0,0.08);">
            <th style="padding:8px 0;">ID</th><th>Pelanggan &amp; Sumber</th><th>Detail Item</th><th>Pembayaran</th><th>Total</th><th style="text-align:right;">Aksi</th>
          </tr>
          ${[
            { id: '#CH-2048', c: 'Rina Aulia • Online Web', it: '2x Roti Sisir, 1x Marble Cake', pay: 'Menunggu Verifikasi (BCA)', tot: 'Rp 175.000', act: 'Verifikasi Bayar' },
            { id: '#CH-2047', c: 'Walk-in #4 • Kasir Toko', it: '2x Roti Sisir Keju, 1x Cookie', pay: 'Terverifikasi (Cash)', tot: 'Rp 142.000', act: 'Cetak 2 Bill' },
            { id: '#CH-2045', c: 'Budi Santoso • Online Web', it: '3x Roti Sisir Coklat Meses', pay: 'Terverifikasi (QRIS)', tot: 'Rp 156.000', act: 'Cetak 2 Bill' },
            { id: '#CH-2044', c: 'Kak Shania • Online Web', it: '2x Cherish Box Hampers Pita', pay: 'Terverifikasi (QRIS)', tot: 'Rp 290.000', act: 'Cetak 2 Bill' },
          ].map(r => `
            <tr style="border-bottom:1px solid rgba(0,0,0,0.05);">
              <td style="padding:11px 0;font-weight:800;color:var(--maroon);">${r.id}</td>
              <td style="font-weight:600;">${r.c}</td>
              <td style="color:var(--slate);">${r.it}</td>
              <td><span style="padding:3px 10px;border-radius:999px;font-size:11px;font-weight:700;${r.pay.includes('Menunggu') ? 'background:var(--yellow);' : 'background:#E3F3E6;color:#246A34;'}">${r.pay}</span></td>
              <td style="font-weight:800;">${r.tot}</td>
              <td style="text-align:right;"><span class="m3-pill" style="background:var(--maroon);color:#FFF;padding:5px 12px;font-size:11px;">${r.act}</span></td>
            </tr>
          `).join('')}
        </table>
      </div>
    </main>
  </div>
`);

// 6. Produksi & Antrian Dapur
const p6 = wrap(`
  <div style="height:100%;display:flex;">
    ${staffRail('produksi')}
    <main style="flex:1;padding:24px;display:flex;flex-direction:column;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;">
        <div><h1 style="font-size:22px;font-weight:800;">Produksi &amp; Antrian Dapur</h1><div style="font-size:12px;color:var(--slate);">Admin/Kasir memantau proses baking hingga packing box pita</div></div>
        <span class="sticker-yellow">🔥 12 Pesanan Aktif</span>
      </div>
      <div style="flex:1;display:grid;grid-template-columns:repeat(4,1fr);gap:14px;">
        ${[
          { t: 'Pesanan Masuk (3)', bg: 'var(--maroon-soft)', c: [{ id: '#CH-2048', src: 'Online Web', n: 'Rina Aulia', it: '2x Roti Sisir, 1x Marble', b: 'Proses & Print Dapur' }] },
          { t: 'Diproses / Oven (2)', bg: 'var(--cream)', c: [{ id: '#CH-2045', src: 'Online Web', n: 'Budi Santoso', it: '3x Roti Sisir Coklat', b: 'Lanjut Packing' }] },
          { t: 'Siap Packing Box (2)', bg: 'var(--cream)', c: [{ id: '#CH-2044', src: 'Online Web', n: 'Kak Shania', it: '2x Box Hampers Pita', b: 'Print Label Paket', pr: true }] },
          { t: 'Selesai (5)', bg: '#EEF6EE', c: [{ id: '#CH-2041', src: 'Online Web', n: 'Dewi Lestari', it: '1x Marble Cake Jadul', done: true }] },
        ].map(col => `
          <div style="background:${col.bg};border-radius:20px;padding:12px;display:flex;flex-direction:column;gap:10px;">
            <div style="font-weight:800;font-size:13px;">${col.t}</div>
            ${col.c.map(x => `
              <div style="background:var(--ivory);border-radius:14px;padding:12px;box-shadow:0 3px 10px rgba(0,0,0,0.05);">
                <div style="display:flex;justify-content:space-between;margin-bottom:6px;"><span style="font-weight:800;font-size:12px;color:var(--maroon);">${x.id}</span><span style="font-size:10px;font-weight:700;background:var(--maroon);color:#FFF;padding:2px 8px;border-radius:999px;">${x.src}</span></div>
                <div style="font-weight:700;font-size:13px;">${x.n}</div>
                <div style="font-size:11px;color:var(--slate);margin:4px 0 10px;">${x.it}</div>
                ${x.done ? `<span style="color:#246A34;font-weight:700;font-size:11px;">✓ Selesai</span>` : `<div class="m3-pill" style="width:100%;background:${x.pr ? 'var(--maroon)' : 'var(--yellow)'};color:${x.pr ? '#FFF' : 'var(--espresso)'};padding:7px;font-size:11px;">${x.b}</div>`}
              </div>
            `).join('')}
          </div>
        `).join('')}
      </div>
    </main>
  </div>
`);

// 7. Pengiriman & Ambil Toko
const p7 = wrap(`
  <div style="height:100%;display:flex;">
    ${staffRail('pengiriman')}
    <main style="flex:1;padding:24px;display:flex;flex-direction:column;gap:16px;">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <div><h1 style="font-size:22px;font-weight:800;">Konfirmasi Pengiriman &amp; Ambil Toko</h1><div style="font-size:12px;color:var(--slate);">Input kurir GoSend/GrabExpress atau konfirmasi pickup pelanggan</div></div>
        <span class="sticker-yellow">🛵 4 Paket Siap Kirim</span>
      </div>
      <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:16px;">
        ${[
          { id: '#CH-2044', n: 'Kak Shania', type: 'Kurir Instan', addr: 'Kertajaya Indah, Surabaya Timur', st: 'Sedang Dikirim', note: 'GoSend Instant - Pak Slamet (L 1234 AB)' },
          { id: '#CH-2045', n: 'Budi Santoso', type: 'Ambil di Toko', addr: 'Jadwal Pickup: Hari Ini 14:30 WIB', st: 'Siap Diambil', note: 'Sudah ditempel label paket di meja kasir' },
          { id: '#CH-2048', n: 'Rina Aulia', type: 'Kurir Instan', addr: 'Pakuwon City, Surabaya Timur', st: 'Menunggu Packing', note: 'Input nama driver / resi...' },
          { id: '#CH-2041', n: 'Dewi Lestari', type: 'Ambil di Toko', addr: 'Selesai diambil 13:10 WIB', st: 'Selesai', note: 'Diterima langsung oleh pelanggan' },
        ].map(d => `
          <div class="m3-card" style="padding:18px;display:flex;flex-direction:column;gap:10px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-weight:800;color:var(--maroon);">${d.id} • ${d.n}</span>
              <span class="sticker-yellow" style="font-size:10px;">${d.st}</span>
            </div>
            <div style="font-size:12px;color:var(--slate);"><strong>${d.type}</strong> — ${d.addr}</div>
            <div style="background:var(--ivory);padding:9px 12px;border-radius:12px;font-size:12px;border:1px solid rgba(155,27,38,0.1);">${d.note}</div>
            <div style="display:flex;gap:8px;">
              <span class="m3-pill" style="background:var(--yellow);color:var(--espresso);padding:7px 14px;font-size:11px;flex:1;">Konfirmasi Kirim / Siap Ambil</span>
              <span class="m3-pill" style="background:var(--maroon);color:#FFF;padding:7px 14px;font-size:11px;">${icons.print} Label</span>
            </div>
          </div>
        `).join('')}
      </div>
    </main>
  </div>
`);

// 8. Master Data: Produk & Katalog, Promo & Voucher, Pelanggan
const p8 = wrap(`
  <div style="height:100%;display:flex;">
    ${staffRail('master')}
    <main style="flex:1;padding:24px;display:flex;flex-direction:column;gap:16px;">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <div><h1 style="font-size:22px;font-weight:800;">Master Data (Produk, Promo &amp; Pelanggan)</h1><div style="font-size:12px;color:var(--slate);">Kelola katalog menu, stok oven harian, voucher promo, &amp; pelanggan loyal</div></div>
        <span class="m3-pill" style="background:var(--maroon);color:#FFF;">+ Tambah Produk</span>
      </div>
      <div style="display:flex;gap:10px;">
        <span class="m3-pill" style="background:var(--maroon);color:#FFF;font-size:12px;">Master Produk &amp; Katalog</span>
        <span class="m3-pill" style="background:var(--cream);font-size:12px;">Promo &amp; Voucher</span>
        <span class="m3-pill" style="background:var(--cream);font-size:12px;">Data Pelanggan Loyal</span>
      </div>
      <div class="m3-card" style="padding:16px;flex:1;">
        <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
          <tr style="text-align:left;color:var(--slate);border-bottom:1px solid rgba(0,0,0,0.08);">
            <th style="padding:8px 0;">Produk</th><th>Kategori</th><th>Harga</th><th>Stok Harian</th><th>Rating &amp; Terjual</th><th>Status</th>
          </tr>
          ${[
            { n: 'Roti Sisir Mentega Klasik', c: 'Roti Sisir', p: 'Rp 45.000', st: '24 box', r: '★ 4.9 (1.2rb+)', on: true },
            { n: 'Roti Sisir Coklat Meses', c: 'Roti Sisir', p: 'Rp 52.000', st: '18 box', r: '★ 4.9 (850+)', on: true },
            { n: 'Marble Cake Jadul', c: 'Marble Cake', p: 'Rp 85.000', st: '12 box', r: '★ 5.0 (640+)', on: true },
            { n: 'Giant Choco Cookie', c: 'Cookies', p: 'Rp 32.000', st: '30 pcs', r: '★ 4.8 (390+)', on: true },
            { n: 'Cherish Box Hampers Pita', c: 'Hampers', p: 'Rp 145.000', st: '15 box', r: '★ 4.9 (410+)', on: true },
          ].map(m => `
            <tr style="border-bottom:1px solid rgba(0,0,0,0.05);">
              <td style="padding:11px 0;font-weight:700;">${m.n}</td>
              <td><span class="sticker-yellow" style="font-size:10px;padding:2px 8px;">${m.c}</span></td>
              <td style="font-weight:800;color:var(--maroon);">${m.p}</td>
              <td>${m.st}</td>
              <td>${m.r}</td>
              <td><span style="background:#E3F3E6;color:#246A34;padding:3px 10px;border-radius:999px;font-size:11px;font-weight:700;">Aktif</span></td>
            </tr>
          `).join('')}
        </table>
      </div>
    </main>
  </div>
`);

// 9. Laporan Keuangan & Pengaturan (Owner)
const p9 = wrap(`
  <div style="height:100%;display:flex;">
    ${staffRail('keuangan', 'Owner Cherish 21')}
    <main style="flex:1;padding:24px;display:flex;flex-direction:column;gap:16px;">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <div><h1 style="font-size:22px;font-weight:800;">Laporan Pemasukan, Pengeluaran &amp; Pengaturan (Owner)</h1><div style="font-size:12px;color:var(--slate);">Hanya dapat diakses oleh Owner Cherish 21</div></div>
        <div style="display:flex;gap:8px;"><span class="sticker-yellow">📅 Nov 2026</span><span class="m3-pill" style="background:var(--maroon);color:#FFF;">${icons.download} Export</span></div>
      </div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;">
        <div class="m3-card" style="padding:16px;"><div style="font-size:11px;font-weight:700;color:var(--slate);">Total Pemasukan</div><div style="font-size:22px;font-weight:800;color:var(--maroon);margin-top:4px;">Rp 48.750.000</div></div>
        <div class="m3-card" style="padding:16px;"><div style="font-size:11px;font-weight:700;color:var(--slate);">Total Pengeluaran</div><div style="font-size:11px;color:var(--slate);"></div><div style="font-size:22px;font-weight:800;margin-top:4px;">Rp 19.200.000</div></div>
        <div style="background:var(--yellow);border-radius:22px;padding:16px;"><div style="font-size:11px;font-weight:700;">Laba Bersih (Profit)</div><div style="font-size:22px;font-weight:800;color:var(--maroon);margin-top:4px;">Rp 29.550.000</div></div>
      </div>
      <div style="display:grid;grid-template-columns:1.4fr 1fr;gap:16px;flex:1;">
        <div class="m3-card" style="padding:18px;">
          <div style="font-weight:800;font-size:14px;margin-bottom:10px;">Pemasukan vs Pengeluaran Harian</div>
          <svg width="100%" height="140" viewBox="0 0 500 140">
            ${[110, 90, 122, 108, 130, 136, 120].map((v, i) => `
              <rect x="${20 + i * 68}" y="${120 - v}" width="20" height="${v}" rx="5" fill="#9B1B26"/>
              <rect x="${44 + i * 68}" y="${120 - Math.round(v * 0.4)}" width="20" height="${Math.round(v * 0.4)}" rx="5" fill="#FDE992"/>
            `).join('')}
          </svg>
        </div>
        <div class="m3-card" style="padding:18px;display:flex;flex-direction:column;justify-content:space-between;">
          <div style="font-weight:800;font-size:14px;">Pengaturan Toko &amp; Akses</div>
          <div style="font-size:12px;display:flex;flex-direction:column;gap:8px;">
            <div style="display:flex;justify-content:space-between;background:var(--ivory);padding:8px 12px;border-radius:10px;"><span>PIN Admin / Kasir</span><strong>1234</strong></div>
            <div style="display:flex;justify-content:space-between;background:var(--ivory);padding:8px 12px;border-radius:10px;"><span>PIN Owner</span><strong>2121</strong></div>
            <div style="display:flex;justify-content:space-between;background:var(--ivory);padding:8px 12px;border-radius:10px;"><span>Printer Thermal 58/80mm</span><strong style="color:#246A34;">Aktif ✓</strong></div>
          </div>
        </div>
      </div>
    </main>
  </div>
`);

const pages = [
  ['01-storefront-home-v3', p1],
  ['02-katalog-rating-ulasan-v3', p2],
  ['03-promo-tentang-kontak-v3', p3],
  ['04-kasir-pos-bill-v3', p4],
  ['05-manajemen-pesanan-v3', p5],
  ['06-produksi-antrian-dapur-v3', p6],
  ['07-pengiriman-kurir-v3', p7],
  ['08-master-produk-promo-pelanggan-v3', p8],
  ['09-laporan-keuangan-pengaturan-v3', p9],
];

for (const [name, content] of pages) {
  const htmlPath = path.join(htmlDir, `${name}.html`);
  const pngPath = path.join(outDir, `${name}.png`);
  fs.writeFileSync(htmlPath, content, 'utf8');
  execFileSync(chromePath, [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    '--user-data-dir=c:/xampp/htdocs/Mockup-Cherish/mockups-v3/.chrome-tmp',
    '--window-size=1440,900',
    '--hide-scrollbars',
    `--screenshot=${pngPath}`,
    `file:///${htmlPath}`,
  ]);
  console.log('Generated:', pngPath);
}
