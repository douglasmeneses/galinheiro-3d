import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'img', 'passos-v2');
const PORT = 8765;
const BASE_URL = `http://127.0.0.1:${PORT}/quintal-completo.html`;

async function loadPlaywright() {
  try {
    return await import('playwright');
  } catch {
    const globalPath = '/home/douglas.andrade/.nvm/versions/node/v24.18.0/lib/node_modules/@playwright/cli/node_modules/playwright/index.mjs';
    return await import(globalPath);
  }
}

function isServerUp() {
  return new Promise(resolve => {
    const req = http.get(BASE_URL, res => {
      res.resume();
      resolve(res.statusCode === 200);
    });
    req.on('error', () => resolve(false));
    req.setTimeout(500, () => { req.destroy(); resolve(false); });
  });
}

async function ensureServer() {
  if (await isServerUp()) return null;
  const proc = spawn('python3', ['-m', 'http.server', String(PORT)], {
    cwd: ROOT,
    stdio: 'ignore',
  });
  for (let i = 0; i < 40; i++) {
    if (await isServerUp()) return proc;
    await new Promise(r => setTimeout(r, 150));
  }
  proc.kill();
  throw new Error(`Servidor HTTP não subiu na porta ${PORT}`);
}

async function captureWebp(cdp, filePath) {
  const { data } = await cdp.send('Page.captureScreenshot', {
    format: 'webp',
    quality: 80,
  });
  fs.writeFileSync(filePath, Buffer.from(data, 'base64'));
}

async function waitFrames(page, ms = 160) {
  await page.evaluate(() => new Promise(resolve => {
    requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  }));
  await page.waitForTimeout(ms);
}

async function renderUrl(page, cdp, url, outPath, errors) {
  const pageErrors = [];
  const onPageErr = err => pageErrors.push(`pageerror: ${err.message}`);
  const onConsole = msg => {
    if (msg.type() === 'error') pageErrors.push(`console.error: ${msg.text()}`);
  };
  page.on('pageerror', onPageErr);
  page.on('console', onConsole);

  await page.goto(url, { waitUntil: 'load' });
  await page.waitForFunction(() => window.__ready === true, null, { timeout: 20000 });
  await waitFrames(page, 250);

  await captureWebp(cdp, outPath);
  page.off('pageerror', onPageErr);
  page.off('console', onConsole);

  if (pageErrors.length) {
    errors.push({ url, pageErrors });
  }
}

function findExecutable(chromium) {
  try {
    const p = chromium.executablePath();
    if (p && fs.existsSync(p)) return undefined;
  } catch {}
  const cacheDir = path.join(process.env.HOME || '', '.cache', 'ms-playwright');
  if (fs.existsSync(cacheDir)) {
    const dirs = fs.readdirSync(cacheDir).sort().reverse();
    for (const d of dirs) {
      if (d.startsWith('chromium_headless_shell-')) {
        const cand = path.join(cacheDir, d, 'chrome-headless-shell-linux64', 'chrome-headless-shell');
        if (fs.existsSync(cand)) return cand;
      }
      if (d.startsWith('chromium-')) {
        const cand = path.join(cacheDir, d, 'chrome-linux64', 'chrome');
        if (fs.existsSync(cand)) return cand;
      }
    }
  }
  for (const sys of ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser']) {
    if (fs.existsSync(sys)) return sys;
  }
  return undefined;
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const serverProc = await ensureServer();
  const { chromium } = await loadPlaywright();
  const executablePath = findExecutable(chromium);
  const browser = await chromium.launch({
    headless: true,
    ...(executablePath ? { executablePath } : {}),
    args: ['--enable-webgl', '--ignore-gpu-blocklist'],
  });
  const errors = [];
  const reloadSteps = new Set([1, 12, 20, 27, 35, 43]);
  const onlyArg = process.argv.find(a => a.startsWith('--only='));
  const onlySet = onlyArg ? new Set(onlyArg.slice(7).split(',').map(Number)) : null;

  try {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await context.newPage();
    const cdp = await context.newCDPSession(page);
    let loadedOnce = false;

    for (let n = 1; n <= 48; n++) {
      if (onlySet && !onlySet.has(n)) continue;
      const nn = String(n).padStart(2, '0');
      const url = `${BASE_URL}?passo=${n}&render=1`;
      const outPath = path.join(OUT_DIR, `${nn}.webp`);
      if (!loadedOnce || reloadSteps.has(n)) {
        await renderUrl(page, cdp, url, outPath, errors);
        loadedOnce = true;
      } else {
        const pageErrors = [];
        const onPageErr = err => pageErrors.push(`pageerror: ${err.message}`);
        const onConsole = msg => {
          if (msg.type() === 'error') pageErrors.push(`console.error: ${msg.text()}`);
        };
        page.on('pageerror', onPageErr);
        page.on('console', onConsole);
        await page.evaluate(step => {
          history.replaceState(null, '', `?passo=${step}&render=1`);
          window.setPasso(step, true);
        }, n);
        await waitFrames(page, 160);
        await captureWebp(cdp, outPath);
        page.off('pageerror', onPageErr);
        page.off('console', onConsole);
        if (pageErrors.length) errors.push({ url, pageErrors });
      }
      process.stdout.write(`Renderizado ${nn}.webp\n`);
    }

    if (!onlySet) {
      await renderUrl(
        page,
        cdp,
        `${BASE_URL}?etapa=4&render=1&view=galinheiro`,
        path.join(OUT_DIR, 'geral.webp'),
        errors,
      );
      process.stdout.write('Renderizado geral.webp\n');
    }
  } finally {
    await browser.close();
    if (serverProc) serverProc.kill();
  }

  if (errors.length) {
    console.error('Erros de JS detectados:', JSON.stringify(errors, null, 2));
    process.exitCode = 1;
  } else {
    console.log('49 renders concluídos com 0 erros de JS.');
  }
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
