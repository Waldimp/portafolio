// Glifos de proyecto: una "pantalla" de puntos donde cada proyecto dibuja su idea.
// Cada glifo es una función de intensidad f(u, v, t) → [valor 0..1, acento?].
// Mismo lenguaje visual que el retrato: todo está hecho de puntos.

// [intensidad, acento, atenuado]
type Px = [number, boolean, boolean?];
type Glifo = (u: number, v: number, t: number) => Px;

const BONE = '236,234,228';
const ACCENT = '242,104,60';

const segDist = (px: number, py: number, ax: number, ay: number, bx: number, by: number) => {
  const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy;
  const k = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l2));
  return Math.hypot(px - (ax + k * dx), py - (ay + k * dy));
};
const inRect = (u: number, v: number, x0: number, y0: number, x1: number, y1: number) => u >= x0 && u <= x1 && v >= y0 && v <= y1;
const onRect = (u: number, v: number, x0: number, y0: number, x1: number, y1: number, w = 0.012) =>
  inRect(u, v, x0 - w, y0 - w, x1 + w, y1 + w) && !inRect(u, v, x0 + w, y0 + w, x1 - w, y1 - w);

// Aspecto 4:3 → corregimos distancias en v.
const A = 0.75;

// 01 — Orquestador visto en el tiempo (la Fig. A del hero lo muestra en el espacio):
// un caso avanza por cuatro etapas, acumula información y termina con la firma del abogado.
const orquestador: Glifo = (u, v, t) => {
  const est = [0.14, 0.38, 0.62, 0.86], vy = 0.4, ciclo = 6;
  const f = (t % ciclo) / ciclo;                         // 0..1 a lo largo del recorrido
  const pos = Math.min(3, Math.max(0, f * 4.2 - 0.1));   // etapa continua 0..3 (con pausa al final)
  const firmado = pos >= 3;
  // línea punteada entre etapas
  if (Math.abs(v - vy) < 0.008 && u > est[0] && u < est[3]) return [0.28, false];
  for (let k = 0; k < 4; k++) {
    const d = Math.hypot(u - est[k], (v - vy) * A);
    if (k === 3 && firmado && Math.abs(d - (0.05 + ((t % ciclo) - ciclo * 0.72) * 0.03)) < 0.008 && d > 0.05) return [0.7, true];
    if (d < 0.045) return k === 3 && firmado ? [1, true] : [pos >= k ? 0.95 : 0.4, false];
    // debajo de cada etapa, lo que el caso ya acumuló (una barra más por etapa)
    for (let b = 0; b <= k; b++) {
      const by = 0.58 + b * 0.075;
      if (Math.abs(v - by) < 0.014 && Math.abs(u - est[k]) < 0.07 - b * 0.008) return [pos >= k ? 0.55 : 0.12, false, true];
    }
  }
  // el caso en tránsito
  const cx = est[0] + (est[3] - est[0]) * (pos / 3);
  if (!firmado && Math.hypot(u - cx, (v - vy) * A) < 0.022) return [1, false];
  return [0, false];
};

// 02 — CLEAY: conversación; el último mensaje es el plan que la persona confirma.
const cleay: Glifo = (u, v, t) => {
  const burbujas: [number, number, number, number, boolean][] = [
    [0.08, 0.1, 0.52, 0.2, false],
    [0.42, 0.26, 0.92, 0.36, false],
    [0.08, 0.42, 0.6, 0.58, false],
    [0.36, 0.64, 0.92, 0.84, true],
  ];
  for (const [x0, y0, x1, y1, plan] of burbujas) {
    if (!inRect(u, v, x0, y0, x1, y1)) continue;
    if (plan) {
      const grow = Math.min(1, ((t * 0.2) % 1.6) * 1.4);
      if (u > x0 + (x1 - x0) * grow) return [0.08, false];
      const checks = [0.69, 0.74, 0.79];
      for (const cy of checks) if (Math.abs(v - cy) < 0.012 && u < x0 + 0.07 && u > x0 + 0.03) return [1, true];
      if (checks.some((cy) => Math.abs(v - cy) < 0.012) && u > x0 + 0.1 && u < x1 - 0.06) return [0.7, false];
      return onRect(u, v, x0, y0, x1, y1, 0.008) ? [0.9, false] : [0.12, false];
    }
    const lineas = Math.max(1, Math.floor((y1 - y0 - 0.04) / 0.05));
    for (let k = 0; k < lineas; k++) {
      const ly = y0 + 0.05 + k * 0.05;
      if (Math.abs(v - ly) < 0.011 && u > x0 + 0.035 && u < x1 - 0.035 - (k === lineas - 1 ? 0.12 : 0)) return [0.7, false];
    }
    return onRect(u, v, x0, y0, x1, y1, 0.008) ? [0.42, false] : [0.05, false];
  }
  return [0, false];
};

