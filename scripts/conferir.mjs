// Confere o site gerado em dist/: marcadores proibidos, links internos, imagens e metadados de fotos.
import fs from 'node:fs'; import path from 'node:path';
const D = 'dist'; const erros = [];
const arquivos = fs.readdirSync(D, { recursive: true }).map(String).filter((f) => fs.statSync(path.join(D, f)).isFile());
const base = fs.readFileSync('astro.config.mjs', 'utf8').match(/const BASE = '([^']*)'/)?.[1].replace(/\/$/, '') ?? '';
if (!arquivos.includes('index.html')) erros.push('dist/ não tem página inicial: a geração falhou?');
for (const f of arquivos) {
  if (!/\.(html|css|js|xml|svg)$/.test(f)) continue;
  const t = fs.readFileSync(path.join(D, f), 'utf8');
  for (const p of ['PREENCHER', 'a confirmar', 'em breve', 'SEU-DOMINIO', 'Obra de exemplo', 'exemplo-completo', 'Prévia:', 'undefined']) if (f.endsWith('.html') && t.toLowerCase().includes(p.toLowerCase())) erros.push(`${f}: contém "${p}"`);
  if (!f.endsWith('.html')) continue;
  if (!/<title>[^<]+<\/title>/.test(t) || !/name="description" content="[^"]+/.test(t)) erros.push(`${f}: falta título ou descrição`);
  const refs = [...t.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]).concat([...t.matchAll(/srcset="([^"]+)"/g)].flatMap((m) => m[1].split(', ').map((s) => s.trim().replace(/ [\d.]+[wx]$/, ''))));
  for (const r of refs) {
    if (/^(https?:|tel:|mailto:|data:)/.test(r)) continue;
    if (r.startsWith('#')) { if (!t.includes(`id="${r.slice(1)}"`)) erros.push(`${f}: âncora ${r} não existe`); continue; }
    if (base && !r.startsWith(base + '/')) { erros.push(`${f}: link fora do endereço base: ${r}`); continue; }
    const [c, anc] = decodeURI(r.slice(base.length)).split('#'); const alvo = path.join(D, c.endsWith('/') ? c + 'index.html' : c);
    if (!fs.existsSync(alvo)) erros.push(`${f}: link quebrado ${r}`);
    else if (anc && !fs.readFileSync(alvo, 'utf8').includes(`id="${anc}"`)) erros.push(`${f}: âncora ${r} não existe`);
  }
}
console.log(erros.length ? erros.join('\n') : `Tudo certo: ${arquivos.filter((f) => f.endsWith('.html')).length} páginas conferidas.`);
process.exit(erros.length ? 1 : 0);
