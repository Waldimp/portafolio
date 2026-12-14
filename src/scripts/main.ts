import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { crearMorph } from './morph';

gsap.registerPlugin(ScrollTrigger, SplitText);
(window as unknown as { __wm: boolean }).__wm = true;   // el script principal arrancó (ver la red de seguridad en Base.astro)

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const estrecho = window.matchMedia('(max-width: 860px)').matches;
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const EXPO = 'expo.out';

/* ── Scroll suave ("cámara lenta") ───────────────────────── */
let lenis: Lenis | null = null;
if (!reduced) {
  lenis = new Lenis({ lerp: 0.075, wheelMultiplier: 0.9, touchMultiplier: 1.4 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis!.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}
const easeInOutCubic = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
$$<HTMLAnchorElement>('a[href^="#"]').forEach((a) =>
  a.addEventListener('click', (e) => {
    const h = a.getAttribute('href')!;
    const dest = h === '#contenido' ? document.body : $(h);
    if (!dest) return;
    e.preventDefault();
    // Deja aire arriba: la cabecera puede reaparecer al llegar.
    if (lenis) lenis.scrollTo(h === '#contenido' ? 0 : dest, { duration: 1.8, easing: easeInOutCubic, offset: h === '#contenido' ? 0 : -80 });
    else dest.scrollIntoView();
    const foco = h === '#contenido' ? $('#contenido')! : dest;
    foco.setAttribute('tabindex', '-1');
    foco.focus({ preventScroll: true });
  }),
);


/* ── Cabecera: sólida al bajar, se retira al avanzar, vuelve al subir ── */
{
  const hdr = $('.hdr')!;
  let last = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY, dy = y - last;
    hdr.classList.toggle('is-solid', y > 80);
    if (y < 140) hdr.classList.remove('is-away');
    else if (dy > 6) hdr.classList.add('is-away');
    else if (dy < -6) hdr.classList.remove('is-away');
    last = y;
  };
  if (lenis) lenis.on('scroll', onScroll); else window.addEventListener('scroll', onScroll, { passive: true });
  hdr.addEventListener('focusin', () => hdr.classList.remove('is-away'));
  onScroll();
}


/* ── Copiar correo ───────────────────────────────────────── */
$$<HTMLButtonElement>('[data-copy]').forEach((b) => {
  const label = $('[data-copy-label]', b)!, status = $('[data-copy-status]');
  const original = label.textContent;
  b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy!); }
    catch {
      // Sin portapapeles: seleccionar el correo para que se pueda copiar a mano.
      const r = document.createRange(); r.selectNodeContents(label);
      const s = getSelection(); s?.removeAllRanges(); s?.addRange(r);
      return;
    }
    label.textContent = b.dataset.copied!;
    if (status) status.textContent = b.dataset.copied!;
    setTimeout(() => { label.textContent = original; if (status) status.textContent = ''; }, 1800);
  });
});

/* ── Escena del hero: el retrato se convierte en el sistema ── */
const stageCanvas = $<HTMLCanvasElement>('[data-morph-canvas]');
const morph = stageCanvas ? crearMorph(stageCanvas, $('[data-ancla]')!, $('.stage-center')!, reduced) : null;

if (reduced) {
  // Sin movimiento, la transformación se muestra ya resuelta en un canvas estático bajo el hero.
  const est = $<HTMLCanvasElement>('[data-morph-static]');
  if (est) crearMorph(est, est, est, true).set(1);
  $$('[data-paso]').forEach((li) => li.classList.add('is-on'));
  $$('.step').forEach((s) => s.classList.add('is-on'));
  $$('[data-dots]').forEach((el) => el.classList.add('is-done'));   // sin máscara si no hay movimiento
} else {
  // El nombre entra con CSS desde el primer pintado; aquí solo el titular y los datos.
  const tl = gsap.timeline({ defaults: { ease: EXPO } });
  const claim = $('.hero .claim [data-split]');
  if (claim) {
    const sp = SplitText.create(claim, { type: 'lines', mask: 'lines', linesClass: 'ln', aria: 'none' });
    gsap.set(sp.lines, { yPercent: 105 });          // las líneas quedan bajo su máscara antes de mostrarse
    (claim as HTMLElement).style.visibility = 'visible';
    tl.from(sp.lines, { yPercent: 105, duration: 1.3, stagger: 0.08, immediateRender: true, onComplete: () => sp.revert() }, 0.45);
  }
  tl.to($$('.hero [data-fade]'), { opacity: 1, duration: 1.4, stagger: 0.09, ease: 'power2.out' }, 0.8);
}

