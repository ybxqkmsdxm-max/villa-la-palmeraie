import { loadPlaywright, launchChromium } from 'file:///C:/Users/User/.gemini/config/skills/web-clone/scripts/lib/playwright-loader.mjs';

const BASE = 'http://127.0.0.1:4173';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const { chromium } = await loadPlaywright();
const browser = await launchChromium(chromium, { headless: true });

async function measure(label, viewport, path) {
  const ctx = await browser.newContext({ viewport });
  const page = await ctx.newPage();
  await page.goto(BASE + path, { waitUntil: 'load', timeout: 60000 });
  await wait(3500);

  const collect = () => page.evaluate(() => new Promise((resolve) => {
    const out = { lcp: null, events: [] };
    let done = false;
    const finish = () => { if (!done) { done = true; resolve(out); } };
    try {
      new PerformanceObserver((list) => {
        for (const e of list.getEntries()) {
          out.lcp = { time: Math.round(e.startTime), size: Math.round(e.size || 0), element: e.element ? e.element.tagName + (e.element.alt ? ' alt="' + String(e.element.alt).slice(0, 45) + '"' : '') + (e.element.src ? ' src=' + String(e.element.src).split('/').pop().slice(0, 40) : '') : null };
        }
      }).observe({ type: 'largest-contentful-paint', buffered: true });
    } catch (_) {}
    try {
      new PerformanceObserver((list) => {
        for (const e of list.getEntries()) out.events.push({ type: e.name, duration: Math.round(e.duration) });
      }).observe({ type: 'event', buffered: true, durationThreshold: 0 });
    } catch (_) {}
    setTimeout(finish, 700);
  }));

  const before = await page.evaluate(() => ({
    title: document.title,
    desc: (document.querySelector('meta[name="description"]')?.getAttribute('content') || '').slice(0, 60),
    fcp: (() => { const f = performance.getEntriesByType('paint').find((e) => e.name === 'first-contentful-paint'); return f ? Math.round(f.startTime) : null; })(),
    cls: Math.round(performance.getEntriesByType('layout-shift').filter((e) => !e.hadRecentInput).reduce((s, e) => s + e.value, 0) * 1000) / 1000,
    brokenImgs: [...document.images].filter((i) => i.complete && i.naturalWidth === 0).length,
  }));
  const obs1 = await collect();

  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 3));
  await wait(800);
  await page.evaluate(() => window.scrollTo(0, 0));
  await wait(400);
  const clicked = await page.evaluate(() => {
    const a = [...document.querySelectorAll('a[href="/rooms"], a[href="/rooms/"]')].find((x) => x.getBoundingClientRect().width > 0);
    if (!a) return false; a.click(); return true;
  });
  await wait(2500);
  const obs2 = await collect();
  const after = await page.evaluate(() => ({
    path: location.pathname, title: document.title,
    desc: (document.querySelector('meta[name="description"]')?.getAttribute('content') || '').slice(0, 60),
    heroRes: performance.getEntriesByType('resource').filter((e) => e.name.includes('images/BpyFX')).map((e) => ({ url: e.name.split('?')[0].split('/').pop() + '?' + (e.name.split('?')[1] || ''), transfer: e.transferSize || 0 })),
  }));

  console.log(`\n== ${label} ${path} ==`);
  console.log('avant interaction:', JSON.stringify(before));
  console.log('LCP (observer buffered):', JSON.stringify(obs1.lcp));
  console.log('clic suites:', clicked, '| apres SPA:', JSON.stringify(after));
  console.log('events (INP indicatif):', JSON.stringify(obs2.events.slice(0, 10)));
}

await measure('DESKTOP', { width: 1440, height: 900 }, '/');
await measure('MOBILE', { width: 390, height: 844 }, '/');
await measure('DESKTOP', { width: 1440, height: 900 }, '/rooms');
await browser.close();
console.log('\nCWV_MEASURE_DONE');
