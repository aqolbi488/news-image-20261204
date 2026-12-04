// Render page.html to entry.png at 1024x1024 with Playwright + Chrome for Testing.
// Run from this repo: node render.mjs  (writes entry.png beside this file)
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const toolsRequire = createRequire('/home/hatch/workspace/makefun/shot-tools/package.json');
const { chromium } = toolsRequire('playwright-core');
const CHROME = '/home/hatch/workspace/makefun/shot-tools/chrome-linux64/chrome';

const browser = await chromium.launch({ executablePath: CHROME, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1024, height: 1024 }, deviceScaleFactor: 1 });
await page.goto('file://' + join(here, 'page.html'), { waitUntil: 'load' });
await page.waitForTimeout(300);
await page.screenshot({ path: join(here, 'entry.png'), type: 'png' });
await browser.close();
console.log('rendered entry.png');