/* ── Módulos diferidos: glifos, cifras y firma ───────────── */
// Cada módulo se prepara una sola vez: en un rato libre del navegador después de la entrada,
// o antes, si la sección se acerca a la pantalla. Así su trabajo inicial no cae en medio del scroll.
const previas: (() => void)[] = [];
const cuandoVisible = (el: Element, fn: () => void, margin = '400px') => {
  let hecho = false;
  const una = () => { if (hecho) return; hecho = true; io.disconnect(); fn(); };
  const io = new IntersectionObserver(([en]) => { if (en.isIntersecting) una(); }, { rootMargin: margin });
  io.observe(el);
  previas.push(una);
};
// Sin plazo: si el navegador nunca queda libre (p. ej. scroll continuo), no se fuerza nada
// y cada módulo se prepara al acercarse, como antes.
const enReposo = (fn: () => void) =>
  'requestIdleCallback' in window ? requestIdleCallback(fn) : setTimeout(fn, 300);
const prepararEnReposo = () => {
  const sig = previas.shift();
  if (!sig) return;
  enReposo(() => { sig(); prepararEnReposo(); });   // de a uno por rato libre: ninguna tarea larga
};
const alCargar = () => setTimeout(prepararEnReposo, reduced ? 0 : 2600);   // después de la entrada del hero
if (document.readyState === 'complete') alCargar(); else addEventListener('load', alCargar, { once: true });

type Glifo = { play(): void; pause(): void };
const glifos = new Map<string, Glifo>();
let crearGlifo: ((c: HTMLCanvasElement, id: string, r: boolean) => Glifo) | null = null;
const cargarGlifos = async () => {
  if (crearGlifo) return;
  ({ crearGlifo } = await import('./glifos'));
  $$<HTMLCanvasElement>('[data-glyph]').forEach((c) => glifos.set(c.dataset.glyph!, crearGlifo!(c, c.dataset.glyph!, reduced)));
  $$('.job').forEach((li) => { if (li.dataset.open === 'true') glifos.get(li.id.slice(2))?.play(); });
  const ioG = new IntersectionObserver((ents) => ents.forEach((en) => {
    const li = (en.target as HTMLElement).closest<HTMLElement>('.job')!;
    const g = glifos.get(li.id.slice(2));
    if (en.isIntersecting && li.dataset.open === 'true') g?.play(); else g?.pause();
  }), { rootMargin: '60px' });
  $$('.job-glyph').forEach((el) => ioG.observe(el));
};
const trabajo = $('#trabajo');
if (trabajo) cuandoVisible(trabajo, cargarGlifos, '600px');

const setJob = (li: HTMLElement, open: boolean) => {
  li.dataset.open = String(open);
  $('[data-job]', li)!.setAttribute('aria-expanded', String(open));
  $('.job-panel', li)!.toggleAttribute('inert', !open);
  const g = glifos.get(li.id.slice(2));
  if (open) g?.play(); else g?.pause();
};
$$('.job').forEach((li) => {
  $('[data-job]', li)!.addEventListener('click', () => {
    const abrir = li.dataset.open !== 'true';
    setJob(li, abrir);
    // Si el proyecto abierto quedó fuera de la vista, llevarlo con suavidad a la parte superior.
    const top = li.getBoundingClientRect().top;
    if (abrir && lenis && (top < 0 || top > innerHeight * 0.55)) lenis.scrollTo(li, { offset: -90, duration: 1.4, easing: easeInOutCubic });
  });
  $('.job-panel', li)!.addEventListener('transitionend', (e) => {
    if ((e as TransitionEvent).propertyName === 'grid-template-rows') ScrollTrigger.refresh();
  });
});

// En escritorio todas comparten tamaño de punto; en móvil cada una usa todo su ancho.
const maxCifra = Math.max(...$$<HTMLCanvasElement>('[data-cifra]').map((c) => c.dataset.cifra!.length));
$$<HTMLCanvasElement>('[data-cifra]').forEach((c) => cuandoVisible(c, async () => {
  const { crearCifra } = await import('./cifras');
  const cifra = crearCifra(c, c.dataset.cifra!, reduced, estrecho ? Math.max(4, c.dataset.cifra!.length) : maxCifra);
  if (reduced) return;
  ScrollTrigger.create({ trigger: c, start: 'top 88%', once: true, onEnter: () => cifra.play() });
}, '300px'));

