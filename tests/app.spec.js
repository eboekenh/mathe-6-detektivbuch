const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;
const data = require('../answers.json');
const book = require('../book.json');

// any uncaught script error fails the test
let pageErrors = [];
test.beforeEach(({ page }) => { pageErrors = []; page.on('pageerror', e => pageErrors.push(String(e))); });
test.afterEach(() => { expect(pageErrors).toEqual([]); });

async function start(page, hash = '') {
  // a promotion opens a dialog; learners close it and go on
  await page.addLocatorHandler(page.getByRole('button', { name: 'Weiter ermitteln' }), b => b.click());
  await page.goto('/' + hash);
  await page.getByPlaceholder('Name eingeben').fill('Testkind');
  await page.getByRole('button', { name: 'Anlegen' }).click();
  await expect(page.locator('#picker')).toHaveCount(0);
}
const card = (page, id) => page.locator(`[data-card="${id}"]`);
async function answer(page, id, text) {
  await card(page, id).locator('input[data-r]').fill(text);
  await card(page, id).getByRole('button', { name: 'Prüfen' }).click();
}

test('a new learner can open a case file and sees one case', async ({ page }) => {
  await start(page);
  await expect(page.locator('h1')).toContainText('Mathe-Detektiv');
  await expect(page.locator('.file')).toHaveCount(1);
  for (const h of ['#k1', '#statistik', '#abzeichen', '#gefuehl']) { await page.goto('/' + h); await expect(page.locator('#app')).not.toBeEmpty(); }
});

test('every model answer is accepted by the answer check', async ({ page }) => {
  test.setTimeout(240000);
  await start(page);
  const secs = book.toc.map((t, i) => ({ ...t, to: book.toc[i + 1] ? book.toc[i + 1].page - 1 : 42 })).filter(t => t.kind === 'section');
  let n = 1;
  await page.goto('/#k1');
  await answer(page, '10-0', data.answers['10-0']);
  await expect(card(page, '10-0').locator('.fb.good')).toBeVisible();
  for (let i = 0; i < secs.length; i++) {
    const ids = Object.keys(data.checks).filter(id => +id.split('-')[0] >= secs[i].page && +id.split('-')[0] <= secs[i].to);
    if (!ids.length) continue;
    await page.goto('/#k1-' + (i + 1));
    for (const id of ids) { await answer(page, id, data.answers[id].replace(/\n/g, ', ')); await expect(card(page, id).locator('.fb.good'), id).toBeVisible(); n++; }
  }
  expect(n).toBe(Object.keys(data.checks).length);
});

test('a wrong answer shows a hint but never the result', async ({ page }) => {
  await start(page, '#k1-4');
  await answer(page, '17-4', '4');
  await expect(card(page, '17-4').locator('.fb.bad')).toBeVisible();
  await expect(card(page, '17-4').locator('.hintbox')).toHaveCount(1);
  await expect(card(page, '17-4').locator('.tafel')).toHaveCount(0);
  await answer(page, '17-4', '8');
  await expect(card(page, '17-4').locator('.fb.good')).toBeVisible();
});

test('partly correct answers name the parts to look at again', async ({ page }) => {
  await start(page, '#k1-4');
  await answer(page, '17-1', 'a) 4, b) 5');
  await expect(card(page, '17-1').locator('.fb.mid')).toContainText('Richtig: a). Noch einmal ansehen: b). Es fehlt noch: c), d).');
});

test('common ways of writing an answer are accepted', async ({ page }) => {
  await start(page, '#k1-8');
  await answer(page, '29-1', 'a) 2^4 * 3, b) 72 = 2³ · 3², c) 2·2·5·5, d) 2·3²·7, e) 2²·3²·5');
  await expect(card(page, '29-1').locator('.fb.good')).toBeVisible();
  await page.goto('/#k1-4');
  await answer(page, '16-8', 'ggT(18, 30) = 6, ggT(28, 42) = 14, ggT(32, 48) = 16');
  await expect(card(page, '16-8').locator('.fb')).toBeVisible();
  await answer(page, '16-8', 'a) ggT(18, 30) = 6, b) ggT(28, 42) = 14, c) ggT(32, 48) = 16');
  await expect(card(page, '16-8').locator('.fb.good')).toBeVisible();
  await page.goto('/#k1-8');
  await answer(page, '28-7', 'a) 4 · 9, b) 2·2·3·5, c) 2·3·3·5');
  await expect(card(page, '28-7').locator('.fb.mid')).toContainText('Noch einmal ansehen: a)');
});

test('gaps in a task can be filled and checked', async ({ page }) => {
  await start(page, '#k1-2');
  const b = card(page, '13-4').locator('input.blank');
  for (const [i, w] of ['Teiler', 'Vielfaches', 'Teiler', 'Teiler'].entries()) await b.nth(i).fill(w);
  await card(page, '13-4').getByRole('button', { name: 'Prüfen' }).click();
  await expect(card(page, '13-4').locator('.fb.mid')).toContainText('3 von 4');
});

test('progress survives a reload', async ({ page }) => {
  await start(page, '#k1-2');
  await answer(page, '13-5', '48');
  await expect(page.locator('#hXp')).toContainText('15 XP');
  await expect(page.locator('#saveState')).toContainText('nur in diesem Browser');
  await page.reload();
  await expect(page.locator('#hXp')).toContainText('15 XP');
});

test('solutions need the teacher password; the chapter test has no hints', async ({ page }) => {
  await start(page, '#k1-13');
  await expect(card(page, '38-2').getByRole('button', { name: 'Ich brauche einen Tipp' })).toHaveCount(0);
  await page.goto('/#k1-2');
  await card(page, '13-5').getByRole('button', { name: /Lösung zeigen/ }).click();
  await expect(page.locator('#pin1')).toBeFocused();
  await page.locator('#pin1').fill('geheim'); await page.locator('#pin2').fill('geheim');
  await page.getByRole('button', { name: 'Speichern' }).click();
  await expect(card(page, '13-5').locator('.tafel')).toContainText('48');
});

test('nothing is sent anywhere except the web font request', async ({ page, baseURL }) => {
  const other = []; page.on('request', r => { const u = new URL(r.url()); if (!r.url().startsWith(baseURL) && !/^(data|blob):/.test(r.url()) && !/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) other.push(r.url()); });
  await start(page, '#k1-2'); await answer(page, '13-5', '48');
  expect(other).toEqual([]);
});

for (const width of [360, 768]) test(`no sideways scrolling at ${width}px`, async ({ page }) => {
  await page.setViewportSize({ width, height: 800 });
  await start(page);
  for (const h of ['#start', '#k1', '#k1-2', '#k1-6', '#k1-7', '#statistik']) { await page.goto('/' + h); expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), h).toBeLessThanOrEqual(0); }
});

test('no serious accessibility violations on the main views', async ({ page }) => {
  await start(page);
  for (const h of ['#start', '#k1', '#k1-2']) {
    await page.goto('/' + h);
    const r = await new AxeBuilder({ page }).analyze();
    expect(r.violations.filter(v => ['serious', 'critical'].includes(v.impact)).map(v => v.id + ': ' + v.nodes.slice(0,3).map(n => n.target + ' ' + (n.any[0] || {}).message).join(' | ')), h).toEqual([]);
  }
});