// 03 — RAG: documentos a la izquierda, una consulta viaja hacia la respuesta.
const infopgr: Glifo = (u, v, t) => {
  // Pila de tres documentos: los de atrás solo asoman por arriba y a la izquierda.
  const doc = (k: number) => { const x0 = 0.1 + (2 - k) * 0.035, y0 = 0.14 + (2 - k) * 0.06; return [x0, y0, x0 + 0.26, y0 + 0.56] as const; };
  const [fx0, fy0, fx1, fy1] = doc(0);
  if (inRect(u, v, fx0, fy0, fx1, fy1)) {
    // fragmento recuperado: una línea del documento frontal se enciende en cada ciclo
    const ciclo = Math.floor(t * 0.32) % 6;
    for (let l = 0; l < 7; l++) {
      const ly = fy0 + 0.09 + l * 0.065;
      if (Math.abs(v - ly) < 0.012 && u > fx0 + 0.035 && u < fx1 - 0.035 - (l % 3) * 0.035) return l === ciclo ? [1, true] : [0.55, false];
    }
    return onRect(u, v, fx0, fy0, fx1, fy1) ? [0.9, false] : [0.06, false];
  }
  for (const k of [1, 2]) { const d = doc(k); if (onRect(u, v, ...d)) return [k === 1 ? 0.45 : 0.28, false]; }

  // Consulta: fragmentos que viajan del documento al modelo.
  const ax = 0.42, by = 0.42, bx = 0.66;
  if (Math.abs(v - by) < 0.016 && u > ax && u < bx) {
    const pos = (u - ax) / (bx - ax);
    for (let k = 0; k < 3; k++) if (Math.abs(pos - ((t * 0.28 + k / 3) % 1)) < 0.045) return [1, true];
    return [0.22, false];
  }
  // Modelo: un nodo con anillo.
  const dm = Math.hypot(u - 0.75, (v - by) * A);
  if (dm < 0.055) return [1, false];
  if (Math.abs(dm - 0.085) < 0.008) return [0.35, false];
  // Respuesta citada que se escribe línea por línea.
  const ans = ((t * 0.28) % 1.3);
  const x0 = 0.6, x1 = 0.92;
  if (onRect(u, v, x0, 0.6, x1, 0.86, 0.008)) return [0.6, false, true];
  for (let l = 0; l < 3; l++) {
    const fill = Math.max(0, Math.min(1, ans * 3 - l));
    if (Math.abs(v - (0.67 + l * 0.065)) < 0.011 && u > x0 + 0.03 && u < x0 + 0.03 + (x1 - x0 - 0.08 - (l === 2 ? 0.08 : 0)) * fill) return [0.9, false, true];
  }
  return [0, false];
};

// 04 — Plataforma unificada: una barra común y 21 módulos (20+) que se encienden.
const siapp: Glifo = (u, v, t) => {
  if (inRect(u, v, 0.08, 0.1, 0.92, 0.17)) return [0.75, false];
  const cols = 7, rowsN = 3, x0 = 0.08, y0 = 0.25, w = 0.84 / cols, h = 0.65 / rowsN;
  const c = Math.floor((u - x0) / w), r = Math.floor((v - y0) / h);
  if (c < 0 || c >= cols || r < 0 || r >= rowsN) return [0, false];
  const id = r * cols + c;
  if (id >= 21) return [0, false];
  const lx = x0 + c * w + 0.012, ly = y0 + r * h + 0.02, hx = lx + w - 0.024, hy = ly + h - 0.04;
  if (!inRect(u, v, lx, ly, hx, hy)) return [0, false];
  const on = Math.floor(t * 1.6) % 21;
  if (id === on) return [1, true];
  return onRect(u, v, lx, ly, hx, hy, 0.01) ? [0.62, false] : [0.16, false];
};

// 05 — Pianissimo: notas que caen sobre un teclado.
const pianissimo: Glifo = (u, v, t) => {
  const keys = 14, kw = 0.84 / keys, kx = Math.floor((u - 0.08) / kw);
  const hitBy = (lane: number) => {
    const ph = (t * 0.18 + lane * 0.137) % 1;
    return ph > 0.86 && ph < 0.98;
  };
  if (v > 0.7 && v < 0.8 && kx >= 0 && kx < keys) {
    const edge = ((u - 0.08) % kw) < 0.008;
    if (edge) return [0.15, false];
    return hitBy(kx) ? [1, true] : [0.55, false];
  }
  if (v < 0.68 && kx >= 0 && kx < keys && kx % 2 === 0) {
    const ph = (t * 0.18 + kx * 0.137) % 1;
    const yTop = -0.25 + ph * 0.93, len = 0.12 + ((kx * 7) % 5) * 0.03;
    const inLane = ((u - 0.08) % kw) > 0.012 && ((u - 0.08) % kw) < kw - 0.012;
    if (inLane && v > yTop && v < yTop + len) return [0.9, false];
  }
  return [0, false];
};

