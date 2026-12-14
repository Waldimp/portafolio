// Una sola pieza: el retrato del hero se convierte, con el scroll, en el diagrama
// del orquestador laboral. Los 3,707 puntos son los mismos de principio a fin.
//  · entrada:   los puntos llegan desde una nube y forman la cara (al cargar)
//  · mover:     el cuadro de dibujo viaja del sitio del retrato al centro (setMover)
//  · condensar: la cara se contrae en un núcleo, que se asienta como el orquestador
//  · emitir:    del núcleo salen, por turnos, el receptor (paso 1), los especialistas
//               (paso 2) y el abogado (paso 3); al final, la retícula de fondo
//  · firma:     el abogado toma el acento y deja un sello (firma)
// El sentido: el sistema sale de quien lo construye.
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
  // g = turno en que aparece: -1 núcleo (orquestador), 0 receptor, 1 especialistas, 2 abogado, 3 fondo.
  const destinos: { x: number; y: number; h: boolean; enlace: boolean; g: number }[] = [];
  const grupo = (n: Nodo) => (n === centro ? -1 : n.humano ? 2 : n === agentes[0] ? 0 : 1);
  const disco = (n: Nodo, paso: number) => {
    for (let y = -n.r; y <= n.r; y += paso) for (let x = -n.r; x <= n.r; x += paso)
      if (x * x + y * y <= n.r * n.r) destinos.push({ x: n.x + x, y: n.y + y, h: !!n.humano, enlace: false, g: grupo(n) });
  };
  const enlace = (a: Nodo, b: Nodo, paso: number) => {
    const L = Math.hypot(b.x - a.x, b.y - a.y), k = Math.floor(L / paso);
    for (let i = 1; i < k; i++) {
      const t = i / k, x = a.x + (b.x - a.x) * t, y = a.y + (b.y - a.y) * t;
      if (Math.hypot(x - a.x, y - a.y) > a.r + 0.012 && Math.hypot(x - b.x, y - b.y) > b.r + 0.012) destinos.push({ x, y, h: false, enlace: true, g: grupo(b) });
    }
  };
  const paso = 1 / cols * 1.02;
  [centro, humano, ...agentes].forEach((n) => disco(n, paso));
  [humano, ...agentes].forEach((n) => enlace(centro, n, paso * 1.6));
  const base = destinos.length;
  const resto = Math.max(0, N - base), lado = Math.ceil(Math.sqrt(resto));
  for (let k = 0; destinos.length < N; k++) destinos.push({ x: (k % lado + 0.5) / lado, y: (Math.floor(k / lado) + 0.5) / lado, h: false, enlace: false, g: 3 });
  const fondo = (i: number) => i >= base;
  // Ventanas de cada turno dentro del progreso del morph (0..1).
  // Antes de emitir, el núcleo se queda quieto un momento: ahí se presenta el título (main.ts).
  const VENTANA: Record<number, [number, number]> = { [-1]: [0.44, 0.54], 0: [0.54, 0.66], 1: [0.64, 0.8], 2: [0.78, 0.91], 3: [0.82, 1] };

  // Asignación ordenada por altura: los puntos "caen" a su sitio en vez de cruzarse al azar.
  const ordenCara = cara.map((_, i) => i).sort((a, b) => cara[a].y - cara[b].y || cara[a].x - cara[b].x);
  const ordenDest = destinos.slice(0, N).map((_, i) => i).sort((a, b) => destinos[a].y - destinos[b].y || destinos[a].x - destinos[b].x);
  const par = new Int32Array(N);
  ordenCara.forEach((ci, k) => (par[ci] = ordenDest[k]));
  const seed = cara.map((_, i) => { const s = Math.sin(i * 12.9898) * 43758.5453; return s - Math.floor(s); });
  const nube = cara.map((_, i) => { const a = seed[i] * Math.PI * 2, d = 0.35 + seed[(i * 7) % N] * 0.6; return { x: 0.5 + Math.cos(a) * d, y: 0.2 + Math.sin(a) * d * 0.8 }; });
  // Núcleo vivo: cada punto ocupa un lugar en la cáscara de una esfera que gira (como un orbe).
  const OX = new Float32Array(N), OY = new Float32Array(N), OZ = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const z = seed[(i * 13) % N] * 2 - 1, phi = seed[(i * 29) % N] * Math.PI * 2, rr = 0.8 + 0.2 * seed[(i * 47) % N], s = Math.sqrt(1 - z * z);
    OX[i] = s * Math.cos(phi) * rr; OY[i] = s * Math.sin(phi) * rr; OZ[i] = z * rr;
  }
  // En el orbe solo se ve una fracción de los puntos (si no, es una bola sólida y no se nota que gira);
  // los demás se encogen a cero y reaparecen al salir hacia su nodo.
  const VIS = new Uint8Array(N);
  for (let i = 0; i < N; i++) VIS[i] = seed[(i * 71) % N] < 0.13 ? 1 : 0;
  // Constelación: puntos visibles del fondo (los últimos en salir) unidos con sus dos vecinos más cercanos.
  const lineas: [number, number][] = [];
  {
    const sub: number[] = [];
    for (let i = 0; i < N && sub.length < 110; i++) if (VIS[i] && destinos[par[i]].g === 3) sub.push(i);
    const d3 = (a: number, b: number) => (OX[a] - OX[b]) ** 2 + (OY[a] - OY[b]) ** 2 + (OZ[a] - OZ[b]) ** 2;
    for (const a of sub) {
      const cerca = sub.filter((b) => b !== a).sort((u, v) => d3(a, u) - d3(a, v)).slice(0, 2);
      for (const b of cerca) if (a < b && d3(a, b) < 0.3) lineas.push([a, b]);
    }
  }
  // La cara se contrae de afuera hacia adentro.
  const orilla = cara.map((c) => Math.min(1, Math.hypot(c.x - 0.5, c.y - 0.5) / 0.5));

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
    W = rc.width; H = rc.height;
    // 2× en móvil (etiquetas nítidas); en pantallas grandes, tope de 1.5× para no rasterizar millones de píxeles por cuadro.
    const d = Math.min(devicePixelRatio || 1, W * H > 900000 ? 1.5 : 2);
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
  const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
  const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const easeOut = (x: number) => 1 - Math.pow(1 - x, 4);

  // Datos por punto precalculados: el bucle de dibujo no reserva memoria.
  const W0 = new Float32Array(N), SPAN = new Float32Array(N), NUC = new Uint8Array(N);
  for (let i = 0; i < N; i++) { const g = destinos[par[i]].g, [a, b] = VENTANA[g]; W0[i] = a; SPAN[i] = b - a; NUC[i] = g === -1 ? 1 : 0; }
  const PX = new Float32Array(N), PY = new Float32Array(N), PZ = new Float32Array(N);   // posición y "vida en el orbe" del último cuadro
  // Lo que no cambia entre cuadros se calcula una vez: origen, destino y tipo de cada punto,
  // la fase del pulso de los enlaces y cuánto se desvanece la retícula hacia los bordes.
  const CX = new Float32Array(N), CY = new Float32Array(N), CR = new Float32Array(N), NX = new Float32Array(N), NY = new Float32Array(N);
  const TX = new Float32Array(N), TY = new Float32Array(N), HUM = new Uint8Array(N), ENL = new Uint8Array(N), BG = new Uint8Array(N);
  const FASE0 = new Float32Array(N), BORDE = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const c = cara[i], d = destinos[par[i]];
    CX[i] = c.x; CY[i] = c.y; CR[i] = c.r; NX[i] = nube[i].x; NY[i] = nube[i].y;
    TX[i] = d.x; TY[i] = d.y; HUM[i] = d.h ? 1 : 0; ENL[i] = d.enlace ? 1 : 0; BG[i] = fondo(par[i]) ? 1 : 0;
    const dx = d.x - centro.x, dy = d.y - centro.y;
    FASE0[i] = Math.atan2(dy, dx) * 3 + Math.hypot(dx, dy) * 14;
    BORDE[i] = Math.max(0, 1 - Math.max(0, Math.hypot(d.x - 0.5, d.y - 0.5) - 0.32) / 0.2);
  }
  const AREA = Math.sqrt(Math.PI) / 2;   // un cuadrito de lado 2·r·AREA tiene el área del círculo

  const draw = (now: number) => {
    const t = (now - t0) / 1000;
    ctx.clearRect(0, 0, W, H);
    const km = ease(Math.min(1, Math.max(0, mover)));
    const S = A.s + (B.s - A.s) * km, ox = A.x + (B.x - A.x) * km, oy = A.y + (B.y - A.y) * km;
    const step = S / cols;
    const intro = reduced ? 1 : Math.min(1, t / 2.4);
    const kFirma = firmaOn ? Math.min(1, (now - firmaT) / 800) : Math.max(0, firmaDesde - (now - firmaT) / 800);
    const bone = new Path2D(), dim = new Path2D(), ac = new Path2D();
    // Orbe: gira sobre su eje con una leve inclinación y respira.
    const ang = t * 0.45, ca = Math.cos(ang), sa = Math.sin(ang), cb = Math.cos(0.42), sb = Math.sin(0.42);
    // más grande mientras se presenta; se recoge cuando empieza a repartir agentes
    // Al asentarse el orquestador, el orbe se recoge y se funde en él (no conviven un 3D y un 2D):
    // fo = 1 orbe completo, 0 ya solo queda el nodo plano.
    const [c0, c1] = VENTANA[-1];
    const fo = 1 - ease(clamp01((p - c0) / (c1 - c0)));
    const R = centro.r * (0.9 + 1.0 * fo) * (1 + 0.035 * fo * Math.sin(t * 1.4));

    for (let i = 0; i < N; i++) {
      const cxi = CX[i], cyi = CY[i], cri = CR[i], dxi = TX[i], dyi = TY[i], bg = BG[i] === 1, enl = ENL[i] === 1;
      // entrada: desde la nube hacia la cara, escalonada por altura
      const li = intro >= 1 ? 1 : easeOut(Math.min(1, Math.max(0, (intro * 1.7 - cyi * 0.5 - seed[i] * 0.2))));
      const fx = NX[i] + (cxi - NX[i]) * li, fy = NY[i] + (cyi - NY[i]) * li;
      // 1) condensar: de la cara al núcleo, primero la orilla
      const kc = ease(clamp01((p - (1 - orilla[i]) * 0.07 - seed[i] * 0.03) / 0.2));
      // 2) emitir: del núcleo a su sitio, en el turno de su grupo
      const w0 = W0[i], span = SPAN[i];
      const e = NUC[i] ? ease(clamp01((p - w0) / span)) : easeOut(clamp01((p - w0 - seed[i] * span * 0.4) / (span * 0.6)));
      // posición en el orbe: rotación en Y, inclinación en X y proyección simple
      const x1 = OX[i] * ca + OZ[i] * sa, z1 = -OX[i] * sa + OZ[i] * ca;
      const y1 = OY[i] * cb - z1 * sb, z2 = OY[i] * sb + z1 * cb;
      const prof = (z2 + 1) / 2;   // 0 = atrás, 1 = adelante
      const qx = centro.x + x1 * R, qy = centro.y + y1 * R;
      const breathe = reduced || p > 0 ? 0 : Math.sin(t * 0.55 + seed[i] * 6.283) * 0.0012;
      const cx = fx + (qx - fx) * kc, cy = fy + breathe + (qy - fy) * kc;
      const x = cx + (dxi - cx) * e, y = cy + (dyi - cy) * e;
      PX[i] = x; PY[i] = y; PZ[i] = prof * kc * (1 - e);
      const rFace = step * 0.5 * cri * (0.6 + 0.4 * li);
      // los que no son del orquestador se apagan con el orbe y reaparecen al salir hacia su nodo
      const rNucleo = VIS[i] ? step * (0.12 + 0.3 * prof) * (NUC[i] ? 1 : fo) : 0;
      const rDest = bg ? step * 0.09 : enl ? step * 0.22 : step * 0.36;
      let r = rFace + (rNucleo - rFace) * kc;
      r = r + (rDest - r) * e;
      let pulso = false;
      if (enl && e > 0.98) {
        const fase = (FASE0[i] - t * 2.2) % 6.283;
        if (Math.abs(Math.sin(fase / 2)) < 0.12) { r *= 1.5; pulso = true; }
      }
      // la retícula de fondo se desvanece hacia los bordes
      if (bg && e > 0.5) r *= BORDE[i];
      if (r < 0.3) continue;
      const px = ox + x * S, py = oy + y * S;
      const tarde = e > 0.55;
      const enOrbe = kc > 0.5 && e < 0.5;
      const path = HUM[i] && tarde ? ac : tarde && (bg || (enl && !pulso)) ? dim : enOrbe ? (prof < 0.45 ? dim : bone) : (cri < 0.2 && kc < 0.5 ? dim : bone);
      // Los puntos de 1 px o menos se ven igual como cuadritos y cuestan mucho menos que un arco.
      if (r < 1.25) { const h = r * AREA; path.rect(px - h, py - h, h * 2, h * 2); }
      else { path.moveTo(px + r, py); path.arc(px, py, r, 0, Math.PI * 2); }
    }
    // Constelación del orbe: líneas finas entre vecinos, más visibles adelante.
    if (lineas.length && p > 0.12 && p < 1) {
      const lp = new Path2D();
      let peso = 0;
      for (const [a, b] of lineas) {
        const v = Math.min(PZ[a], PZ[b]);
        if (v < 0.35) continue;
        lp.moveTo(ox + PX[a] * S, oy + PY[a] * S); lp.lineTo(ox + PX[b] * S, oy + PY[b] * S);
        peso++;
      }
      if (peso && fo > 0.01) { ctx.strokeStyle = `rgba(${BONE},${(0.28 * fo).toFixed(3)})`; ctx.lineWidth = 0.75; ctx.stroke(lp); }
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
    // Cada etiqueta aparece cuando su nodo termina de formarse.
    if (p > 0.3 && etiquetas.length) {
      ctx.font = `400 ${S < 420 ? 10.5 : 11.5}px ${mono}`;
      nodosEtiqueta.forEach((n, i) => {
        if (!etiquetas[i]) return;
        const kEt = clamp01((p - (VENTANA[grupo(n)][1] - 0.04)) / 0.06);
        if (kEt <= 0) return;
        const arriba = n === humano, ladoDer = n === centro;
        ctx.textAlign = ladoDer ? 'left' : 'center';
        ctx.textBaseline = ladoDer ? 'middle' : 'top';
        // mientras el orbe sigue alrededor del orquestador, su etiqueta se corre para no pisarlo
        const orbe = ladoDer ? Math.max(0, R - n.r) * fo : 0;
        const tx = ox + (ladoDer ? n.x + n.r + orbe + 0.03 : n.x) * S;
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
    // Dónde queda el núcleo (orquestador) cuando el cuadro llega al centro, en px del canvas.
    nucleo() { return { x: B.x + centro.x * B.s, y: B.y + centro.y * B.s, r: centro.r * 1.95 * B.s }; },   // r = radio del orbe mientras se presenta
  };
}
