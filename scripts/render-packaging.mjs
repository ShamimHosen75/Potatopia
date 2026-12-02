// Renders original Potatopia packaging (front/back) and ingredient sprites to
// public/images using the pre-installed Chromium via Playwright.
// Usage: npm run assets:packaging
import { chromium } from 'playwright';
import { mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { FLAVORS } from '../src/data/flavors.ts';
import { frontSVG, backSVG, W, H } from './packaging/bag.mjs';
import { chip, ingredient } from './packaging/art.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = resolve(root, 'public/images/products');
const ingOut = resolve(root, 'public/images/ingredients');
const tmp = resolve(root, 'node_modules/.cache/packaging');
for (const d of [out, ingOut, tmp]) mkdirSync(d, { recursive: true });

const font = (pkg, file) => pathToFileURL(resolve(root, 'node_modules/@fontsource', pkg, 'files', file)).href;
const fontFace = `
@font-face{font-family:Anton;src:url(${font('anton', 'anton-latin-400-normal.woff2')})}
@font-face{font-family:Manrope;font-weight:500;src:url(${font('manrope', 'manrope-latin-500-normal.woff2')})}
@font-face{font-family:Manrope;font-weight:700;src:url(${font('manrope', 'manrope-latin-700-normal.woff2')})}`;
const logo = 'data:image/png;base64,' + readFileSync(resolve(root, 'public/branding/potatopia-logo-480.png')).toString('base64');

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1.5 });

async function shoot(svg, name, w = W, h = H) {
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;background:transparent}${fontFace}</style></head><body>${svg}</body></html>`;
  const file = resolve(tmp, name + '.html');
  writeFileSync(file, html);
  await page.setViewportSize({ width: w, height: h });
  await page.goto(pathToFileURL(file).href);
  await page.evaluate(() => document.fonts.ready);
  const png = resolve(tmp, name + '.png');
  await page.screenshot({ path: png, omitBackground: true, clip: { x: 0, y: 0, width: w, height: h } });
  return png;
}

const pngs = [];
for (const f of FLAVORS) {
  pngs.push([await shoot(frontSVG(f, logo, ''), `${f.id}-front`), `${f.id}-front`]);
  pngs.push([await shoot(backSVG(f, logo, ''), `${f.id}-back`), `${f.id}-back`]);
}

const kinds = ['potato-slice', 'salt', 'onion-ring', 'herb', 'cream', 'bbq-spice', 'smoke', 'vinegar-drop', 'chilli', 'chilli-flake', 'cheese', 'pepper', 'sauce-drop'];
const ingPngs = [];
for (const k of kinds) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><defs><filter id="soft"><feGaussianBlur stdDeviation="4"/></filter></defs>${ingredient(k, 100, 100, 110, 0, 7)}</svg>`;
  ingPngs.push([await shoot(svg, `ing-${k}`, 200, 200), k]);
}
for (let i = 1; i <= 4; i++) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="200" viewBox="0 0 220 200"><defs><filter id="soft"><feGaussianBlur stdDeviation="4"/></filter></defs>${chip({ x: 106, y: 96, r: 76, rot: i * 37, seed: i * 19, toast: i === 4 ? 1 : 0 })}</svg>`;
  ingPngs.push([await shoot(svg, `chip-${i}`, 220, 200), `chip-${i}`]);
}
await browser.close();

// Convert to WebP (and thumbnails) with Pillow.
const py = `
import sys, json
from PIL import Image
jobs = json.loads(sys.argv[1])
for src, dst, width in jobs:
    im = Image.open(src).convert('RGBA')
    if width:
        im.thumbnail((width, width * 2), Image.LANCZOS)
    im.save(dst, 'WEBP', quality=86, method=6)
`;
const jobs = [];
for (const [png, name] of pngs) {
  jobs.push([png, resolve(out, `${name}.webp`), 640]);
  if (name.endsWith('-front')) jobs.push([png, resolve(out, name.replace('-front', '-thumb') + '.webp'), 220]);
}
for (const [png, name] of ingPngs) jobs.push([png, resolve(ingOut, `${name}.webp`), 160]);
execFileSync('python3', ['-c', py, JSON.stringify(jobs)], { stdio: 'inherit' });
rmSync(tmp, { recursive: true, force: true });
console.log(`rendered ${pngs.length} packaging faces and ${ingPngs.length} sprites`);
