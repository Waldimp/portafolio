import { test, expect, type Page } from '@playwright/test';

// Ya no hay precarga; se conserva el helper por compatibilidad.
const sinPrecarga = async (_page: Page) => {};
const erroresDeConsola = (page: Page) => {
  const errs: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  page.on('pageerror', (e) => errs.push(String(e)));
  return errs;
};

test.describe('carga y SEO', () => {
  for (const [ruta, lang, h1] of [['/', 'es', 'Walter'], ['/en/', 'en', 'Walter']] as const) {
    test(`${ruta} carga sin errores y con metadatos completos`, async ({ page }) => {
      await sinPrecarga(page);
      const errs = erroresDeConsola(page);
      const res = await page.goto(ruta);
      expect(res?.status()).toBe(200);
      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      await expect(page.locator('h1')).toContainText(h1);
      await expect(page.locator('h1')).toContainText('Mejía');
      expect(await page.title()).toMatch(/Walter Mejía \| Full Stack Engineer · (Agentes de IA|AI Agents)/);
      const desc = await page.locator('meta[name="description"]').getAttribute('content');
      expect(desc!.length).toBeGreaterThan(110);
      expect(desc!.length).toBeLessThan(170);
      await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
      await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(3);
      await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
      const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
      expect(ld.mainEntity['@type']).toBe('Person');
      expect(ld.mainEntity.sameAs[0]).toContain('linkedin.com/in/waltermejiadev');
      // un solo h1 y jerarquía coherente
      await expect(page.locator('h1')).toHaveCount(1);
      expect(await page.locator('h2').count()).toBeGreaterThanOrEqual(3);
      // todas las imágenes/canvas decorativos están ocultos a lectores de pantalla
      for (const c of await page.locator('canvas').all()) {
        expect(await c.evaluate((el) => !!el.closest('[aria-hidden="true"]'))).toBe(true);
      }
      await page.waitForTimeout(800);
      expect(errs).toEqual([]);
    });
  }

  test('recursos estáticos responden', async ({ request }) => {
    for (const r of ['/robots.txt', '/sitemap-index.xml', '/favicon.svg', '/og.png', '/og-en.png', '/cv-walter-mejia.pdf', '/cv-walter-mejia-en.pdf', '/llms.txt', '/site.webmanifest', '/apple-touch-icon.png']) {
      const res = await request.get(r);
      expect(res.status(), r).toBe(200);
    }
  });

  test('404 tiene su propia página', async ({ page }) => {
    const res = await page.goto('/no-existe');
    expect(res?.status()).toBe(404);
    await expect(page.locator('h1')).toContainText('404');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
  });
});

