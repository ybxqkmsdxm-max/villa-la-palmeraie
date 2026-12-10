import { loadPlaywright, launchChromium } from 'file:///C:/Users/User/.gemini/config/skills/web-clone/scripts/lib/playwright-loader.mjs';
import { writeFileSync, mkdirSync } from 'node:fs';

const BASE = 'http://127.0.0.1:4173';
const DIR = 'C:\\Users\\User\\AppData\\Local\\Temp\\kilo\\about-bug';
mkdirSync(DIR, { recursive: true });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const { chromium } = await loadPlaywright();
const browser = await launchChromium(chromium, { headless: true });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
await page.goto(BASE + '/', { waitUntil: 'load', timeout: 60000 });
await wait(3000);

const link = await page.evaluate(() => {
  const a = [...document.querySelectorAll('nav a, header a, a')].find((x) => /histoire/i.test(x.innerText || '') && x.getBoundingClientRect().width > 0);
  if (!a) return null;
  const r = a.getBoundingClientRect();
  return { x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2), href: a.getAttribute('href') };
});
console.log('lien Histoire:', JSON.stringify(link));

async function state(label) {
  const s = await page.evaluate(() => {
    const imgs = [...document.images].filter((i) => /gm-05|knxbe/.test(i.getAttribute('src') || i.src || ''));
    const hero = imgs[0] || null;
    const h1 = [...document.querySelectorAll('h1')].find((h) => h.getBoundingClientRect().width > 0);
    const info = (el) => {
      if (!el) return null;
      const cs = getComputedStyle(el);
      let chain = [];
      let n = el;
      for (let i = 0; i < 4 && n; i++) { const s2 = getComputedStyle(n); chain.push(s2.opacity + '/' + (s2.transform === 'none' ? 'none' : 'T')); n = n.parentElement; }
      return { opacity: cs.opacity, transform: cs.transform === 'none' ? 'none' : cs.transform.slice(0, 45), display: cs.display, visibility: cs.visibility, chain };
    };
    return { path: location.pathname, title: document.title, heroInfo: info(hero), h1Text: h1?.innerText?.slice(0, 30), h1Info: info(h1) };
  });
  console.log(label, JSON.stringify(s));
  return s;
}
async function shot(name) {
  const res = await page.connection.send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(`${DIR}\\${name}.png`, Buffer.from(res.data, 'base64'));
}

await state('AVANT CLIC');
await page.mouse.move(link.x, link.y);
await page.mouse.down(); await wait(100); await page.mouse.up();
await wait(120); await shot('f0-120ms'); await state('T+120ms');
await wait(180); await shot('f1-300ms'); await state('T+300ms');
await wait(300); await shot('f2-600ms'); await state('T+600ms');
await wait(600); await shot('f3-1200ms'); await state('T+1200ms');
await wait(1500); await shot('f4-2700ms'); await state('T+2700ms');
await browser.close();
console.log('REPRO_DONE', DIR);