// 06 — Roguelite: mapa procedural con un jugador que explora.
const salas: [number, number, number, number][] = [
  [0.08, 0.12, 0.3, 0.38], [0.42, 0.1, 0.62, 0.3], [0.72, 0.16, 0.92, 0.44],
  [0.1, 0.56, 0.34, 0.86], [0.46, 0.5, 0.66, 0.74], [0.74, 0.6, 0.92, 0.88],
];
const pasillos: [number, number, number, number][] = [
  [0.3, 0.24, 0.42, 0.2], [0.62, 0.2, 0.72, 0.28], [0.2, 0.38, 0.22, 0.56],
  [0.34, 0.7, 0.46, 0.62], [0.66, 0.62, 0.74, 0.72], [0.56, 0.3, 0.56, 0.5],
];
const ruta = [[0.19, 0.25], [0.36, 0.22], [0.52, 0.2], [0.56, 0.4], [0.56, 0.62], [0.4, 0.66], [0.22, 0.71], [0.21, 0.46], [0.19, 0.25]];
const roguelite: Glifo = (u, v, t) => {
  const L = ruta.length - 1, f = (t * 0.12) % 1 * L, i = Math.floor(f), k = f - i;
  const px = ruta[i][0] + (ruta[i + 1][0] - ruta[i][0]) * k, py = ruta[i][1] + (ruta[i + 1][1] - ruta[i][1]) * k;
  const dp = Math.hypot(u - px, (v - py) * A);
  if (dp < 0.02) return [1, true];
  const luz = Math.max(0.25, 1 - dp * 2.4);
  for (const s of salas) {
    if (onRect(u, v, ...s, 0.01)) return [0.7 * luz + 0.15, false];
    if (inRect(u, v, ...s)) return [0.1 * luz, false];
  }
  for (const [ax, ay, bx, by] of pasillos) if (segDist(u, v * A, ax, ay * A, bx, by * A) < 0.01) return [0.45 * luz, false];
  return [0, false];
};

// 05 — Báscula: un camión entra a la plataforma, se detiene y la lectura del peso sube por el cable serial.
const bascula: Glifo = (u, v, t) => {
  const ciclo = 7, f = (t % ciclo) / ciclo;
  // entra (0–0.3), se queda (0.3–0.75), sale (0.75–1)
  const pos = f < 0.3 ? -0.4 + (f / 0.3) * 0.76 : f < 0.75 ? 0.36 : 0.36 + ((f - 0.75) / 0.25) * 0.8;
  const quieto = f >= 0.32 && f < 0.75;
  // plataforma
  if (inRect(u, v, 0.1, 0.78, 0.62, 0.82)) return [quieto ? 0.9 : 0.6, false];
  if (inRect(u, v, 0.02, 0.8, 0.98, 0.815)) return [0.2, false];
  // camión: caja de carga + cabina + ruedas
  const cx = pos;
  if (inRect(u, v, cx - 0.2, 0.46, cx + 0.06, 0.7)) return onRect(u, v, cx - 0.2, 0.46, cx + 0.06, 0.7, 0.012) ? [0.95, false] : [0.32, false];
  if (inRect(u, v, cx + 0.075, 0.54, cx + 0.17, 0.7)) return inRect(u, v, cx + 0.1, 0.57, cx + 0.15, 0.62) ? [0.15, false] : [0.85, false];
  for (const wx of [cx - 0.15, cx - 0.02, cx + 0.12]) if (Math.hypot(u - wx, (v - 0.73) * A) < 0.03) return [0.95, false];
  // cable de la plataforma al indicador
  if (Math.abs(u - 0.8) < 0.007 && v > 0.42 && v < 0.8) {
    if (!quieto) return [0.22, false];
    const ph = (t * 0.9) % 1, k = (0.8 - v) / 0.38;
    return Math.abs(k - ph) < 0.1 ? [1, true] : [0.3, false];
  }
  if (Math.abs(v - 0.8) < 0.007 && u > 0.62 && u < 0.8) return [0.22, false];
  // indicador: cinco dígitos que se llenan cuando el camión está quieto
  if (inRect(u, v, 0.68, 0.14, 0.94, 0.4)) {
    if (onRect(u, v, 0.68, 0.14, 0.94, 0.4, 0.01)) return [0.75, false];
    const lleno = quieto ? Math.min(5, Math.floor(((f - 0.32) / 0.2) * 5) + 1) : 0;
    for (let d = 0; d < 5; d++) {
      const dx = 0.71 + d * 0.045;
      if (inRect(u, v, dx, 0.2, dx + 0.03, 0.34)) return d < lleno ? [1, true] : [0.2, false];
    }
  }
  return [0, false];
};

