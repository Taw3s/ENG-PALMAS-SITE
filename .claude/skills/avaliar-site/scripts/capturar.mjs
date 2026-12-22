// Captura todas as páginas do sitemap: textos.md + imagens de computador e celular.
// Uso: node capturar.mjs <pasta do site gerado ou endereço> <pasta de saída>
// Prefira a pasta: a proteção da Vercel barra navegador automático com muitos acessos, e isso não deve ser contornado.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const [, , origem, saida] = process.argv;
if (!origem || !saida) { console.error('Uso: node capturar.mjs <pasta do site ou endereço> <saída>'); process.exit(1); }
const TIPOS = { html: 'text/html;charset=utf-8', css: 'text/css', js: 'text/javascript', svg: 'image/svg+xml', xml: 'application/xml' };
let raiz = origem.replace(/\/$/, ''), servidor;
if (!/^https?:/.test(origem)) {
  const D = path.resolve(origem);
  servidor = http.createServer((q, r) => {
    let f = path.join(D, decodeURIComponent(new URL(q.url, 'http://x').pathname));
    if (f.startsWith(D) && fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
    if (!f.startsWith(D) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'content-type': TIPOS[path.extname(f).slice(1)] ?? 'application/octet-stream' }); r.end(fs.readFileSync(f));
  });
  await new Promise((ok) => servidor.listen(0, '127.0.0.1', ok));
  raiz = `http://127.0.0.1:${servidor.address().port}`;
}
fs.mkdirSync(saida, { recursive: true });
const ler = async (u) => { const r = await fetch(u); if (!r.ok) throw new Error(`${u}: ${r.status}`); return r.text(); };
const locs = (x) => [...x.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const mapas = locs(await ler(`${raiz}/sitemap-index.xml`));
const paginas = (await Promise.all(mapas.map(async (m) => locs(await ler(raiz + new URL(m).pathname))))).flat().map((u) => new URL(u).pathname);
const proxy = process.env.HTTPS_PROXY && raiz.startsWith('https') ? { server: process.env.HTTPS_PROXY } : undefined;
const nav = await chromium.launch({ proxy });
const partes = []; let falhas = 0;
await Promise.all(paginas.map(async (p, i) => {
  const nome = p.replace(/^\/|\/$/g, '').replace(/\//g, '-') || 'inicio';
  for (const [tipo, width, height] of [['computador', 1440, 900], ['celular', 390, 844]]) {
    const c = await nav.newContext({ viewport: { width, height }, reducedMotion: 'reduce' });
    const pg = await c.newPage(); const r = await pg.goto(raiz + p, { waitUntil: 'load' });
    if (r.status() !== 200) falhas++;
    await pg.evaluate(() => document.fonts.ready);
    await pg.screenshot({ path: path.join(saida, `${nome}-${tipo}.png`), fullPage: true });
    if (tipo === 'computador') partes[i] = await pg.evaluate(([u, s]) => {
      const links = [...document.querySelectorAll('a[href]')].map((a) => `- ${a.textContent.trim().replace(/\s+/g, ' ')} -> ${a.href}`);
      return `# ${u} (${s})\nTítulo: ${document.title}\nDescrição: ${document.querySelector('meta[name=description]')?.content}\n\n${document.body.innerText}\n\nLinks:\n${[...new Set(links)].join('\n')}\n`;
    }, [raiz + p, r.status()]);
    if (tipo === 'celular') await pg.screenshot({ path: path.join(saida, `${nome}-celular-primeira-tela.png`) });
    await c.close();
  }
}));
await nav.close(); servidor?.close();
fs.writeFileSync(path.join(saida, 'textos.md'), partes.join('\n---\n\n').replaceAll(raiz, ''));
console.log(`${paginas.length} páginas capturadas em ${saida}; ${falhas} com erro.`);
process.exit(falhas ? 1 : 0);
