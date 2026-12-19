import { chromium } from '@playwright/test';
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const output = join(root, 'test-results', 'responsive');
const mime = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
const server = createServer(async (request, response) => {
  const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  const file = resolve(root, `.${pathname === '/' ? '/index.html' : pathname}`);
  if (!file.startsWith(root)) { response.writeHead(403).end(); return; }
  try { const data = await readFile(file); response.writeHead(200, { 'Content-Type': mime[extname(file)] ?? 'application/octet-stream' }).end(data); }
  catch { response.writeHead(404).end(); }
});
await new Promise(done => server.listen(0, '127.0.0.1', done));
const url = `http://127.0.0.1:${server.address().port}`;
await mkdir(output, { recursive: true });
const widths = [320, 360, 375, 390, 430, 600, 768, 820, 1024, 1280, 1366, 1440, 1536, 1920, 2560];
const failures = [];
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const context = await browser.newContext({ reducedMotion: 'reduce' });
const page = await context.newPage();
try {
  for (const width of widths) {
    const height = width <= 430 ? 780 : width <= 1024 ? 900 : 960;
    await page.setViewportSize({ width, height });
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.locator('#brand-logo-track button').first().waitFor();
    await page.waitForTimeout(320);
    const result = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth - innerWidth,
      broken: [...document.images].filter(image => image.complete && image.naturalWidth === 0).map(image => image.getAttribute('src')),
      clipped: [...document.querySelectorAll('main > section')].filter(section => section.getBoundingClientRect().width > innerWidth + 2).map(section => section.id),
      heroTitle: document.querySelector('.hero-caption h1').getBoundingClientRect().width,
      brandCta: (() => { const stage = document.querySelector('.brand-stage').getBoundingClientRect(); const cta = document.querySelector('.brand-details .button').getBoundingClientRect(); return cta.right > stage.right + 1 || cta.left < stage.left - 1; })(),
    }));
    if (result.overflow > 1) failures.push(`${width}px horizontal overflow: ${result.overflow}px`);
    if (result.broken.length) failures.push(`${width}px broken images: ${result.broken.join(', ')}`);
    if (result.clipped.length) failures.push(`${width}px clipped sections: ${result.clipped.join(', ')}`);
    if (result.brandCta) failures.push(`${width}px brand CTA clips outside image`);
    await page.screenshot({ path: join(output, `${width}x${height}.png`), fullPage: true, animations: 'disabled' });
    console.log(`${width}x${height}: overflow ${result.overflow}px, broken ${result.broken.length}`);
  }
  for (const [width, height] of [[844, 390], [1024, 768], [1366, 768]]) {
    await page.setViewportSize({ width, height });
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (overflow > 1) failures.push(`${width}x${height} landscape overflow: ${overflow}px`);
    await page.screenshot({ path: join(output, `${width}x${height}-landscape.png`), fullPage: true, animations: 'disabled' });
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  for (const link of await page.locator('.site-header .nav-left a,.site-header .nav-right a:not(.nav-cta)').all()) {
    await link.hover();
    await page.locator('.mega-menu.is-open').waitFor();
    if (await page.locator('.mega-feature-title').innerText() !== await page.locator('.mega-submenu a').first().innerText()) failures.push(`initial menu feature mismatch: ${await link.innerText()}`);
    const geometry = await page.evaluate(() => { const header=document.querySelector('.site-header').getBoundingClientRect(),menu=document.querySelector('.mega-menu').getBoundingClientRect(),inner=document.querySelector('.mega-inner').getBoundingClientRect(),links=document.querySelector('.mega-links').getBoundingClientRect(),image=document.querySelector('.mega-feature').getBoundingClientRect();return { gap:menu.top-header.bottom,left:inner.left,right:inner.right,imageRight:image.right,ratio:links.width/(links.width+image.width),position:getComputedStyle(document.querySelector('.mega-menu')).position }; });
    if (Math.abs(geometry.gap)>1 || geometry.left<19 || geometry.right>1421 || Math.abs(geometry.ratio-.4)>.02 || geometry.position!=='absolute' || geometry.imageRight>geometry.right+1) failures.push(`menu geometry: ${JSON.stringify(geometry)}`);
    if ((await link.getAttribute('href')) === '#about') await page.screenshot({ path: join(output, 'mega-menu-about.png'), animations: 'disabled' });
    const items = page.locator('.mega-submenu a');
    const count = await items.count();
    if (!count) failures.push(`empty menu: ${await link.innerText()}`);
    for (let index = 0; index < count; index++) {
      const item = items.nth(index);
      await item.hover();
      const label = await item.innerText();
      await page.waitForTimeout(200);
      const title = await page.locator('.mega-feature-title').innerText();
      if (label !== title) failures.push(`menu feature mismatch: ${label} / ${title}`);
      const imageLoaded = await page.locator('.mega-image').evaluate(image => image.complete && image.naturalWidth > 0);
      if (!imageLoaded) failures.push(`menu image did not load: ${label}`);
    }
  }
  await page.locator('.site-header .nav-left a[href="#about"]').hover();
  await page.locator('.mega-submenu a').first().hover();
  await page.waitForTimeout(360);
  if (await page.locator('.mega-menu').getAttribute('aria-hidden') !== 'false') failures.push('menu closed while pointer moved to submenu');
  await page.mouse.move(10, 880);
  await page.waitForTimeout(300);
  if (await page.locator('.mega-menu').getAttribute('aria-hidden') !== 'true') failures.push('mouse leave did not close menu');
  await page.locator('.site-header .nav-left a[href="#about"]').hover();
  await page.locator('.mega-menu.is-open').waitFor();
  await page.evaluate(() => window.scrollTo(0, 400));
  await page.waitForTimeout(80);
  if (await page.locator('.mega-menu').getAttribute('aria-hidden') !== 'true') failures.push('scroll did not close menu');
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.mouse.move(10, 880);
  await page.locator('.site-header .nav-left a[href="#about"]').hover();
  await page.locator('.mega-menu.is-open').waitFor();
  await page.locator('.mega-close').click();
  if (await page.locator('.mega-menu').getAttribute('aria-hidden') !== 'true') failures.push('menu did not close');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  await page.locator('.menu-toggle').click();
  if (await page.locator('.mobile-menu').isHidden()) failures.push('mobile drawer did not open');
  await page.screenshot({ path: join(output, 'mobile-menu.png'), animations: 'disabled' });
  for (const group of await page.locator('.mobile-group').all()) {
    await group.locator('summary').click();
    if (!(await group.getAttribute('open'))?.includes('')) failures.push('mobile accordion did not open');
    if (!(await group.locator('a').count())) failures.push('mobile accordion has no links');
  }
  await page.locator('.mobile-group').first().locator('a').first().click();
  if (!(await page.locator('.mobile-menu').isHidden())) failures.push('mobile drawer did not close after navigation');
  if (!page.url().endsWith('#services')) failures.push('mobile submenu link did not navigate');
  for (const name of ['services', 'work', 'insights', 'testimonials']) {
    const rail = page.locator(`[data-rail="${name}"]`);
    const before = await rail.evaluate(element => element.scrollLeft);
    await page.locator(`[data-controls="${name}"] [data-next]`).click();
    await page.waitForTimeout(150);
    const after = await rail.evaluate(element => element.scrollLeft);
    if (before === after) failures.push(`${name} slider did not move`);
  }
} finally {
  await browser.close();
  await new Promise(done => server.close(done));
}
if (failures.length) { console.error(failures.join('\n')); process.exitCode = 1; }
else console.log(`Responsive checks passed across ${widths.length} portrait and 3 landscape viewports; screenshots in ${output}`);