/* ── Coreografía de la escena (ligada al scroll, en "cámara lenta") ──
   p = progreso del hero; m = progreso del morph (p 0.12→0.86)
   p 0.00–0.17  el texto del hero se retira
   p 0.09–0.30  el retrato viaja al centro mientras se condensa en un orbe que gira
   m 0.24–0.31  «En lo que trabajo ahora» aparece en grande encima del orbe
   m 0.33–0.40  después, el pie (qué es y para quién) aparece debajo
   m 0.44–0.54  el título sube a su sitio, el pie baja al suyo y el núcleo se asienta
   m 0.54–0.91  receptor (paso 1) → especialistas (paso 2) → abogado (paso 3)
   m 0.91–1.00  firma; luego un caso recorre el sistema
   Cada texto entra cuando llega su parte del diagrama, no antes.
   Todo se anima con opacity y transform: nada fuerza a recalcular el layout. */
const heroEl = $('[data-hero]'), ui = $('[data-morph]');
if (morph && heroEl && ui && !reduced) {
  const pasos = $$('[data-paso]', ui);
  const cab = $('.morph-head', ui), pie = $('.morph-pie', ui);
  const titulo = $('.morph-head .n', ui), fig = $('.morph-head > span', ui);
  const stage = $('.hero-stage', heroEl)!;
  const copia = $$('.hero-copy', heroEl);
  const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
  const UMBRAL = [0.56, 0.67, 0.8];   // cuándo nace cada paso (alineado con morph.ts)
  // Escribe estilos solo si cambian: el scroll llama a pintar() en cada cuadro.
  const previo = new WeakMap<HTMLElement, string>();
  const estilo = (el: HTMLElement | null, op: number, tr: string) => {
    if (!el) return;
    const clave = op.toFixed(3) + tr;
    if (previo.get(el) === clave) return;
    previo.set(el, clave);
    el.style.opacity = op.toFixed(3);
    el.style.transform = tr;
  };
  const ver = (el: HTMLElement | null, k: number) => estilo(el, k, k >= 1 ? '' : `translate3d(0,${((1 - k) * 14).toFixed(1)}px,0)`);
  // Geometría del título en grande, centrado sobre el núcleo; se mide al cargar y al cambiar el tamaño.
  // El pie hace lo mismo por debajo: aparece bajo el núcleo y baja a su lugar, abajo a la derecha.
  let geo = { dx: 0, dy: 0, s: 1 }, geoPie = { dx: 0, dy: 0, s: 1 };
  const medir = () => {
    if (!titulo || !pie) return;
    titulo.style.transform = ''; pie.style.transform = ''; previo.delete(titulo); previo.delete(pie);
    const st = stage.getBoundingClientRect(), r = titulo.getBoundingClientRect(), rp = pie.getBoundingClientRect(), nu = morph.nucleo();
    const movil = innerWidth < 860;
    const s = movil ? 1.9 : 2.7, sp = movil ? 1.1 : 1.35;
    geo = { s, dx: nu.x - (r.width * s) / 2 - (r.left - st.left), dy: nu.y - nu.r - 40 - r.height * s - (r.top - st.top) };
    geoPie = { s: sp, dx: nu.x - (rp.width * sp) / 2 - (rp.left - st.left), dy: nu.y + nu.r + (movil ? 64 : 96) - (rp.top - st.top) };
  };
  const enGrande = (g: number, k: typeof geo) => g <= 0 ? '' : `translate3d(${(k.dx * g).toFixed(1)}px,${(k.dy * g).toFixed(1)}px,0) scale(${(1 + (k.s - 1) * g).toFixed(3)})`;
  const pintar = (p: number) => {
    const kOut = clamp01(p / 0.17);
    // Solo opacidad y posición: el h1 sigue existiendo para los lectores de pantalla.
    copia.forEach((el) => { estilo(el, 1 - kOut, `translate3d(0,${(-56 * kOut).toFixed(1)}px,0)`); el.style.pointerEvents = kOut > 0.5 ? 'none' : ''; });
    const m = clamp01((p - 0.12) / 0.74);
    morph.setMover(clamp01((p - 0.09) / 0.21));
    morph.set(m);
    // Título: aparece en grande sobre el núcleo y luego sube a su lugar.
    // Uno y después el otro: primero el título, luego el pie; una pausa y ambos se van a su sitio.
    const kIn = clamp01((m - 0.24) / 0.07), kSube = m <= 0.44 ? 0 : 1 - Math.pow(1 - clamp01((m - 0.44) / 0.1), 3);
    const g = 1 - kSube;
    estilo(cab, kIn, '');
    estilo(titulo, 1, enGrande(g, geo));
    estilo(fig, kSube, '');
    estilo(pie, clamp01((m - 0.33) / 0.07), enGrande(g, geoPie));
    pasos.forEach((li, i) => ver(li, clamp01((m - UMBRAL[i]) / 0.08)));
    const activo = m < UMBRAL[1] ? 0 : m < UMBRAL[2] ? 1 : 2;
    pasos.forEach((li, i) => { li.classList.toggle('is-on', i === activo); li.classList.toggle('is-past', i < activo); });
    morph.firma(m >= 0.91);
  };
  ui.style.opacity = '1';   // la capa queda visible; cada pieza entra por su cuenta
  let ultimo = 0;
  medir(); pintar(0);
  ScrollTrigger.create({ trigger: heroEl, start: 'top top', end: 'bottom bottom', scrub: true, onUpdate: (s) => pintar((ultimo = s.progress)) });
  ScrollTrigger.addEventListener('refresh', () => { morph.relayout(); medir(); pintar(ultimo); });
}

