import { loadPlaywright, launchChromium } from 'file:///C:/Users/User/.gemini/config/skills/web-clone/scripts/lib/playwright-loader.mjs';

const BASE = 'http://127.0.0.1:4173';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const results = [];
const check = (name, ok, extra = '') => { const line = `${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' — ' + extra : ''}`; results.push(line); console.log(line); };

const { chromium } = await loadPlaywright();
const browser = await launchChromium(chromium, { headless: true });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push('pageerror: ' + (e?.message || e)));
page.on('console', (m) => { if (m.type?.() === 'error') errors.push('console: ' + m.text()); });

async function waitFor(sel, timeoutMs = 20000) {
  const t0 = Date.now();
  while (Date.now() - t0 < timeoutMs) {
    const ok = await page.evaluate((s) => !!document.querySelector(s), sel);
    if (ok) return true;
    await wait(400);
  }
  return false;
}
async function clickSel(sel) {
  return page.evaluate((s) => { const el = document.querySelector(s); if (!el) return false; el.click(); return true; }, sel);
}
const VK = { Escape: 27, ArrowRight: 39, ArrowLeft: 37 };
async function pressKey(key) {
  if (page.keyboard?.press) { await page.keyboard.press(key); return; }
  if (page.connection?.send) {
    const vk = VK[key] || 0;
    await page.connection.send('Input.dispatchKeyEvent', { type: 'keyDown', key, code: key, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk });
    await page.connection.send('Input.dispatchKeyEvent', { type: 'keyUp', key, code: key, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk });
    return;
  }
  await page.evaluate((k) => document.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true })), key);
}

// --- Morphing Dialog sur /rooms ---
await page.goto(BASE + '/rooms', { waitUntil: 'load', timeout: 30000 });
check('rooms: bouton aperçu rapide injecté', await waitFor('.palmera-quick-btn'));
await wait(1800); // hydratation React terminée : le noeud bouton est stable, comme pour un visiteur réel
await page.evaluate(() => document.querySelector('.palmera-quick-btn')?.focus());
await clickSel('.palmera-quick-btn');
await wait(450);

let st = await page.evaluate(() => {
  const d = document.getElementById('palmera-morph-dialog');
  return d ? {
    tag: d.tagName, open: d.open, modal: d.matches(':modal'),
    role: d.getAttribute('role'), ariaModal: d.getAttribute('aria-modal'),
    closedby: d.getAttribute('closedby'), labelledby: d.getAttribute('aria-labelledby'),
    titleTag: document.getElementById('pm-title')?.tagName,
    activeInside: !!d.contains(document.activeElement),
    activeId: document.activeElement?.id || '',
  } : null;
});
check('morph: element <dialog> natif', !!st && st.tag === 'DIALOG', JSON.stringify(st));
check('morph: open + :modal', !!st && st.open && st.modal);
check('morph: pas de role/aria-modal manuel', !!st && st.role === null && st.ariaModal === null);
check('morph: closedby=any + aria-labelledby', !!st && st.closedby === 'any' && st.labelledby === 'pm-title');
check('morph: titre en h1', !!st && st.titleTag === 'H1');
check('morph: focus deplace dans le dialog', !!st && st.activeInside, 'active=' + st?.activeId);

await pressKey('Escape');
await wait(350);
st = await page.evaluate(() => { const d = document.getElementById('palmera-morph-dialog'); return { open: d?.open, focusBackOnQuick: document.activeElement?.classList.contains('palmera-quick-btn') }; });
check('morph: Echap ferme', st.open === false);
check('morph: focus retour au bouton d origine', st.focusBackOnQuick === true);

await clickSel('.palmera-quick-btn');
await wait(350);
await page.mouse.move(8, 8);
await page.mouse.down();
await page.mouse.up();
await wait(350);
st = await page.evaluate(() => document.getElementById('palmera-morph-dialog')?.open);
check('morph: clic exterieur ferme (light dismiss)', st === false, 'open=' + st);

await clickSel('.palmera-quick-btn');
await wait(350);
await clickSel('#pm-close');
await wait(350);
st = await page.evaluate(() => document.getElementById('palmera-morph-dialog')?.open);
check('morph: bouton Fermer ferme', st === false);

// --- Lightbox sur /gallery ---
await page.goto(BASE + '/gallery', { waitUntil: 'load', timeout: 30000 });
check('gallery: images cliquables injectees', await waitFor('.palmera-gallery-clickable'));
await wait(1800); // laisser passer les timers d'enhance (240/750/1500 ms) + hydratation React, comme un visiteur réel
for (let attempt = 0; attempt < 5; attempt++) {
  const opened = await page.evaluate(() => {
    const el = [...document.querySelectorAll('.palmera-gallery-clickable')].find((i) => i.getBoundingClientRect().width > 0);
    if (!el) return false;
    el.click();
    return true;
  });
  await wait(450);
  const isOpen = await page.evaluate(() => !!document.getElementById('palmera-lightbox')?.open);
  if (isOpen) break;
  if (attempt === 4) check('gallery: tentative ouverture lightbox', false, 'opened=' + opened);
}
let lb = await page.evaluate(() => {
  const d = document.getElementById('palmera-lightbox');
  return d ? { tag: d.tagName, open: d.open, modal: d.matches(':modal'), closedby: d.getAttribute('closedby'), count: document.getElementById('plb-count')?.textContent, activeInside: !!d.contains(document.activeElement) } : { exists: false, clickables: document.querySelectorAll('.palmera-gallery-clickable').length, path: location.pathname };
});
check('lightbox: <dialog> natif open modal', !!lb && lb.tag === 'DIALOG' && lb.open && lb.modal, JSON.stringify(lb));
check('lightbox: closedby=any', !!lb && lb.closedby === 'any');
check('lightbox: focus dans le dialog', !!lb && lb.activeInside);
const before = lb?.count;
await pressKey('ArrowRight');
await wait(300);
const after = await page.evaluate(() => document.getElementById('plb-count')?.textContent);
check('lightbox: fleche droite change de photo', before !== after, `${before} -> ${after}`);
await pressKey('Escape');
await wait(350);
lb = await page.evaluate(() => document.getElementById('palmera-lightbox')?.open);
check('lightbox: Echap ferme', lb === false);

console.log(results.join('\n'));
console.log('console/page errors:', errors.length ? errors.slice(0, 8).join(' | ') : 'aucune');
await browser.close();
const fails = results.filter((r) => r.startsWith('FAIL')).length;
console.log(`RESULT: ${results.length - fails}/${results.length} PASS`);
process.exit(fails ? 1 : 0);
