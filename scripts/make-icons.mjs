// Rendert public/icons/icon.svg naar PNG-iconen voor de PWA (gebruikt Playwright/Chromium).
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { readFileSync, writeFileSync } from 'node:fs';

const svg = readFileSync(new URL('../public/icons/icon.svg', import.meta.url), 'utf8');
const sizes = [
  ['icon-192.png', 192, false],
  ['icon-512.png', 512, false],
  ['apple-touch-icon.png', 180, true],
  ['icon-maskable-512.png', 512, true]
];
const browser = await chromium.launch();
const page = await browser.newPage();
for (const [name, size, full] of sizes) {
  // Maskable/apple: vierkant zonder afgeronde hoeken, logo iets kleiner (safe zone).
  const inner = full ? svg.replace('rx="112"', 'rx="0"') : svg;
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(
    `<html><body style="margin:0;background:transparent">${inner.replace('<svg ', `<svg width="${size}" height="${size}" `)}</body></html>`
  );
  const buf = await page.screenshot({ omitBackground: !full, clip: { x: 0, y: 0, width: size, height: size } });
  writeFileSync(new URL(`../public/icons/${name}`, import.meta.url), buf);
  console.log('✓', name);
}
await browser.close();