test.describe('interacción', () => {
  test.beforeEach(async ({ page }) => { await sinPrecarga(page); await page.goto('/'); });

  test('el retrato y los glifos dibujan puntos', async ({ page }) => {
    const pintado = (sel: string) => page.locator(sel).first().evaluate((c: HTMLCanvasElement) => {
      const d = c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data;
      let n = 0; for (let i = 3; i < d.length; i += 4 * 17) if (d[i] > 0) n++;
      return n;
    });
    // Con la suite en paralelo la máquina va más lenta: se reintenta en vez de esperar un tiempo fijo.
    await expect.poll(() => pintado('[data-morph-canvas]'), { timeout: 10000 }).toBeGreaterThan(500);
    await page.locator('#p-orquestador').scrollIntoViewIfNeeded();
    await expect.poll(() => pintado('[data-glyph="orquestador"]'), { timeout: 10000 }).toBeGreaterThan(50);
  });

  test('acordeón de proyectos: abre, cierra y gestiona inert/aria', async ({ page }) => {
    const li = page.locator('#p-cleay');
    const btn = li.locator('[data-job]');
    await btn.scrollIntoViewIfNeeded();
    await expect(btn).toHaveAttribute('aria-expanded', 'false');
    await expect(li.locator('.job-panel')).toHaveAttribute('inert', '');
    await btn.click();
    await expect(btn).toHaveAttribute('aria-expanded', 'true');
    await expect(li.locator('.job-panel')).not.toHaveAttribute('inert', '');
    await expect(li.getByText('92%')).toBeVisible({ timeout: 4000 });
    await btn.click();
    await expect(btn).toHaveAttribute('aria-expanded', 'false');
  });

  test('cambio de idioma lleva a la versión en inglés y vuelve', async ({ page }) => {
    await page.locator('.lang').click();
    await expect(page).toHaveURL(/\/en\/$/);
    await expect(page.locator('.hero .claim')).toContainText('AI agents');
    await page.locator('.lang').click();
    await expect(page).toHaveURL(/\/$/);
  });

  test('los enlaces de contacto son correctos', async ({ page }) => {
    await expect(page.locator('a.contact-big')).toHaveAttribute('href', 'mailto:waltermejia61@hotmail.com');
    const li = page.locator('a[href*="linkedin.com"]');
    await expect(li).toHaveAttribute('target', '_blank');
    await expect(li).toHaveAttribute('rel', /noopener/);
    const cv = page.locator('a[href="/cv-walter-mejia.pdf"]');
    await expect(cv).toHaveAttribute('target', '_blank');
    await expect(cv).not.toHaveAttribute('download', /.*/);
  });

  test('copiar correo muestra confirmación', async ({ page, context, browserName }) => {
    test.skip(browserName !== 'chromium');
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    const b = page.locator('[data-copy]');
    await b.scrollIntoViewIfNeeded();
    await b.click();
    await expect(b).toContainText(/Copiado/);
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('waltermejia61@hotmail.com');
  });

  test('el ancla de navegación desplaza hasta la sección', async ({ page, isMobile }) => {
    test.skip(isMobile, 'la navegación central se oculta en móvil');
    await page.locator('.hdr-mid a[href="#metodo"]').click();
    await page.waitForTimeout(2600);
    const top = await page.locator('#metodo').evaluate((el) => el.getBoundingClientRect().top);
    // queda con ~80 px de aire arriba para la cabecera
    expect(top).toBeGreaterThan(40);
    expect(top).toBeLessThan(140);
  });

  test('la cabecera se vuelve sólida al bajar y vuelve al subir', async ({ page }) => {
    await page.evaluate(() => window.scrollTo(0, 1600));
    await page.waitForTimeout(600);
    await expect(page.locator('.hdr')).toHaveClass(/is-solid/);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(600);
    await expect(page.locator('.hdr')).not.toHaveClass(/is-solid/);
  });

  test('no hay desbordamiento horizontal', async ({ page }) => {
    for (const y of [0, 0.25, 0.5, 0.75, 1]) {
      await page.evaluate((p) => window.scrollTo(0, document.documentElement.scrollHeight * p), y);
      await page.waitForTimeout(250);
      const sobra = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(sobra).toBeLessThanOrEqual(0);
    }
  });

  test('todo el contenido termina visible tras recorrer la página', async ({ page }) => {
    const H = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < H; y += 400) { await page.evaluate((v) => window.scrollTo(0, v), y); await page.waitForTimeout(90); }
    await page.waitForTimeout(2200);
    const ocultos = await page.evaluate(() => [...document.querySelectorAll('[data-fade], .job, .step')]
      .filter((el) => Number(getComputedStyle(el).opacity) < 0.95).map((el) => el.className));
    expect(ocultos).toEqual([]);
  });
});

