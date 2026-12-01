// Firma de cierre: el nombre muestreado en una rejilla de puntos.
// El cursor "enciende" una lente: los puntos cercanos crecen y toman el acento.
const BONE = '236,234,228';
const ACCENT = '242,104,60';

export function crearFirma(canvas: HTMLCanvasElement, texto: string, reduced: boolean) {
  const ctx = canvas.getContext('2d')!;
  let W = 0, H = 0, sp = 0;
  let pts: Float32Array = new Float32Array(0);   // x, y, peso
  let mx = -1e4, my = -1e4, lx = -1e4, ly = -1e4, on = false, raf = 0, t0 = performance.now();

  const muestrear = () => {
    const r = canvas.getBoundingClientRect();
    if (!r.width) return;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    sp = W < 600 ? 3.6 : W < 1100 ? 5.5 : 7;   // en móvil más fino para que la tilde de «Mejía» se lea
    const off = document.createElement('canvas');
    off.width = Math.ceil(W); off.height = Math.ceil(H);
    const o = off.getContext('2d', { willReadFrequently: true })!;
    // Tamaño calculado para ocupar todo el ancho, con el mismo tracking cerrado del hero.
    // En dos líneas (móvil) el tracking se abre un poco para que «j» e «í» no se fundan.
    const dosLineas = W < 700;
    const setFont = (s: number) => { o.font = `600 ${s}px "Schibsted Grotesk Variable", system-ui, sans-serif`; (o as any).letterSpacing = `${(dosLineas ? 0.03 : -0.05) * s}px`; };
    o.textBaseline = 'alphabetic';
    o.fillStyle = '#fff';
    // En pantallas estrechas el nombre va en dos líneas para no empastar las letras.
    const lineas = W < 700 ? texto.split(' ') : [texto];
    setFont(100);
    const ancho = Math.max(...lineas.map((l) => o.measureText(l).width));
    // En dos líneas, ~12 % más de interlineado para que la tilde no invada la línea de arriba.
    const size = Math.min(100 * (W * 0.998) / ancho, (H / lineas.length) * (lineas.length > 1 ? 0.9 : 1.05));
    setFont(size);
    lineas.forEach((l0, i) => {
      // La «í» se dibuja como «ı» sin punto + una tilde propia: así no se funde con el punto de la «j».
      const l = l0.replace('í', 'ı');
      const mw = o.measureText(l).width;
      const x0 = lineas.length > 1 ? 0 : (W - mw) / 2, base = (H / lineas.length) * (i + 0.78);
      o.fillText(l, x0, base);
      const k = l0.indexOf('í');
      if (k >= 0) {
        const cx = x0 + o.measureText(l.slice(0, k)).width + o.measureText('ı').width / 2;
        o.save();
        o.lineWidth = size * 0.085; o.lineCap = 'butt'; o.strokeStyle = '#fff';
        o.beginPath(); o.moveTo(cx - size * 0.02, base - size * 0.7); o.lineTo(cx + size * 0.085, base - size * 0.89); o.stroke();
        o.restore();
      }
    });
    const img = o.getImageData(0, 0, off.width, off.height).data;
    const out: number[] = [];
    // Supermuestreo 3×3 por celda: bordes suaves, sin puntos dentados ni sueltos.
    const alfa = (x: number, y: number) => {
      const xi = Math.min(off.width - 1, Math.max(0, Math.floor(x))), yi = Math.min(off.height - 1, Math.max(0, Math.floor(y)));
      return img[(yi * off.width + xi) * 4 + 3] / 255;
    };
    for (let y = sp / 2; y < H; y += sp) for (let x = sp / 2; x < W; x += sp) {
      let s = 0;
      for (const dy of [-sp / 3, 0, sp / 3]) for (const dx of [-sp / 3, 0, sp / 3]) s += alfa(x + dx, y + dy);
      const a = s / 9;
      if (a > (W < 600 ? 0.42 : 0.34)) out.push(x, y, a);   // en móvil, umbral más alto: sin puntos sueltos
    }
    pts = new Float32Array(out);
  };

  const draw = (now: number) => {
    const t = (now - t0) / 1000;
    lx += (mx - lx) * 0.12; ly += (my - ly) * 0.12;
    ctx.clearRect(0, 0, W, H);
    const bone = new Path2D(), ac = new Path2D(), R = Math.max(90, W * 0.09);
    for (let i = 0; i < pts.length; i += 3) {
      const x = pts[i], y = pts[i + 1], a = pts[i + 2];
      const d = Math.hypot(x - lx, y - ly);
      const lens = d < R ? Math.pow(1 - d / R, 2) : 0;
      const wave = reduced ? 0 : Math.sin(x * 0.012 - t * 1.1) * 0.08;
      const rad = sp * (0.3 + 0.12 * a + wave * a + lens * 0.32);
      const path = lens > 0.45 ? ac : bone;
      path.moveTo(x + rad, y); path.arc(x, y, Math.max(0.4, rad), 0, Math.PI * 2);
    }
    ctx.fillStyle = `rgba(${BONE},0.9)`; ctx.fill(bone);
    ctx.fillStyle = `rgb(${ACCENT})`; ctx.fill(ac);
  };
  const loop = (now: number) => { if (!on) return; draw(now); raf = requestAnimationFrame(loop); };

  const onMove = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; };
  const onLeave = () => { mx = my = -1e4; };
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerleave', onLeave);

  const io = new IntersectionObserver(([en]) => {
    if (en.isIntersecting && !reduced) { if (!on) { on = true; raf = requestAnimationFrame(loop); } }
    else { on = false; cancelAnimationFrame(raf); }
  });
  let rt = 0;
  const ro = new ResizeObserver(() => { clearTimeout(rt); rt = window.setTimeout(() => { muestrear(); draw(performance.now()); }, 150); });

  const iniciar = () => { muestrear(); draw(performance.now()); io.observe(canvas); ro.observe(canvas); };
  (document.fonts?.ready ?? Promise.resolve()).then(iniciar);
}
