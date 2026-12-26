// Captura determinística quadro a quadro (Playwright headless) -> FFmpeg -> output_short.mp4
// Uso:  node render.js                      (90 s completos, 5400 quadros)
//       node render.js --start 20 --end 25 --out trecho.mp4
//       node render.js --serve              (só servidor para pré-visualizar no navegador)
//       node render.js --gpu                (usa GPU do host em vez de SwiftShader)
//       node render.js --frames 0,600,3000  (salva PNGs soltos em ./frames para inspeção)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PassThrough } from 'node:stream';
import { once } from 'node:events';
import { chromium } from 'playwright';
import ffmpeg from 'fluent-ffmpeg';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const argv = process.argv.slice(2);
const arg = (name, def) => { const i = argv.indexOf('--' + name); return i < 0 ? def : (argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[i + 1] : true); };
const FPS = +arg('fps', 60), START = +arg('start', 0), END = +arg('end', 90);
const OUT = path.resolve(ROOT, arg('out', 'output_short.mp4'));
const PORT = +arg('port', 0);

try {
  const { default: ffmpegStatic } = await import('ffmpeg-static');
  if (ffmpegStatic && fs.existsSync(ffmpegStatic)) ffmpeg.setFfmpegPath(ffmpegStatic);
} catch { /* usa o ffmpeg do sistema */ }

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.css': 'text/css' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p === '/') p = '/index.html';
  const fp = path.join(ROOT, path.normalize(p));
  if (!fp.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
  fs.readFile(fp, (err, data) => {
    if (err) { res.writeHead(404); return res.end('404'); }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(fp)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(data);
  });
});
server.listen(PORT);
await once(server, 'listening');
const base = `http://localhost:${server.address().port}`;

if (arg('serve', false)) {
  console.log(`Pré-visualização: ${base}/index.html   (Ctrl+C para sair)`);
} else {
  await render();
  server.close();
}

async function render() {
  const gpu = arg('gpu', false);
  const browser = await chromium.launch({
    headless: true,
    executablePath: process.env.CHROMIUM_PATH || undefined,
    args: gpu
      ? ['--enable-gpu', '--ignore-gpu-blocklist', '--use-angle=default']
      : ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
  });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  page.on('pageerror', (e) => { console.error('Erro na página:', e); process.exit(1); });
  page.on('console', (m) => { if (m.type() === 'error') console.error('[browser]', m.text()); });
  await page.goto(`${base}/index.html?render=1`);
  await page.waitForFunction(() => window.__READY === true, null, { timeout: 180000 });

  const shot = async (t) => {
    await page.evaluate((tt) => window.renderFrame(tt), t);
    return page.screenshot({ type: 'png', clip: { x: 0, y: 0, width: 1080, height: 1920 } });
  };

  const list = arg('frames', null);
  if (list) {
    fs.mkdirSync(path.join(ROOT, 'frames'), { recursive: true });
    for (const f of String(list).split(',').map(Number)) {
      fs.writeFileSync(path.join(ROOT, 'frames', `f${String(f).padStart(5, '0')}.png`), await shot(f / FPS));
      console.log('quadro', f);
    }
    await browser.close(); return;
  }

  const first = Math.round(START * FPS), last = Math.round(END * FPS); // [first, last)
  const total = last - first;
  const input = new PassThrough();
  const done = new Promise((resolve, reject) => {
    ffmpeg(input)
      .inputFormat('image2pipe').inputOptions(['-vcodec png']).inputFPS(FPS)
      .videoCodec('libx264')
      .outputOptions(['-pix_fmt yuv420p', '-crf 17', '-preset medium', '-profile:v high', `-r ${FPS}`, '-movflags +faststart'])
      .size('1080x1920')
      .on('error', reject).on('end', resolve)
      .save(OUT);
  });
  const t0 = Date.now();
  for (let f = first; f < last; f++) {
    const buf = await shot(f / FPS);
    if (!input.write(buf)) await once(input, 'drain');
    const n = f - first + 1;
    if (n % 60 === 0 || n === total) {
      const el = (Date.now() - t0) / 1000, eta = el / n * (total - n);
      console.log(`quadro ${n}/${total}  (${(n / el).toFixed(2)} q/s, faltam ~${Math.round(eta)} s)`);
    }
  }
  input.end();
  await done;
  await browser.close();
  console.log('Pronto:', OUT);
}
