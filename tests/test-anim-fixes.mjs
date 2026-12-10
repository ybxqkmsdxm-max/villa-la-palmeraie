import { loadPlaywright, launchChromium } from 'file:///C:/Users/User/.gemini/config/skills/web-clone/scripts/lib/playwright-loader.mjs';

const BASE = 'http://127.0.0.1:4173';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const results = [];
const check = (name, ok, extra = '') => { const l = `${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' — ' + extra : ''}`; results.push(l); console.log(l); };
const { chromium } = await loadPlaywright();
const browser = await launchChromium(chromium, { headless: true });

// Desktop accueil : TrailSpin en pause au repos, curseur présent et calé
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE + '/', { waitUntil: 'load', timeout: 60000 });
  await wait(3000);
  const anims = await page.evaluate(() => {
    const all = document.getAnimations();
    const trail = all.filter((a) => a.animationName === 'palmeraTrailSpin');
    return {
      total: all.length,
      running: all.filter((a) => a.playState === 'running').length,
      trailRunning: trail.filter((a) => a.playState === 'running').length,
      trailPaused: trail.filter((a) => a.playState === 'paused').length,
      cursor: !!document.getElementById('palmera-custom-cursor'),
    };
  });
  check('TrailSpin: seules les bordures visibles volontaires tournent au repos', anims.trailRunning <= 2, JSON.stringify(anims));
  check('TrailSpin: variantes en pause presentes', anims.trailPaused >= 10, 'paused=' + anims.trailPaused);
  check('animations en cours fortement reduites (avant: 15)', anims.running <= 3, 'running=' + anims.running);
  check('curseur custom present (pointeur fin)', anims.cursor === true);
  await page.mouse.move(400, 300);
  await wait(1200);
  const pos = await page.evaluate(() => document.getElementById('palmera-custom-cursor')?.style.transform || '');
  check('curseur cale sur la derniere position (+14px offset)', /414/.test(pos) && /314/.test(pos), pos.slice(0, 80));
}

// Reduced motion : plus aucune animation en cours, signature visible
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  try { await page.connection.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] }); } catch (_) {}
  await page.goto(BASE + '/', { waitUntil: 'load', timeout: 60000 });
  await wait(3000);
  const rm = await page.evaluate(() => {
    const sig = document.querySelector('.palmera-signature-path');
    return {
      running: document.getAnimations().filter((a) => a.playState === 'running').length,
      total: document.getAnimations().length,
      cursor: !!document.getElementById('palmera-custom-cursor'),
      sigOffset: sig ? getComputedStyle(sig).strokeDashoffset : null,
    };
  });
  check('reduced-motion: aucune animation en cours', rm.running === 0, JSON.stringify(rm));
  check('reduced-motion: curseur absent', rm.cursor === false);
  check('reduced-motion: signature visible (offset 0)', rm.sigOffset === '0px' || rm.sigOffset === '0', String(rm.sigOffset));
}

// Galerie : marquee doublons aria-hidden + pause au survol
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE + '/gallery', { waitUntil: 'load', timeout: 60000 });
  await wait(3500);
  const mq1 = await page.evaluate(() => {
    const items = [...document.querySelectorAll('.palmera-marquee-item')];
    const track = document.querySelector('.palmera-marquee-track');
    const slider = document.getElementById('palmera-gallery-slider');
    const r = slider?.getBoundingClientRect();
    return { items: items.length, hidden: items.filter((i) => i.getAttribute('aria-hidden') === 'true').length, play: track ? getComputedStyle(track).animationPlayState : null, cx: r ? Math.round(r.left + r.width / 2) : 0, cy: r ? Math.round(r.top + r.height / 2) : 0 };
  });
  console.log('marquee avant survol:', JSON.stringify(mq1));
  check('marquee: doublons masques aux AT (moitie)', mq1.items > 0 && mq1.hidden === mq1.items / 2, `hidden=${mq1.hidden}/${mq1.items}`);
  if (mq1.cx) {
    await page.evaluate(() => document.getElementById('palmera-gallery-slider')?.scrollIntoView({ block: 'center' }));
    await wait(900);
    const c = await page.evaluate(() => { const r = document.getElementById('palmera-gallery-slider').getBoundingClientRect(); return { x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2) }; });
    await page.mouse.move(c.x, c.y);
    await wait(700);
  }
  const play2 = await page.evaluate(() => getComputedStyle(document.querySelector('.palmera-marquee-track')).animationPlayState);
  check('marquee: pause au survol', play2 === 'paused', play2);
}

const fails = results.filter((r) => r.startsWith('FAIL')).length;
console.log(`RESULT: ${results.length - fails}/${results.length} PASS`);
await browser.close();
process.exit(fails ? 1 : 0);
