// Una sola pieza: el retrato del hero se convierte, con el scroll, en el diagrama
// del orquestador laboral. Los 3,707 puntos son los mismos de principio a fin.
//  · entrada: los puntos llegan desde una nube y forman la cara (al cargar)
//  · mover:   el cuadro de dibujo viaja del sitio del retrato al centro (setMover)
//  · morph:   la cara se reorganiza en el sistema (set)
//  · firma:   el abogado toma el acento y deja un sello (firma)
import datos from '../data/retrato.json';

const BONE = '236,234,228';
const ACCENT = '242,104,60';

type Nodo = { x: number; y: number; r: number; humano?: boolean };
const centro: Nodo = { x: 0.5, y: 0.5, r: 0.085 };
const humano: Nodo = { x: 0.5, y: 0.13, r: 0.055, humano: true };
const agentes: Nodo[] = [
  { x: 0.12, y: 0.46, r: 0.05 },   // receptor
  { x: 0.2, y: 0.75, r: 0.045 },   // demanda
  { x: 0.4, y: 0.84, r: 0.045 },   // corrección
  { x: 0.62, y: 0.84, r: 0.045 },  // apelación
  { x: 0.82, y: 0.72, r: 0.045 },  // estado
];

type Caja = { x: number; y: number; s: number };

