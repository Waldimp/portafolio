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
    tl.from(sp.lines, { yPercent: 105, duration: 1.3, stagger: 0.08, onComplete: () => sp.revert() }, 0.45);
  }
  tl.to($$('.hero [data-fade]'), { opacity: 1, duration: 1.4, stagger: 0.09, ease: 'power2.out' }, 0.8);
}

/* ── Módulos diferidos: glifos, cifras y firma ───────────── */
const cuandoVisible = (el: Element, fn: () => void, margin = '400px') => {
  const io = new IntersectionObserver(([en]) => { if (en.isIntersecting) { io.disconnect(); fn(); } }, { rootMargin: margin });
  io.observe(el);
};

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
   0.00–0.28  el texto del hero se retira despacio
   0.14–0.38  cuando el texto va a medio camino, el retrato viaja al centro
   0.30–0.68  la cara se reorganiza en el orquestador
   0.72–1.00  el abogado firma (sello) y un caso recorre el sistema */
const heroEl = $('[data-hero]'), ui = $('[data-morph]');
if (morph && heroEl && ui && !reduced) {
  const pasos = $$('[data-paso]', ui);
  const copia = $$('.hero-copy', heroEl);
  const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
  ScrollTrigger.create({
    trigger: heroEl, start: 'top top', end: 'bottom bottom', scrub: true,
    onUpdate: (s) => {
      const p = s.progress;
      const kOut = clamp01(p / 0.28);
      // Solo opacidad y posición: el h1 sigue existiendo para los lectores de pantalla.
      copia.forEach((el) => { el.style.opacity = String(1 - kOut); el.style.transform = `translate3d(0,${-56 * kOut}px,0)`; el.style.pointerEvents = kOut > 0.5 ? 'none' : ''; });
      ui.style.opacity = String(clamp01((p - 0.2) / 0.1));
      morph.setMover(clamp01((p - 0.14) / 0.24));
      morph.set(clamp01((p - 0.3) / 0.38));
      const activo = p < 0.42 ? 0 : p < 0.72 ? 1 : 2;
      pasos.forEach((li, i) => { li.classList.toggle('is-on', i === activo); li.classList.toggle('is-past', i < activo); });
      morph.firma(activo === 2);
    },
  });
  pasos[0]?.classList.add('is-on');
  ScrollTrigger.addEventListener('refresh', () => morph.relayout());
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
