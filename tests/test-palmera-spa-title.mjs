import { loadPlaywright, launchChromium } from 'file:///C:/Users/User/.gemini/config/skills/web-clone/scripts/lib/playwright-loader.mjs';

const BASE = 'http://127.0.0.1:4173';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const { chromium } = await loadPlaywright();
const browser = await launchChromium(chromium, { headless: true });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();

await page.goto(BASE + '/', { waitUntil: 'load', timeout: 60000 });
await wait(2500);
const rect = await page.evaluate(() => {
  const links = [...document.querySelectorAll('a[href="/rooms"], a[href="/rooms/"], a[href="./rooms"]')];
  const vis = links.find((a) => { const r = a.getBoundingClientRect(); return r.width > 0 && r.height > 0; });
  const target = vis || links[0];
  if (!target) return null;
  const r = target.getBoundingClientRect();
  target.scrollIntoView({ block: 'center' });
  return { x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2), text: (target.textContent || '').trim().slice(0, 40), visible: !!vis };
});
console.log('lien suites:', JSON.stringify(rect));
if (rect) {
  await wait(600);
  const r2 = await page.evaluate(() => {
    const links = [...document.querySelectorAll('a[href="/rooms"], a[href="/rooms/"], a[href="./rooms"]')];
    const vis = links.find((a) => { const r = a.getBoundingClientRect(); return r.width > 0 && r.height > 0; }) || links[0];
    if (!vis) return null;
    const r = vis.getBoundingClientRect();
    return { x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2) };
  });
  await page.mouse.move(r2.x, r2.y);
  await page.mouse.down();
  await wait(120);
  await page.mouse.up();
}
await wait(2800);
const after = await page.evaluate(() => new Promise((resolve) => {
  const events = [];
  try {
    new PerformanceObserver((list) => { for (const e of list.getEntries()) events.push({ type: e.name, duration: Math.round(e.duration) }); }).observe({ type: 'event', buffered: true, durationThreshold: 0 });
  } catch (_) {}
  setTimeout(() => resolve({ path: location.pathname, title: document.title, desc: (document.querySelector('meta[name="description"]')?.getAttribute('content') || '').slice(0, 70), events }), 700);
}));
console.log('apres clic SPA:', JSON.stringify(after));

await page.evaluate(() => history.back());
await wait(2000);
const back = await page.evaluate(() => ({ path: location.pathname, title: document.title }));
console.log('apres retour arriere:', JSON.stringify(back));
await browser.close();
console.log('SPA_TITLE_TEST_DONE');