export function crearMorph(canvas: HTMLCanvasElement, anclaA: HTMLElement, anclaB: HTMLElement, reduced: boolean) {
  const ctx = canvas.getContext('2d')!;
  const { cols, rows } = datos;
  const vals = datos.cells.split(',').map(Number);
  const cara: { x: number; y: number; r: number }[] = [];
  vals.forEach((v, i) => { if (v > 0) cara.push({ x: (i % cols + 0.5) / cols, y: (Math.floor(i / cols) + 0.5) / rows, r: Math.pow(v / 100, 0.85) }); });
  const N = cara.length;

  // Destinos: discos para los nodos, líneas punteadas para los enlaces y una retícula tenue de fondo.
  const destinos: { x: number; y: number; h: boolean; enlace: boolean }[] = [];
  const disco = (n: Nodo, paso: number) => {
    for (let y = -n.r; y <= n.r; y += paso) for (let x = -n.r; x <= n.r; x += paso)
      if (x * x + y * y <= n.r * n.r) destinos.push({ x: n.x + x, y: n.y + y, h: !!n.humano, enlace: false });
  };
  const enlace = (a: Nodo, b: Nodo, paso: number) => {
    const L = Math.hypot(b.x - a.x, b.y - a.y), k = Math.floor(L / paso);
    for (let i = 1; i < k; i++) {
      const t = i / k, x = a.x + (b.x - a.x) * t, y = a.y + (b.y - a.y) * t;
      if (Math.hypot(x - a.x, y - a.y) > a.r + 0.012 && Math.hypot(x - b.x, y - b.y) > b.r + 0.012) destinos.push({ x, y, h: false, enlace: true });
    }
  };
  const paso = 1 / cols * 1.02;
  [centro, humano, ...agentes].forEach((n) => disco(n, paso));
  [humano, ...agentes].forEach((n) => enlace(centro, n, paso * 1.6));
  const base = destinos.length;
  const resto = Math.max(0, N - base), lado = Math.ceil(Math.sqrt(resto));
  for (let k = 0; destinos.length < N; k++) destinos.push({ x: (k % lado + 0.5) / lado, y: (Math.floor(k / lado) + 0.5) / lado, h: false, enlace: false });
  const fondo = (i: number) => i >= base;

  // Asignación ordenada por altura: los puntos "caen" a su sitio en vez de cruzarse al azar.
  const ordenCara = cara.map((_, i) => i).sort((a, b) => cara[a].y - cara[b].y || cara[a].x - cara[b].x);
  const ordenDest = destinos.slice(0, N).map((_, i) => i).sort((a, b) => destinos[a].y - destinos[b].y || destinos[a].x - destinos[b].x);
  const par = new Int32Array(N);
  ordenCara.forEach((ci, k) => (par[ci] = ordenDest[k]));
  const seed = cara.map((_, i) => { const s = Math.sin(i * 12.9898) * 43758.5453; return s - Math.floor(s); });
  const nube = cara.map((_, i) => { const a = seed[i] * Math.PI * 2, d = 0.35 + seed[(i * 7) % N] * 0.6; return { x: 0.5 + Math.cos(a) * d, y: 0.2 + Math.sin(a) * d * 0.8 }; });

  let W = 0, H = 0, p = reduced ? 0 : 0, mover = 0, raf = 0, on = false;
  let A: Caja = { x: 0, y: 0, s: 0 }, B: Caja = { x: 0, y: 0, s: 0 };
  const t0 = performance.now();
  let firmaOn = reduced, firmaT = reduced ? -1e9 : 0, firmaDesde = 0;   // sin movimiento: ya firmado
  const etiquetas: string[] = JSON.parse(canvas.dataset.etiquetas || '[]');
  const nodosEtiqueta = [humano, centro, ...agentes];
  const mono = getComputedStyle(document.documentElement).getPropertyValue('--mono') || 'monospace';
  const mix = (a: number[], b: number[], k: number) => a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',');
  const BONE_A = [236, 234, 228], ACC_A = [242, 104, 60];

  const caja = (el: HTMLElement, rc: DOMRect): Caja => {
    const r = el.getBoundingClientRect();
    const s = Math.min(r.width, r.height);
    return { x: r.left - rc.left + (r.width - s) / 2, y: r.top - rc.top + (r.height - s) / 2, s };
  };
  const layout = () => {
    const rc = canvas.getBoundingClientRect();
    if (!rc.width) return;
    const d = Math.min(devicePixelRatio || 1, 2);   // 2× también en móvil: etiquetas nítidas (60 fps medidos con CPU 4×)
    W = rc.width; H = rc.height;
    canvas.width = Math.round(W * d); canvas.height = Math.round(H * d); ctx.setTransform(d, 0, 0, d, 0, 0);
    A = caja(anclaA, rc); B = caja(anclaB, rc);
    // El diagrama no puede pisar el título de arriba ni los pasos de abajo:
    // si no cabe, se encoge al espacio libre entre ambos.
    const ui = anclaB.parentElement?.querySelector<HTMLElement>('[data-morph]');
    const cab = ui?.querySelector<HTMLElement>('.morph-head'), pie = ui?.querySelector<HTMLElement>('.morph-foot');
    if (cab && pie) {
      const arriba = cab.getBoundingClientRect().bottom - rc.top + 12;
      const abajo = pie.getBoundingClientRect().top - rc.top - 16;
      const libre = abajo - arriba;
      if (libre > 120 && (B.y < arriba || B.y + B.s > abajo)) {
        const s = Math.min(B.s, libre);
        B = { x: B.x + (B.s - s) / 2, y: arriba + (libre - s) / 2, s };
      }
    }
  };
  const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const easeOut = (x: number) => 1 - Math.pow(1 - x, 4);

  const draw = (now: number) => {
    const t = (now - t0) / 1000;
    ctx.clearRect(0, 0, W, H);
    const km = ease(Math.min(1, Math.max(0, mover)));
    const S = A.s + (B.s - A.s) * km, ox = A.x + (B.x - A.x) * km, oy = A.y + (B.y - A.y) * km;
    const step = S / cols;
    const intro = reduced ? 1 : Math.min(1, t / 2.4);
    const kFirma = firmaOn ? Math.min(1, (now - firmaT) / 800) : Math.max(0, firmaDesde - (now - firmaT) / 800);
    const bone = new Path2D(), dim = new Path2D(), ac = new Path2D();

    for (let i = 0; i < N; i++) {
      const c = cara[i], d = destinos[par[i]], bg = fondo(par[i]);
      // entrada: desde la nube hacia la cara, escalonada por altura
      const li = reduced ? 1 : easeOut(Math.min(1, Math.max(0, (intro * 1.7 - c.y * 0.5 - seed[i] * 0.2))));
      const fx = nube[i].x + (c.x - nube[i].x) * li, fy = nube[i].y + (c.y - nube[i].y) * li;
      const local = Math.min(1, Math.max(0, (p - seed[i] * 0.18) / 0.82));
      const e = ease(local);
      const breathe = reduced || p > 0 ? 0 : Math.sin(t * 0.55 + seed[i] * 6.283) * 0.0012;
      const x = fx + (d.x - fx) * e, y = fy + breathe + (d.y - fy) * e;
      const rFace = step * 0.5 * c.r * (0.6 + 0.4 * li);
      const rDest = bg ? step * 0.09 : d.enlace ? step * 0.22 : step * 0.36;
      let r = rFace + (rDest - rFace) * e;
      let pulso = false;
      if (d.enlace && e > 0.98) {
        const dx = d.x - centro.x, dy = d.y - centro.y;
        const fase = (Math.atan2(dy, dx) * 3 + Math.hypot(dx, dy) * 14 - t * 2.2) % 6.283;
        if (Math.abs(Math.sin(fase / 2)) < 0.12) { r *= 1.5; pulso = true; }
      }
      // la retícula de fondo se desvanece hacia los bordes
      if (bg && e > 0.5) { const dc = Math.hypot(d.x - 0.5, d.y - 0.5); r *= Math.max(0, 1 - Math.max(0, dc - 0.32) / 0.2); }
      if (r < 0.3) continue;
      const px = ox + x * S, py = oy + y * S;
      const tarde = e > 0.55;
      const path = d.h && tarde ? ac : tarde && (bg || (d.enlace && !pulso)) ? dim : (c.r < 0.2 && !tarde ? dim : bone);
      path.moveTo(px + r, py); path.arc(px, py, r, 0, Math.PI * 2);
    }
    ctx.fillStyle = `rgba(${BONE},${0.24 + 0.32 * (1 - p)})`; ctx.fill(dim);
    ctx.fillStyle = `rgba(${BONE},0.92)`; ctx.fill(bone);
    ctx.fillStyle = `rgb(${mix(BONE_A, ACC_A, kFirma)})`; ctx.fill(ac);

    // Sello: dos anillos punteados se expanden desde el abogado cuando firma.
    if (firmaOn && !reduced) {
      const ef = (now - firmaT) / 1000;
      for (const off of [0, 0.35]) {
        const k = (ef - off) / 1.6;
        if (k > 0 && k < 1) {
          ctx.beginPath();
          ctx.arc(ox + humano.x * S, oy + humano.y * S, (humano.r + k * 0.16) * S, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${ACCENT},${(1 - k) * 0.7})`; ctx.lineWidth = 1.2; ctx.setLineDash([1.5, 4]); ctx.stroke(); ctx.setLineDash([]);
        }
      }
    }
    // Un caso recorre la ruta real: receptor → orquestador → especialista → abogado.
    if (p >= 0.999 && !reduced) {
      const k = 1 + (Math.floor(t / 4.2) % 4);
      const ruta = [agentes[0], centro, agentes[k], centro, humano];
      const f = ((t % 4.2) / 4.2) * (ruta.length - 1), i = Math.floor(f), u = f - i;
      const a = ruta[i], b = ruta[Math.min(i + 1, ruta.length - 1)];
      ctx.beginPath(); ctx.arc(ox + (a.x + (b.x - a.x) * u) * S, oy + (a.y + (b.y - a.y) * u) * S, step * 0.55, 0, Math.PI * 2);
      ctx.fillStyle = `rgb(${ACCENT})`; ctx.fill();
      // Cada caso que llega al abogado deja un pulso: la firma, otra vez.
      const llegada = (f - (ruta.length - 2)) ;   // 0..1 en el último tramo
      if (llegada > 0.7) {
        const k = (llegada - 0.7) / 0.3;
        ctx.beginPath(); ctx.arc(ox + humano.x * S, oy + humano.y * S, (humano.r + 0.01 + k * 0.05) * S, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${ACCENT},${(1 - k) * 0.55})`; ctx.lineWidth = 1; ctx.stroke();
      }
    }
    // Etiquetas al final de la secuencia.
    const kEt = Math.max(0, Math.min(1, (p - 0.9) / 0.1));
    if (kEt > 0 && etiquetas.length) {
      ctx.font = `400 ${S < 420 ? 10.5 : 11.5}px ${mono}`;
      nodosEtiqueta.forEach((n, i) => {
        if (!etiquetas[i]) return;
        const arriba = n === humano, ladoDer = n === centro;
        ctx.textAlign = ladoDer ? 'left' : 'center';
        ctx.textBaseline = ladoDer ? 'middle' : 'top';
        const tx = ox + (ladoDer ? n.x + n.r + 0.03 : n.x) * S;
        const ty = oy + (ladoDer ? n.y : n.y + (arriba ? -n.r - 0.045 : n.r + 0.018)) * S;
        ctx.fillStyle = n === humano ? `rgba(${ACCENT},${kEt * Math.max(0.5, kFirma)})` : `rgba(160,158,150,${kEt})`;
        ctx.fillText(etiquetas[i].toUpperCase(), tx, ty);
      });
    }
  };

  const loop = (now: number) => { if (!on) return; draw(now); raf = requestAnimationFrame(loop); };
  const io = new IntersectionObserver(([en]) => {
    if (en.isIntersecting && !reduced) { if (!on) { on = true; raf = requestAnimationFrame(loop); } }
    else { on = false; cancelAnimationFrame(raf); }
  });
  const ro = new ResizeObserver(() => { layout(); draw(performance.now()); });
  layout(); ro.observe(canvas); io.observe(canvas);
  draw(performance.now());

  return {
    set(v: number) { p = Math.max(0, Math.min(1, v)); if (reduced) draw(performance.now()); },
    setMover(v: number) { mover = v; if (reduced) draw(performance.now()); },
    firma(v: boolean) {
      if (v === firmaOn) return;
      const now = performance.now();
      firmaDesde = firmaOn ? Math.min(1, (now - firmaT) / 800) : 0;
      firmaOn = v; firmaT = now;
    },
    relayout() { layout(); draw(performance.now()); },
  };
}