test.describe('accesibilidad y movimiento', () => {
  test('con movimiento reducido el contenido es visible sin animaciones', async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    const errs = erroresDeConsola(page);
    await page.goto('/');
    const op = await page.locator('[data-fade]').evaluateAll((els) => els.map((e) => getComputedStyle(e).opacity));
    expect(op.every((o) => o === '1')).toBe(true);
    await expect(page.locator('html')).not.toHaveClass(/lenis/);
    // la transformación se muestra resuelta: diagrama estático dibujado y los tres pasos visibles
    await expect(page.locator('[data-morph-static]')).toBeVisible();
    const pintado = await page.locator('[data-morph-static]').evaluate((c: HTMLCanvasElement) => {
      const d = c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data;
      let n = 0; for (let i = 3; i < d.length; i += 4 * 13) if (d[i] > 0) n++; return n;
    });
    expect(pintado).toBeGreaterThan(300);
    await expect(page.locator('[data-paso].is-on')).toHaveCount(3);
    expect(errs).toEqual([]);
    await ctx.close();
  });

  test('saltar al contenido funciona con teclado', async ({ page, isMobile }) => {
    test.skip(isMobile);
    await sinPrecarga(page);
    await page.goto('/');
    await page.keyboard.press('Tab');
    await expect(page.locator('.skip')).toBeFocused();
  });

  test('el nombre y el titular son visibles en menos de 2.5 s', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(2500);
    const op = await page.locator('[data-hero-name] .rv-line > span').evaluateAll((els) => els.map((e) => e.getBoundingClientRect().height > 0 && getComputedStyle(e).transform));
    expect(op.every((t) => t === 'none' || t === 'matrix(1, 0, 0, 1, 0, 0)')).toBe(true);
  });

  test('las cifras en puntos se dibujan y tienen texto accesible', async ({ page }) => {
    await page.goto('/');
    await page.locator('#cifras').scrollIntoViewIfNeeded();
    await page.waitForTimeout(2500);
    const n = await page.locator('[data-cifra]').count();
    expect(n).toBe(3);
    await expect(page.locator('#cifras .sr-only').first()).toHaveText(/^5\+ /);
  });

  test('el interludio pasa de retrato a sistema y enciende los tres pasos', async ({ page }) => {
    await page.goto('/');
    const geo = await page.locator('[data-hero]').evaluate((m: HTMLElement) => ({ top: m.offsetTop, h: m.offsetHeight }));
    const vh = await page.evaluate(() => innerHeight);
    for (let y = 0; y <= geo.top + geo.h - vh; y += 250) { await page.evaluate((v) => window.scrollTo(0, v), y); await page.waitForTimeout(40); }
    await page.evaluate((v) => window.scrollTo(0, v), geo.top + (geo.h - vh) * 0.97);
    await page.waitForTimeout(1500);
    await expect(page.locator('[data-paso="2"]')).toHaveClass(/is-on/);
    const acento = await page.locator('[data-morph-canvas]').evaluate((c: HTMLCanvasElement) => {
      const d = c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data;
      let n = 0; for (let i = 0; i < d.length; i += 4 * 7) if (d[i] > 200 && d[i + 1] < 130 && d[i + 3] > 0) n++;
      return n;
    });
    expect(acento).toBeGreaterThan(20);   // la firma humana (acento) está dibujada
  });

  test('los titulares "de puntos a letra" terminan sin máscara', async ({ page }) => {
    await page.goto('/');
    const H = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < H; y += 400) { await page.evaluate((v) => window.scrollTo(0, v), y); await page.waitForTimeout(60); }
    await page.waitForTimeout(2400);
    const sinTerminar = await page.locator('[data-dots]').evaluateAll((els) => els.filter((e) => !e.classList.contains('is-done')).length);
    expect(sinTerminar).toBe(0);
  });

  test('la versión en inglés ofrece el CV en inglés', async ({ page }) => {
    await page.goto('/en/');
    await expect(page.locator('a[href="/cv-walter-mejia-en.pdf"]')).toHaveAttribute('target', '_blank');
  });

  test('al bajar, el texto del hero se retira y aparece la transformación', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(800);
    const geo = await page.locator('[data-hero]').evaluate((m: HTMLElement) => ({ h: m.offsetHeight }));
    for (let y = 0; y <= geo.h * 0.25; y += 200) { await page.evaluate((v) => window.scrollTo(0, v), y); await page.waitForTimeout(40); }
    await page.waitForTimeout(800);
    const op = await page.locator('h1.hero-copy').evaluate((e) => Number(getComputedStyle(e).opacity));
    const ui = await page.locator('[data-morph]').evaluate((e) => Number(getComputedStyle(e).opacity));
    expect(op).toBeLessThan(0.05);
    expect(ui).toBeGreaterThan(0.95);
  });

  test('un solo retrato en la página (sin canvas duplicado)', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('[data-retrato]')).toHaveCount(0);
    await expect(page.locator('[data-morph-canvas]')).toHaveCount(1);
  });
});
