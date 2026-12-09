// Convierte la foto en una matriz de intensidades para el retrato de puntos.
// La foto original NO se publica: solo viaja la matriz (src/data/retrato.json).
// Uso: node scripts/retrato.mjs [tolerancia]
import sharp from 'sharp';
import { writeFileSync, mkdirSync } from 'node:fs';

const SRC = '_fuente/foto-800.jpg';
const COLS = 100;            // densidad horizontal de la matriz
const TOL = Number(process.argv[2] ?? 26);

const img = sharp(SRC);
const { width: W, height: H } = await img.metadata();
const { data } = await img.removeAlpha().raw().toBuffer({ resolveWithObject: true });

const px = (x, y) => { const i = (y * W + x) * 3; return [data[i], data[i + 1], data[i + 2]]; };

// Color de fondo: promedio de las esquinas superiores.
let bg = [0, 0, 0], n = 0;
for (let y = 0; y < 24; y++) for (const x0 of [0, W - 24]) for (let x = x0; x < x0 + 24; x++) {
  const p = px(x, y); bg[0] += p[0]; bg[1] += p[1]; bg[2] += p[2]; n++;
}
bg = bg.map(v => v / n);

const dist = ([r, g, b]) => Math.hypot(r - bg[0], g - bg[1], b - bg[2]);
// El fondo es azulado; la camisa es blanca neutra. Exigimos tono frío para "comer" fondo.
const isBgLike = (p) => {
  const [r, g, b] = p; const l = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return (b - r) > TOL * 0.7 && l > 110 || dist(p) < TOL * 0.6;
};

// Relleno desde arriba, izquierda y derecha (abajo está la camisa).
const mask = new Uint8Array(W * H); // 1 = fondo
const stack = [];
for (let x = 0; x < W; x++) stack.push([x, 0]);
for (let y = 0; y < H; y++) { stack.push([0, y]); stack.push([W - 1, y]); }
while (stack.length) {
  const [x, y] = stack.pop();
  if (x < 0 || y < 0 || x >= W || y >= H) continue;
  const k = y * W + x;
  if (mask[k] || !isBgLike(px(x, y))) continue;
  mask[k] = 1;
  stack.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
}

const ROWS = Math.round(COLS * H / W);
const cw = W / COLS, ch = H / ROWS;
const lum = [], cov = [];
for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
  let s = 0, m = 0, t = 0;
  for (let y = Math.floor(r * ch); y < Math.floor((r + 1) * ch); y++)
    for (let x = Math.floor(c * cw); x < Math.floor((c + 1) * cw); x++) {
      t++;
      if (mask[y * W + x]) continue;
      const [R, G, B] = px(x, y);
      s += 0.2126 * R + 0.7152 * G + 0.0722 * B; m++;
    }
  cov.push(t ? m / t : 0);
  lum.push(m ? s / m / 255 : 0);
}

// Ecualización de histograma solo dentro del sujeto, para que el pelo no desaparezca.
const subj = lum.filter((_, i) => cov[i] > 0.5).sort((a, b) => a - b);
const rank = v => { let lo = 0, hi = subj.length; while (lo < hi) { const mid = (lo + hi) >> 1; subj[mid] < v ? lo = mid + 1 : hi = mid; } return lo / subj.length; };

// El retrato va dentro de un círculo: el sujeto con su luz real y el fondo como trama
// tenue y pareja. La máscara se suaviza (caja 5x5) para que no haya contorno recortado.
const soft = new Float32Array(COLS * ROWS);
for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
  let s = 0, k = 0;
  for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
    const rr = r + dy, cc = c + dx;
    if (rr < 0 || cc < 0 || rr >= ROWS || cc >= COLS) continue;
    s += cov[rr * COLS + cc]; k++;
  }
  soft[r * COLS + c] = s / k;
}

// Círculo completo dentro de la matriz (2 celdas de margen) y borde que se apaga parejo.
const R = Math.min(COLS, ROWS) / 2 - 2, cx = (COLS - 1) / 2, cy = (ROWS - 1) / 2;
const FONDO = 0.13, PISO = 0.12;   // el piso evita huecos donde la ropa es oscura

const cells = lum.map((v, i) => {
  const r = Math.floor(i / COLS), c = i % COLS;
  const e = Math.hypot(c - cx, r - cy) / R;
  if (e > 1) return 0;
  const mix = 0.5 * rank(v) + 0.5 * Math.pow(v, 1.3);   // conserva volumen y contraste real
  const sujeto = 0.1 + 0.9 * Math.pow(mix, 1.35);        // curva más contrastada: ojos y boca legibles
  let val = Math.max(PISO, FONDO + (sujeto - FONDO) * Math.pow(soft[i], 1.5));
  val *= Math.min(1, (1 - e) / 0.2);                     // borde del círculo
  if (val < 0.02) return 0;
  return Math.round(Math.max(0.03, val) * 99) + 1;       // 1..100, 0 = vacío
});

mkdirSync('src/data', { recursive: true });
writeFileSync('src/data/retrato.json', JSON.stringify({ cols: COLS, rows: ROWS, cells: cells.join(',') }));

// Vista previa para revisión humana (no se publica).
const S = 6, pw = COLS * S, ph = ROWS * S;
const prev = Buffer.alloc(pw * ph * 3, 10);
cells.forEach((v, i) => {
  if (!v) return;
  const cx = (i % COLS) * S + S / 2, cy = Math.floor(i / COLS) * S + S / 2, rad = (v / 100) * (S / 2);
  for (let y = Math.floor(cy - S / 2); y < cy + S / 2; y++) for (let x = Math.floor(cx - S / 2); x < cx + S / 2; x++)
    if ((x - cx) ** 2 + (y - cy) ** 2 <= rad * rad) { const k = (y * pw + x) * 3; prev[k] = prev[k + 1] = prev[k + 2] = 225; }
});
await sharp(prev, { raw: { width: pw, height: ph, channels: 3 } }).png().toFile('_fuente/retrato-preview.png');
console.log(`matriz ${COLS}x${ROWS}, fondo≈${bg.map(v => v | 0)}, sujeto=${cells.filter(Boolean).length} celdas, tol=${TOL}`);
