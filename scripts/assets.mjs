// Genera favicon, apple-touch-icon y las imágenes Open Graph (ES/EN)
// a partir de la misma matriz de puntos del retrato. Uso: node scripts/assets.mjs
import sharp from 'sharp';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

mkdirSync('public', { recursive: true });
const BG = '#0b0b0a', BONE = '#eceae4', AC = '#f2683c', T3 = '#8a8880';

// Monograma W 5×5
const filas = ['10001', '10001', '10101', '10101', '01010'];
const marca = (size, pad, bg = true) => {
  const s = (size - pad * 2) / 5;
  let c = '';
  filas.forEach((f, y) => [...f].forEach((v, x) => { if (v === '1') c += `<circle cx="${pad + s * (x + 0.5)}" cy="${pad + s * (y + 0.5)}" r="${s * 0.38}" fill="${BONE}"/>`; }));
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">${bg ? `<rect width="${size}" height="${size}" rx="${size * 0.22}" fill="${BG}"/>` : ''}${c}</svg>`;
};
writeFileSync('public/favicon.svg', marca(64, 12));
await sharp(Buffer.from(marca(64, 12))).png().toFile('public/favicon.png');
await sharp(Buffer.from(marca(180, 34))).png().toFile('public/apple-touch-icon.png');
await sharp(Buffer.from(marca(512, 96))).png().toFile('public/icon-512.png');

// OG 1200×630: retrato de puntos a la derecha, nombre y claim a la izquierda.
const { cols, rows, cells } = JSON.parse(readFileSync('src/data/retrato.json', 'utf8'));
const vals = cells.split(',').map(Number);
const og = (lang) => {
  const size = 540, step = size / cols, ox = 620, oy = 45;   // el círculo cabe entero en 1200×630
  let dots = '';
  vals.forEach((v, i) => {
    if (!v) return;
    const r = step * 0.5 * Math.pow(v / 100, 0.85);
    if (r < 0.4) return;
    dots += `<circle cx="${(ox + (i % cols + 0.5) * step).toFixed(1)}" cy="${(oy + (Math.floor(i / cols) + 0.5) * step).toFixed(1)}" r="${r.toFixed(2)}"/>`;
  });
  const claim = lang === 'es'
    ? ['Construyo aplicaciones web y', 'agentes de IA, desde la interfaz', 'hasta la nube.']
    : ['I build web applications and', 'AI agents, from the interface', 'to the cloud.'];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="${BG}"/>
  <g fill="${BONE}" opacity="0.92">${dots}</g>
  <g font-family="Segoe UI, Helvetica, Arial, sans-serif">
    <text x="72" y="96" fill="${T3}" font-size="20" letter-spacing="2">SAN SALVADOR · 13.6929° N</text>
    <text x="68" y="250" fill="${BONE}" font-size="112" font-weight="500" letter-spacing="-5">Walter</text>
    <text x="68" y="360" fill="${BONE}" font-size="112" font-weight="300" font-style="italic" letter-spacing="-4">Mejía</text>
    ${claim.map((l, k) => `<text x="72" y="${450 + k * 38}" fill="${BONE}" font-size="30" opacity="0.86">${l}</text>`).join('')}
    <circle cx="80" cy="575" r="6" fill="${AC}"/>
    <text x="98" y="582" fill="${T3}" font-size="20" letter-spacing="2">AI FULL STACK ENGINEER</text>
  </g></svg>`;
};
// Fondo de puntos sin texto: el texto lo pone scripts/og.html con las fuentes reales del sitio
// (capturado con Edge headless; ver README). Las versiones con texto de sistema quedan como respaldo.
const soloPuntos = og('es').replace(/<g font-family[\s\S]*?<\/g>/, '');
await sharp(Buffer.from(soloPuntos)).png().toFile('_fuente/og-puntos.png');
await sharp(Buffer.from(og('es'))).png().toFile('_fuente/og-respaldo.png');
await sharp(Buffer.from(og('en'))).png().toFile('_fuente/og-en-respaldo.png');

writeFileSync('public/site.webmanifest', JSON.stringify({
  name: 'Walter Mejía — AI Full Stack Engineer', short_name: 'Walter Mejía', start_url: '/', display: 'browser',
  background_color: BG, theme_color: BG,
  icons: [{ src: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }],
}, null, 2));
// PENDIENTE: dominio provisional.
writeFileSync('public/robots.txt', 'User-agent: *\nAllow: /\n\nSitemap: https://walter-mejia.pages.dev/sitemap-index.xml\n');
console.log('recursos generados');