// 08 — Project 13F: oscuridad; una linterna barre la escena y, a veces, algo devuelve la mirada.
const p13f: Glifo = (u, v, t) => {
  const lx = 0.5 + Math.sin(t * 0.45) * 0.32, ly = 0.5 + Math.sin(t * 0.31 + 1) * 0.18;
  const d = Math.hypot(u - lx, (v - ly) * A);
  const luz = Math.min(1, Math.max(0, 1 - d / 0.27) * 1.6);
  // escena: puerta con manija, ventana con cruz y piso; solo se ven con la linterna
  const escena =
    onRect(u, v, 0.12, 0.24, 0.3, 0.8, 0.014) || Math.hypot(u - 0.265, (v - 0.54) * A) < 0.014 ? 1 :
    onRect(u, v, 0.44, 0.2, 0.7, 0.48, 0.014) || (Math.abs(u - 0.57) < 0.007 && v > 0.2 && v < 0.48) || (Math.abs(v - 0.34) < 0.007 && u > 0.44 && u < 0.7) ? 0.9 :
    Math.abs(v - 0.8) < 0.01 ? 0.7 : 0;
  // ojos: aparecen en un rincón oscuro cada tantos segundos
  const ojos = Math.sin(t * 0.7) > 0.55;
  for (const ex of [0.8, 0.86]) if (ojos && Math.hypot(u - ex, (v - 0.36) * A) < 0.016) return [1, true];
  if (luz <= 0) return [0, false];
  if (escena) return [escena * luz, false];
  return [luz * 0.3, false, true];
};

const GLIFOS: Record<string, Glifo> = { orquestador, cleay, infopgr, siapp, bascula, pianissimo, roguelite, p13f };

export function crearGlifo(canvas: HTMLCanvasElement, id: string, reduced: boolean) {
  const g = GLIFOS[id];
  const ctx = canvas.getContext('2d')!;
  let W = 0, H = 0, cols = 0, rows = 0, sp = 0, raf = 0, on = false, t0 = performance.now();
  let revealStart = 0, revealed = reduced;   // al abrir, el glifo se dibuja desde el centro

  const layout = () => {
    const r = canvas.getBoundingClientRect();
    if (!r.width) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    sp = W < 420 ? 7 : 9;
    cols = Math.floor(W / sp); rows = Math.floor(H / sp);
  };

  const draw = (now: number) => {
    if (!W) layout();
    const t = (now - t0) / 1000;
    ctx.clearRect(0, 0, W, H);
    const dim = new Path2D(), bone = new Path2D(), ac = new Path2D(), soft = new Path2D();
    const ox = (W - cols * sp) / 2 + sp / 2, oy = (H - rows * sp) / 2 + sp / 2;
    let reach = 2;
    if (!revealed && !revealStart) reach = 0;
    else if (!revealed) {
      const p = Math.min(1, (now - revealStart) / 1500);
      reach = (1 - Math.pow(1 - p, 3)) * 0.9;
      if (p >= 1) revealed = true;
    }
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const u = (c + 0.5) / cols, v = (r + 0.5) / rows;
      const x = ox + c * sp, y = oy + r * sp;
      const dC = Math.hypot(u - 0.5, (v - 0.5) * A);
      if (dC > reach) continue;
      const [val, acc, tenue] = g(u, v, t);
      if (val < 0.05 || dC > reach - 0.02) { dim.rect(x - 0.5, y - 0.5, 1, 1); continue; }
      const rad = Math.max(0.7, sp * 0.42 * Math.sqrt(val));
      const p = acc ? ac : tenue ? soft : bone;
      p.moveTo(x + rad, y); p.arc(x, y, rad, 0, Math.PI * 2);
    }
    ctx.fillStyle = `rgba(${BONE},0.16)`; ctx.fill(dim);
    ctx.fillStyle = `rgba(${BONE},0.86)`; ctx.fill(bone);
    ctx.fillStyle = `rgba(${BONE},0.42)`; ctx.fill(soft);
    ctx.fillStyle = `rgb(${ACCENT})`; ctx.fill(ac);
  };

  const loop = (now: number) => { if (!on) return; draw(now); raf = requestAnimationFrame(loop); };

  // Al empezar a observar también avisa: solo se redibuja si el tamaño cambió de verdad.
  const ro = new ResizeObserver(([en]) => {
    const r = en.contentRect;
    if (W && Math.abs(r.width - W) < 1 && Math.abs(r.height - H) < 1) return;
    layout(); draw(performance.now());
  });
  ro.observe(canvas);

  return {
    play() {
      if (on) return;
      if (reduced) { draw(t0 + 4000); return; }
      if (!revealed && !revealStart) revealStart = performance.now();
      on = true; raf = requestAnimationFrame(loop);
    },
    pause() { on = false; cancelAnimationFrame(raf); },
  };
}
