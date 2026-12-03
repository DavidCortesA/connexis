// Genera una imagen Open Graph (1200x630) por página en public/og/<slug>.jpg.
// Uso: npm run og
// Renderiza HTML con la fuente de la marca (Saira) en Edge o Chrome sin ventana y la convierte a JPG con sharp.
// Las imágenes generadas se versionan en el repo, así el build de Netlify no necesita navegador.
import sharp from 'sharp';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { ISO_D, CONNE_D, XIS_D, DOT_D } from '../src/data/brand-paths.ts';
import { OG_PAGES } from '../src/data/og.ts';

const root = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));

function findBrowser() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
  ].filter(Boolean);
  const found = candidates.find((c) => existsSync(c));
  if (!found) throw new Error('No se encontró Edge ni Chrome. Define CHROME_PATH con la ruta del ejecutable.');
  return found;
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const fontUrl = pathToFileURL(root('node_modules/@fontsource-variable/saira/files/saira-latin-wght-normal.woff2')).href;

const grad = '<linearGradient id="g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5BC8DC"/><stop offset="1" stop-color="#1E6CC4"/></linearGradient>';
const logo = `<svg class="logo" xmlns="http://www.w3.org/2000/svg" viewBox="320 852 720 120" width="300" height="50"><defs>${grad}</defs>
  <path fill="#8CD336" d="${CONNE_D}"/><path fill="#FFFFFF" d="${XIS_D}"/><path fill="url(#g)" d="${DOT_D}"/></svg>`;
const isotipo = `<svg class="iso" xmlns="http://www.w3.org/2000/svg" viewBox="346 201 610 610" width="560" height="560"><defs>${grad}</defs><path fill="url(#g)" d="${ISO_D}"/></svg>`;

function html(page) {
  const len = page.title.length;
  const size = len <= 40 ? 72 : len <= 62 ? 60 : 52;
  const photo = page.photo ? pathToFileURL(root(`src/assets/images/${page.photo}.jpg`)).href : '';
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><style>
@font-face { font-family: Saira; src: url("${fontUrl}") format("woff2"); font-weight: 100 900; }
* { box-sizing: border-box; margin: 0; }
html, body { width: 1200px; height: 630px; overflow: hidden; }
body { background: #0A0D10; color: #F3F5F7; font-family: Saira, Arial, sans-serif; position: relative; }
.glow { position: absolute; inset: 0; background: radial-gradient(620px 420px at 88% 18%, rgba(91,200,220,.22), transparent 70%), radial-gradient(520px 380px at 70% 105%, rgba(30,108,196,.25), transparent 70%); }
.iso { position: absolute; right: -150px; top: 40px; opacity: .95; }
.photo { position: absolute; right: 0; top: 0; width: 520px; height: 630px; background: url("${photo}") center / cover; }
.photo::before { content: ""; position: absolute; inset: 0; background: linear-gradient(135deg, rgba(91,200,220,.28), rgba(30,108,196,.38)); mix-blend-mode: multiply; }
.photo::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, #0A0D10 0%, rgba(10,13,16,.7) 28%, rgba(10,13,16,.15) 100%); }
.main { position: absolute; left: 72px; top: 58px; bottom: 56px; width: ${page.photo ? 640 : 700}px; display: flex; flex-direction: column; }
.logo { margin-left: -6px; }
.copy { margin-top: auto; margin-bottom: auto; padding-top: 6px; }
.bar { width: 56px; height: 5px; background: #8CD336; border-radius: 3px; margin-bottom: 22px; }
.eyebrow { color: #8CD336; font-size: 25px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; margin-bottom: 18px; }
h1 { font-size: ${size}px; line-height: 1.08; font-weight: 700; letter-spacing: -.015em; }
.foot { color: #A7B0BC; font-size: 26px; }
.foot b { color: #F3F5F7; font-weight: 600; }
</style></head><body>
<div class="glow"></div>
${page.photo ? '<div class="photo"></div>' : isotipo}
<div class="main">
  ${logo}
  <div class="copy"><div class="bar"></div><p class="eyebrow">${esc(page.eyebrow)}</p><h1>${esc(page.title)}</h1></div>
  <p class="foot"><b>connexis.mx</b> · Monterrey, N.L.</p>
</div>
</body></html>`;
}

const browser = findBrowser();
const out = root('public/og');
mkdirSync(out, { recursive: true });
const tmp = mkdtempSync(join(tmpdir(), 'connexis-og-'));

try {
  for (const page of OG_PAGES) {
    const htmlFile = join(tmp, `${page.slug}.html`);
    const png = join(tmp, `${page.slug}.png`);
    writeFileSync(htmlFile, html(page));
    const r = spawnSync(browser, [
      '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
      '--allow-file-access-from-files', '--virtual-time-budget=4000', '--window-size=1200,800',
      `--screenshot=${png}`, pathToFileURL(htmlFile).href,
    ], { encoding: 'utf8', timeout: 60000 });
    if (!existsSync(png)) throw new Error(`Falló la captura de ${page.slug}: ${r.stderr || r.error}`);
    // La captura puede salir más alta que 630px según el navegador: se recorta a 1200x630.
    await sharp(png).extract({ left: 0, top: 0, width: 1200, height: 630 }).jpeg({ quality: 86, mozjpeg: true }).toFile(join(out, `${page.slug}.jpg`));
    console.log(`✓ public/og/${page.slug}.jpg`);
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
