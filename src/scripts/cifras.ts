// Cifras en matriz de puntos 5×7. Al entrar en pantalla los caracteres
// "buscan" su valor (se revuelven) y se asientan de izquierda a derecha.
const F: Record<string, string[]> = {
  '0': ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  '2': ['01110', '10001', '00001', '00110', '01000', '10000', '11111'],
  '3': ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
  '4': ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
  '5': ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
  '6': ['00110', '01000', '10000', '11110', '10001', '10001', '01110'],
  '7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
  '8': ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
  '9': ['01110', '10001', '10001', '01111', '00001', '00010', '01100'],
  '+': ['00000', '00100', '00100', '11111', '00100', '00100', '00000'],
  '%': ['11001', '11010', '00010', '00100', '01000', '01011', '10011'],
  ',': ['00', '00', '00', '00', '00', '01', '10'],   // coma de media celda
  '~': ['00000', '00000', '01000', '10101', '00010', '00000', '00000'],
  'B': ['11110', '10001', '10001', '11110', '10001', '10001', '11110'],
  'M': ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
};
const DIG = '0123456789';
const BONE = '236,234,228';

export function crearCifra(canvas: HTMLCanvasElement, texto: string, reduced: boolean, maxChars = texto.length) {
  const ctx = canvas.getContext('2d')!;
  const chars = [...texto];
  let W = 0, H = 0, cell = 0, raf = 0, t0 = 0, done = reduced;
  const state = chars.map((c) => c);

  const layout = () => {
    const r = canvas.getBoundingClientRect();
    if (!r.width) return;
    const d = Math.min(devicePixelRatio || 1, 2);
    W = r.width; H = r.height; canvas.width = W * d; canvas.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    // Mismo tamaño de punto para todas las cifras: manda la más larga.
    cell = Math.min(H / 7, W / (maxChars * 6 - 1));
  };

  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    const bone = new Path2D(), gris = new Path2D(), off = new Path2D();
    const oy = H - 7 * cell;   // alineadas a la base
    let col = 0;               // avance variable: la coma ocupa media celda
    state.forEach((ch) => {
      const g = F[ch] ?? F['0'];
      const w = g[0].length;
      for (let r = 0; r < 7; r++) for (let c = 0; c < w; c++) {
        const x = (col + c + 0.5) * cell, y = oy + (r + 0.5) * cell;
        const on = g[r][c] === '1';
        const rad = on ? cell * 0.36 : cell * 0.09;
        const p = on ? bone : off;
        p.moveTo(x + rad, y); p.arc(x, y, rad, 0, Math.PI * 2);
      }
      col += w + 1;
    });
    ctx.fillStyle = `rgba(${BONE},0.07)`; ctx.fill(off);
    ctx.fillStyle = `rgba(${BONE},0.95)`; ctx.fill(bone);
    ctx.fillStyle = `rgba(${BONE},0.45)`; ctx.fill(gris);
  };

  const tick = (now: number) => {
    const t = (now - t0) / 1000;
    let all = true;
    chars.forEach((ch, k) => {
      const settleAt = 0.5 + k * 0.16;
      if (t >= settleAt || !DIG.includes(ch)) state[k] = ch;
      else { all = false; if (Math.random() < 0.45) state[k] = DIG[(Math.random() * 10) | 0]; }
    });
    draw();
    if (!all) raf = requestAnimationFrame(tick); else done = true;
  };

  const ro = new ResizeObserver(() => { layout(); draw(); });
  ro.observe(canvas);
  layout();
  if (!reduced) chars.forEach((ch, k) => { if (DIG.includes(ch)) state[k] = DIG[(k * 7) % 10]; });
  draw();

  return {
    play() {
      if (done || raf) return;
      t0 = performance.now();
      raf = requestAnimationFrame(tick);
    },
  };
}