const canvasF = $<HTMLCanvasElement>('[data-firma]');
if (canvasF) cuandoVisible(canvasF, async () => {
  const { crearFirma } = await import('./firma');
  crearFirma(canvasF, 'Walter Mejía', reduced);
}, '500px');

/* ── Matriz de herramientas: los puntos se imprimen al entrar ── */
const matrizEl = $('[data-matrix]');
if (matrizEl) {
  if (reduced) matrizEl.classList.add('is-in');
  else ScrollTrigger.create({ trigger: matrizEl, start: 'top 80%', once: true, onEnter: () => matrizEl.classList.add('is-in') });
}

/* ── Revelados por scroll ────────────────────────────────── */
if (!reduced) {
  // Titulares: de puntos a letra (máscara de puntos que crecen; ver global.css).
  $$('[data-dots]').forEach((el) => {
    ScrollTrigger.create({
      trigger: el, start: 'top 85%', once: true,
      onEnter: () => gsap.to(el, {
        '--dot': '6.6px', duration: 2.4, ease: 'power3.out',
        onComplete: () => el.classList.add('is-done'),
      }),
    });
  });

  // Lectura palabra a palabra: el color pasa de gris legible a blanco hueso.
  $$('[data-words]').forEach((el) => {
    const sp = SplitText.create(el, { type: 'words', aria: 'none' });
    gsap.fromTo(sp.words, { color: '#8c8a82' }, {
      color: '#eceae4', stagger: 0.05, ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 50%', scrub: 0.6 },
    });
  });

  $$('[data-fade]').forEach((el) => {
    if (el.closest('.hero')) return;
    gsap.fromTo(el, { opacity: 0, y: 26, filter: 'blur(6px)' }, {
      opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.4, ease: EXPO, clearProps: 'filter,transform',
      scrollTrigger: { trigger: el, start: 'top 92%', once: true },
    });
  });

  // Las filas de puntos se "imprimen" de izquierda a derecha, por pasos.
  $$('[data-rule]').forEach((el) => gsap.to(el, {
    clipPath: 'inset(0 0% 0 0)', duration: 1.6, ease: 'steps(40)',
    scrollTrigger: { trigger: el, start: 'top 92%', once: true },
  }));

  $$('[data-work]').forEach((list) => gsap.from($$('.job', list), {
    opacity: 0, y: 30, duration: 1.3, stagger: 0.08, ease: EXPO, clearProps: 'transform',
    scrollTrigger: { trigger: list, start: 'top 88%', once: true },
  }));


  const steps = $('[data-steps]');
  if (steps) {
    gsap.to('[data-steps-progress]', { clipPath: 'inset(0 0 0% 0)', ease: 'none', scrollTrigger: { trigger: steps, start: 'top 60%', end: 'bottom 60%', scrub: 0.4 } });
    $$('.step', steps).forEach((s) => ScrollTrigger.create({ trigger: s, start: 'top 60%', end: 'max', onToggle: (st) => s.classList.toggle('is-on', st.isActive) }));
  }
}

document.fonts?.ready.then(() => ScrollTrigger.refresh());
