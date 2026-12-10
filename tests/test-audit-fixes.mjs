import { loadPlaywright, launchChromium } from 'file:///C:/Users/User/.gemini/config/skills/web-clone/scripts/lib/playwright-loader.mjs';

const BASE = 'http://127.0.0.1:4173';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const results = [];
const check = (name, ok, extra = '') => { const l = `${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' — ' + extra : ''}`; results.push(l); console.log(l); };
const { chromium } = await loadPlaywright();
const browser = await launchChromium(chromium, { headless: true });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
async function keyEvent(type, key, code, vk) { await page.connection.send('Input.dispatchKeyEvent', { type, key, code, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk }); }
async function waitFor(sel, timeoutMs = 20000) { const t0 = Date.now(); while (Date.now() - t0 < timeoutMs) { if (await page.evaluate((s) => !!document.querySelector(s), sel)) return true; await wait(400); } return false; }

// --- Accueil : lang, noms de liens, cibles ---
await page.goto(BASE + '/', { waitUntil: 'load', timeout: 60000 });
await wait(3500);
const home = await page.evaluate(() => {
  const vis = (el) => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.display !== 'none' && s.visibility !== 'hidden'; };
  const badNames = [...document.querySelectorAll('a, button')].filter((el) => {
    if (!vis(el)) return false;
    const name = el.getAttribute('aria-label') || el.innerText?.trim() || el.querySelector('img')?.alt?.trim() || '';
    return !name;
  }).length;
  const targets = [...document.querySelectorAll('a, button')].filter(vis).map((el) => { const r = el.getBoundingClientRect(); return [r.width, r.height]; });
  return {
    lang: document.documentElement.lang,
    badNames,
    under24: targets.filter(([w, h]) => w < 24 || h < 24).length,
    jsonld: document.querySelectorAll('script[type="application/ld+json"]').length,
    jsonldType: JSON.parse(document.querySelector('script[type="application/ld+json"]')?.textContent || '{}')['@type'] || null,
  };
});
check('lang=fr apres hydratation', home.lang === 'fr', home.lang);
check('aucun lien/bouton sans nom', home.badNames === 0, 'bad=' + home.badNames);
check('cibles <24px reduites (avant: 14)', home.under24 < 14, 'under24=' + home.under24);
check('JSON-LD present page accueil', home.jsonld === 1 && home.jsonldType === 'LodgingBusiness', JSON.stringify(home.jsonldType));

// --- Contact : hold clavier vide -> erreurs, puis valide -> recu ---
await page.goto(BASE + '/contact', { waitUntil: 'load', timeout: 60000 });
check('hold present', await waitFor('#palmera-hold-btn'));
await wait(1500);
const ac = await page.evaluate(() => {
  const byName = (n) => document.querySelector(`form [name="${n}"]`);
  return {
    framerNameAc: byName('Name')?.getAttribute('autocomplete'),
    framerEmailAc: byName('E-mail direct')?.getAttribute('autocomplete'),
    slotRole: document.getElementById('palmera-receipt-slot')?.getAttribute('role'),
  };
});
check('formulaire Framer autocomplete name/email', ac.framerNameAc === 'name' && ac.framerEmailAc === 'email', JSON.stringify(ac));
check('slot recu en zone live (role=status)', ac.slotRole === 'status', ac.slotRole || '-');

await page.evaluate(() => { const b = document.getElementById('palmera-hold-btn'); b.scrollIntoView({ block: 'center' }); b.focus(); });
await keyEvent('keyDown', ' ', 'Space', 32);
await wait(1400);
await keyEvent('keyUp', ' ', 'Space', 32);
await wait(500);
let st = await page.evaluate(() => ({
  receipt: !!document.querySelector('.palmera-receipt'),
  nameErr: document.getElementById('bdb-guest-name-error')?.textContent || null,
  emailErr: document.getElementById('bdb-guest-email-error')?.textContent || null,
  nameInvalid: document.getElementById('bdb-guest-name')?.getAttribute('aria-invalid'),
  focusId: document.activeElement?.id || document.activeElement?.tagName,
  pct: document.getElementById('palmera-hold-pct')?.textContent,
}));
check('clavier champs vides: aucun recu/envoyé', st.receipt === false);
check('clavier champs vides: erreurs affichees', !!st.nameErr && !!st.emailErr, JSON.stringify([st.nameErr, st.emailErr]));
check('clavier champs vides: aria-invalid + focus 1er champ', st.nameInvalid === 'true' && st.focusId === 'bdb-guest-name', 'focus=' + st.focusId);

await page.evaluate(() => {
  const set = (id, v) => { const el = document.getElementById(id); el.focus(); el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); };
  set('bdb-guest-name', 'Kodjo Mensah');
  set('bdb-guest-email', 'kodjo@exemple.com');
  document.getElementById('palmera-hold-btn')?.focus();
});
await keyEvent('keyDown', ' ', 'Space', 32);
await wait(1400);
await keyEvent('keyUp', ' ', 'Space', 32);
await wait(1500);
st = await page.evaluate(() => ({
  receipt: !!document.querySelector('.palmera-receipt'),
  text: (document.querySelector('.palmera-receipt')?.innerText || '').replace(/\s+/g, ' ').slice(0, 160),
  focusInReceipt: !!document.querySelector('.palmera-receipt')?.contains(document.activeElement),
  errsCleared: !document.getElementById('bdb-guest-name-error') && !document.getElementById('bdb-guest-email-error'),
}));
check('clavier champs valides: recu cree', st.receipt === true, st.text);
check('clavier champs valides: erreurs effacees', st.errsCleared === true);
check('clavier champs valides: focus dans le recu', st.focusInReceipt === true);

const fails = results.filter((r) => r.startsWith('FAIL')).length;
console.log(`RESULT: ${results.length - fails}/${results.length} PASS`);
await browser.close();
process.exit(fails ? 1 : 0);
