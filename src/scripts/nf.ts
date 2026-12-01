// 404: el número dibujado en puntos que tiemblan como una señal perdida.
export function dibujar404() {
  const c = document.querySelector<HTMLCanvasElement>('[data-nf]');
  if (!c) return;
  const ctx = c.getContext('2d')!;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const glifo: Record<string, string[]> = {
    '4': ['10010', '10010', '10010', '11111', '00010', '00010', '00010'],
    '0': ['01110', '10001', '10011', '10101', '11001', '10001', '01110'],
  };
  const texto = '404';
  let W = 0, H = 0;
  const layout = () => {
    const r = c.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
    W = r.width; H = r.height; c.width = W * d; c.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
  };
  const draw = (t: number) => {
    ctx.clearRect(0, 0, W, H);
    const sub = 4, colsT = texto.length * 6 - 1, cell = Math.min(W / (colsT * sub), H / (7 * sub));
    const ox = (W - colsT * sub * cell) / 2, oy = (H - 7 * sub * cell) / 2;
    const p = new Path2D(), a = new Path2D();
    [...texto].forEach((ch, k) => glifo[ch].forEach((fila, r) => [...fila].forEach((v, cc) => {
      if (v !== '1') return;
      for (let i = 0; i < sub; i++) for (let j = 0; j < sub; j++) {
        const gx = (k * 6 + cc) * sub + j, gy = r * sub + i;
        const n = Math.sin(gx * 1.7 + gy * 3.1 + t * 0.002) * Math.sin(gx * 0.3 - t * 0.0013);
        const x = ox + (gx + 0.5) * cell + n * cell * 0.35, y = oy + (gy + 0.5) * cell;
        const rad = cell * (0.28 + 0.14 * n);
        const path = n > 0.82 ? a : p;
        path.moveTo(x + rad, y); path.arc(x, y, Math.max(0.5, rad), 0, Math.PI * 2);
      }
    })));
    ctx.fillStyle = 'rgba(236,234,228,.92)'; ctx.fill(p);
    ctx.fillStyle = '#f2683c'; ctx.fill(a);
  };
  layout();
  addEventListener('resize', layout);
  if (reduced) { draw(0); return; }
  const loop = (t: number) => { draw(t); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
}
