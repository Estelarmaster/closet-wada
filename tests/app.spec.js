// Recorridos principales de la app. Cada prueba arranca con el almacenamiento vacío.
const { test, expect } = require('@playwright/test');
const path = require('path');

const FOTO = path.join(__dirname, 'fixtures', 'camisa-rayas.jpg');

// Junta los errores de JavaScript de la página para revisarlos al final de cada prueba
let errores = [];
test.beforeEach(async ({ page }) => {
  errores = [];
  page.on('pageerror', e => errores.push(e.message));
});
test.afterEach(async () => {
  expect(errores, 'errores de JavaScript en la página').toEqual([]);
});

async function abrir(page, { conBienvenida = false } = {}) {
  if (!conBienvenida) {
    await page.addInitScript(() => {
      localStorage.setItem('closet-wada-onboarded', '1');
      localStorage.setItem('closet-wada-coach', '1');
    });
  }
  await page.goto('/index.html');
  await page.waitForFunction(() => typeof S !== 'undefined' && S.loaded);
}

async function registrarPrenda(page, { tipo = 'top' } = {}) {
  await page.setInputFiles('#in-gallery', FOTO);
  await page.waitForSelector('[data-action=cut-auto]');
  await page.click('[data-action=cut-auto]');
  await page.click('[data-action=cut-next]');
  await page.waitForSelector('[data-action=draft-cat]');
  for (let k = 0; k < 6; k++) {
    const b = page.locator('[data-action=confirm-color]');
    if (!(await b.count())) break;
    await b.first().click();
  }
  await page.click(`[data-action=draft-cat][data-cat=${tipo}]`);
  await page.click('[data-action=to-look]');
  await page.click('[data-action=save-draft]');
  await page.waitForFunction(n => S.garments.length >= n, 1);
}

test('la bienvenida sale la primera vez y no vuelve', async ({ page }) => {
  await abrir(page, { conBienvenida: true });
  await expect(page.locator('#onb')).toBeVisible();
  for (let k = 0; k < 3; k++) await page.click('.onb-next');
  await expect(page.locator('[data-onb=explore]')).toBeVisible();
  await page.click('[data-onb=explore]');
  await expect(page.locator('#onb')).toHaveCount(0);
  await expect(page.locator('#tab-combine')).toHaveAttribute('aria-selected', 'true');
  await page.reload();
  await page.waitForFunction(() => S.loaded);
  await page.waitForTimeout(500);
  await expect(page.locator('#onb')).toHaveCount(0);
});

test('el clóset de ejemplo carga las 53 prendas reales', async ({ page }) => {
  await abrir(page);
  await page.waitForFunction(() => DEMO.length === 53);
  expect(await page.evaluate(() => pool().length)).toBe(53);
  await expect(page.locator('#view .card').first()).toBeVisible();
});

test('registrar una prenda: recortar, confirmar color y guardar', async ({ page }) => {
  await abrir(page);
  await registrarPrenda(page);
  const g = await page.evaluate(() => S.garments[0]);
  expect(g.category).toBe('top');
  expect(g.colors.length).toBeGreaterThan(0);
  expect(g.assetId).toMatch(/^local:/);
  await expect(page.locator('#sheet')).toContainText('Ideas');
});

test('los buscadores no escriben al revés', async ({ page }) => {
  await abrir(page);
  await page.evaluate(() => A.imagine());
  await page.click('#i-search');
  await page.keyboard.type('blue', { delay: 30 });
  await expect(page.locator('#i-search')).toHaveValue('blue');
  await page.keyboard.press('Escape');

  await page.evaluate(() => openSheet('pick', { lab: W[10].lab, q: '' }));
  await page.click('#p-search');
  await page.keyboard.type('rose', { delay: 30 });
  await expect(page.locator('#p-search')).toHaveValue('rose');
  await page.keyboard.press('Escape');

  const vistas = [['#tab-closet', '#f-search', 'falda'], ['#tab-dict', '#f-dict', 'calma'], ['#tab-combine', '#f-dq', 'azul']];
  for (const [tab, campo, texto] of vistas) {
    await page.click(tab);
    await page.click(campo);
    await page.keyboard.type(texto, { delay: 30 });
    await expect(page.locator(campo)).toHaveValue(texto);
  }
});

test('probador: fijar una prenda y completar con Wada', async ({ page }) => {
  await abrir(page);
  await page.waitForFunction(() => DEMO.length === 53);
  await page.click('#tab-combine');
  await page.waitForSelector('#dr .dr-row');
  const arriba = await page.evaluate(() => S.dr.sel.top);
  await page.click('[data-action=dr-pin][data-row=top]');
  await expect(page.locator('.dr-row[data-row=top]')).toHaveClass(/pinned/);
  await page.click('[data-action=dr-magic]');
  await page.waitForTimeout(800);
  expect(await page.evaluate(() => S.dr.sel.top)).toBe(arriba);
  await expect(page.locator('.dr-match b')).toContainText(/Combinación N\.º|Mezcla libre/);
});

test('copia de seguridad: exportar y volver a importar', async ({ page, browser }) => {
  await abrir(page);
  await registrarPrenda(page);
  await page.keyboard.press('Escape');
  await page.evaluate(() => A['backup-open']());
  const [descarga] = await Promise.all([page.waitForEvent('download'), page.click('[data-action=bk-export]')]);
  expect(descarga.suggestedFilename()).toMatch(/^closet-wada-\d{4}-\d{2}-\d{2}\.json$/);
  const archivo = await descarga.path();
  const copia = JSON.parse(require('fs').readFileSync(archivo, 'utf8'));
  expect(copia.app).toBe('closet-wada');
  expect(copia.garments).toHaveLength(1);
  expect(copia.garments[0].photo).toMatch(/^data:image\//);

  // Un "celular nuevo": otro contexto con el almacenamiento vacío
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, acceptDownloads: true });
  const nuevo = await ctx.newPage();
  nuevo.on('pageerror', e => errores.push(e.message));
  await abrir(nuevo);
  expect(await nuevo.evaluate(() => S.garments.length)).toBe(0);
  await nuevo.evaluate(() => A['backup-open']());
  await nuevo.setInputFiles('#in-backup', archivo);
  await nuevo.click('[data-action=bk-import]');
  await nuevo.waitForFunction(() => S.garments.length === 1);
  const g = await nuevo.evaluate(() => S.garments[0]);
  expect(g.assetId).toMatch(/^local:/);
  await expect(nuevo.locator('#sheet')).toContainText('Listo: 1 prenda');

  // Importar dos veces no duplica
  await nuevo.setInputFiles('#in-backup', archivo);
  await nuevo.click('[data-action=bk-import]');
  await expect(nuevo.locator('#sheet')).toContainText('ya estaba');
  expect(await nuevo.evaluate(() => S.garments.length)).toBe(1);
  await ctx.close();
});

test('todas las pestañas abren sin errores en modo oscuro', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  await abrir(page);
  for (const t of ['#tab-closet', '#tab-combine', '#tab-dict', '#tab-saved']) {
    await page.click(t);
    await expect(page.locator(t)).toHaveAttribute('aria-selected', 'true');
  }
});
