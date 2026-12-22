// Gera as 3 versões da primeira tela com o MESMO texto. Uso: node gerar.mjs
// Protótipo para escolha de direção visual. Não faz parte do site publicado.
import fs from 'node:fs';
const ler = (f) => fs.readFileSync(new URL(f, import.meta.url));
const mapa = JSON.parse(ler('mapa.json'));
const logo = ler('logo.svg').toString().trim().replace('<svg', '<svg class="logo" aria-hidden="true"');
const fonte = (nome, arq, peso, extra = '') =>
  `@font-face{font-family:${nome};src:url(data:font/woff2;base64,${ler('fontes/' + arq).toString('base64')}) format("woff2");font-weight:${peso};${extra}font-display:swap}`;

/* ---------- conteúdo único (fonte: docs/BRIEF.md e docs/dados-oficiais.md) ---------- */
const T = {
  h1: 'Obras civis e elétricas para o poder público no Tocantins.',
  sub: 'Reforma, ampliação, iluminação pública e subestações abrigadas de 34,5\u00a0kV. Empresa de Palmas, fundada em 2020, com sede própria.',
  zap: 'Falar no WhatsApp',
  zapUrl: 'https://wa.me/5563984222219?text=' + encodeURIComponent('Olá, vi o site da EngPalmas e gostaria de falar sobre uma obra.'),
  tel: '(63) 3215-1305', telUrl: 'tel:+556332151305',
  razao: 'Engpalmas Soluções Ltda', cnpj: '38.062.973/0001-28',
  end: 'Quadra 903 Sul, Alameda 19, QI 15, Lote 11, Palmas/TO',
};
// de norte a sul, pelo centro do município
const O = [
  { c: 'Ananás' },
  { c: 'Araguaína', o: 'Reforma e ampliação da Escola Estadual Henrique Cirqueira Amorim', a: 2026, l: ['Reforma e ampliação da', 'Escola Estadual Henrique', 'Cirqueira Amorim'] },
  { c: 'Goiatins', o: 'Reforma e ampliação do Fórum', a: 2025, l: ['Reforma e ampliação', 'do Fórum'] },
  { c: 'Miranorte', o: 'Iluminação pública', l: ['Iluminação pública'] },
  { c: 'Porto Nacional', o: 'Reforma do CEM Félix Camoa', a: 2026, l: ['Reforma do CEM', 'Félix Camoa'] },
  { c: 'Nova Rosalândia', o: 'Iluminação pública', l: ['Iluminação pública'] },
  { c: 'Monte do Carmo', o: 'Iluminação pública', l: ['Iluminação pública'] },
  { c: 'Natividade', o: 'Reforma e ampliação do Fórum', a: 2025, l: ['Reforma e ampliação', 'do Fórum'] },
  { c: 'Paranã', o: 'Praça de Campo Alegre', a: 2026, l: ['Praça de Campo Alegre'] },
];
const contrato = (o) => (o.a ? `Contrato de ${o.a}` : '');
const nav = `<nav aria-label="Principal"><a href="#obras">Obras</a><a href="#servicos">Serviços</a><a href="#contato">Contato</a></nav>`;
const marca = `<a class="marca" href="#topo">${logo}<span>EngPalmas</span></a>`;
const acoes = `<div class="acoes"><a class="zap" href="${T.zapUrl}">${T.zap}</a><a class="tel" href="${T.telUrl}">${T.tel}</a></div>`;
const vaga = `<div class="vaga" role="img" aria-label="Espaço reservado para foto de obra"><span>Espaço para foto de obra</span></div>`;

const base = `*,*::before,*::after{box-sizing:border-box}html{-webkit-text-size-adjust:100%}body,h1,h2,p,ul,ol,dl,dd{margin:0;padding:0}ol,ul{list-style:none}a{color:inherit}svg{display:block}
h1{text-wrap:balance}.logo{height:34px;width:auto}.marca{display:flex;align-items:center;gap:10px;text-decoration:none}nav{display:flex}nav a,.tel,.zap{min-height:44px;display:inline-flex;align-items:center}
nav a{text-decoration:none}nav a:hover{text-decoration:underline;text-underline-offset:.35em}.tel{text-underline-offset:.3em}.zap{text-decoration:none}
.vaga{display:none}.foto .vaga{display:grid;place-items:center;text-align:center}.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}`;
const pagina = (titulo, css, corpo) => `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>${titulo}</title><script>if(location.search.includes('foto'))document.documentElement.classList.add('foto')</script>
<style>${base}${css}</style></head><body id="topo">${corpo}</body></html>`;

/* ================= A. PRANCHA TÉCNICA ================= */
{
  const X = 175, Y = 48; // origem do estado no desenho
  const pos = { // lado, y do rótulo
    'Ananás': ['e', 92], 'Araguaína': ['e', 172], 'Miranorte': ['e', 318], 'Nova Rosalândia': ['e', 412], 'Porto Nacional': ['e', 492],
    'Goiatins': ['d', 216], 'Monte do Carmo': ['d', 420], 'Natividade': ['d', 498], 'Paranã': ['d', 592],
  };
  const chamadas = O.map((o, i) => {
    const [lado, y] = pos[o.c], [cx, cy] = mapa.cid[o.c].c, px = cx + X, py = cy + Y;
    const tx = lado === 'e' ? 0 : 700, anc = lado === 'e' ? 'start' : 'end', fim = lado === 'e' ? 168 : 532;
    return `<g class="ch" style="--i:${i}"><path class="lider" pathLength="1" d="M${px} ${py}L${fim} ${y + 7}H${tx}"/><circle cx="${px}" cy="${py}" r="3.5"/>
<text x="${tx}" y="${y}" text-anchor="${anc}"><tspan class="cid">${o.c}</tspan>${(o.l || []).map((l, k) => `<tspan x="${tx}" y="${y + 25 + k * 16}">${l}</tspan>`).join('')}${o.a ? `<tspan class="ano" x="${tx}" y="${y + 25 + o.l.length * 16}">${contrato(o)}</tspan>` : ''}</text></g>`;
  }).join('');
  const estado = `<path class="div" d="${mapa.divisas}"/>${O.map((o) => `<path class="mun" d="${mapa.cid[o.c].d}"/>`).join('')}<path class="uf" d="${mapa.estado}"/><path class="sede" d="${mapa.cid.Palmas.d}"/>`;
  const [px, py] = mapa.cid.Palmas.c;
  const W = mapa.w, H = mapa.h;
  const cota = `<g class="cota"><path d="M${X} ${Y + H + 12}V${Y + H + 40}M${X + W} ${Y + H + 12}V${Y + H + 40}M${X - 8} ${Y + H + 32}H${X + W + 8}M${X - 5} ${Y + H + 37}l10 -10M${X + W - 5} ${Y + H + 37}l10 -10"/><text x="${X + W / 2}" y="${Y + H + 26}" text-anchor="middle">${mapa.km_lo} km</text></g>`;
  const mapaG = `<svg class="mapa-g" viewBox="-4 24 708 672" role="img" aria-label="Mapa do Tocantins com as nove cidades onde a EngPalmas tem obra ou contrato"><g transform="translate(${X} ${Y})">${estado}</g>
<g class="palmas"><path d="M${px + X} ${py + Y}L532 337H700"/><rect x="${px + X - 4}" y="${py + Y - 4}" width="8" height="8"/><text x="700" y="330" text-anchor="end">Palmas (sede)</text></g>${chamadas}${cota}</svg>`;
  const mapaP = `<svg class="mapa-p" viewBox="-6 -6 372 612" aria-hidden="true">${estado}${O.map((o, i) => { const [x, y] = mapa.cid[o.c].c; const dx = { 'Nova Rosalândia': -36, 'Porto Nacional': 0, 'Monte do Carmo': 36 }[o.c] || 0, dy = { 'Porto Nacional': 14 }[o.c] || 0; return `<circle class="n" cx="${x + dx}" cy="${y + dy}" r="17"/><text x="${x + dx}" y="${y + dy + 7.5}" text-anchor="middle">${i + 1}</text>`; }).join('')}</svg>`;
  // planta genérica: paredes, portas, pilares. Não representa obra real.
  const planta = `<svg class="planta" viewBox="0 0 680 250" preserveAspectRatio="xMinYMid slice" aria-hidden="true">
<g class="eixo"><path d="M60 0V250M250 0V250M440 0V250M630 0V250M0 60H680M0 190H680"/></g>
<g class="par"><path d="M0 60H100M150 60H330M380 60H520M570 60H680M250 0V60M440 0V60M0 190H40M90 190H250M250 190V250M300 190H440V250M440 190H480M530 190H680"/></g>
<g class="fino"><path d="M100 60V10A50 50 0 0 1 150 60M330 60V10A50 50 0 0 1 380 60M520 60V10A50 50 0 0 1 570 60M40 190V240A50 50 0 0 0 90 190M250 190V240A50 50 0 0 0 300 190M480 190V240A50 50 0 0 0 530 190"/>
<path d="M160 198V250M178 198V250M196 198V250M214 198V250M232 198V250M142 224H242"/></g>
<g class="pil"><path d="M52 52h16v16H52zM242 52h16v16h-16zM432 52h16v16h-16zM622 52h16v16h-16zM52 182h16v16H52zM242 182h16v16h-16zM432 182h16v16h-16zM622 182h16v16h-16z"/></g></svg>`;
  const css = fonte('Saira', 'saira.woff2', '100 900', 'font-stretch:50% 125%;') + `
:root{--papel:#eef2f1;--tinta:#12303a;--traco:#8aa3a8;--lar:#ff5700;--lart:#b83b00;--par:9px}
::selection{background:var(--lar);color:#fff}:focus-visible{outline:3px solid var(--lart);outline-offset:3px}
body{background:var(--papel);color:var(--tinta);font:400 17px/1.5 Saira,sans-serif}
.folha{margin:20px;border:var(--par) solid var(--tinta);display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-rows:auto 1fr minmax(150px,220px) auto;min-height:calc(100svh - 40px)}
header{grid-column:1;display:flex;justify-content:space-between;align-items:center;padding:12px 32px;border-bottom:1px solid var(--tinta)}
.marca span{font-weight:700;font-size:21px}nav{gap:24px;font-weight:500}
.abre{padding:36px 32px 32px;align-self:center}h1{font-weight:650;font-stretch:80%;font-size:clamp(2.35rem,4.5vw,4.4rem);line-height:1.02;letter-spacing:-.012em}
.sub{margin-top:20px;max-width:52ch;font-size:18px}.acoes{display:flex;flex-wrap:wrap;gap:10px 26px;margin-top:26px}
.zap{background:var(--tinta);color:#fff;padding:6px 24px;font-weight:600;min-height:50px;transition:background .15s}.zap:hover{background:var(--lart)}.zap:active{transform:translateY(1px)}.tel{font-weight:600;min-height:50px;font-variant-numeric:tabular-nums}
.sala{border-top:var(--par) solid var(--tinta);position:relative;overflow:hidden;min-height:150px}.planta{position:absolute;inset:0;width:100%;height:100%}
.planta path{fill:none;stroke:var(--tinta)}.par path{stroke-width:9}.fino path{stroke-width:1.2}.eixo path{stroke:var(--traco);stroke-width:1;stroke-dasharray:14 4 2 4}.planta .pil path{fill:var(--lar);stroke:none}
.sala small{position:absolute;right:10px;bottom:8px;background:var(--papel);padding:1px 8px;font-size:13px}
.loc{grid-column:2;grid-row:1/4;border-left:var(--par) solid var(--tinta);padding:22px 26px 14px;display:flex;flex-direction:column;min-height:0;position:relative}
h2{font-size:20px;font-weight:600;line-height:1.3}.mapa-g{flex:1;min-height:0;width:100%;max-height:740px}.mapa-p,.lista{display:none}
.uf{fill:none;stroke:var(--tinta);stroke-width:2}.div{fill:none;stroke:var(--traco);stroke-width:.6}.mun{fill:var(--lar)}.sede{fill:var(--tinta)}
.lider,.palmas path,.cota path{fill:none;stroke:var(--tinta);stroke-width:1}.ch circle,.palmas rect{fill:var(--papel);stroke:var(--tinta);stroke-width:1.5}
svg text{font-family:Saira,sans-serif;font-size:13.5px;fill:var(--tinta)}.cid{font-weight:700;font-size:18px}.ano{fill:var(--lart);font-weight:600}.palmas text{font-weight:600;font-size:15px}.cota text{font-weight:500}
.carimbo{grid-column:1/-1;border-top:var(--par) solid var(--tinta);display:grid;grid-template-columns:auto 1.3fr 1fr 2fr 1fr}
.carimbo>*{padding:11px 20px;border-left:1px solid var(--tinta)}.carimbo>:first-child{border:0;padding:12px 24px;display:grid;place-items:center}.carimbo .logo{height:40px}dt{font-size:13px}.carimbo>:nth-child(3) dd{white-space:nowrap}dd{font-weight:600;font-variant-numeric:tabular-nums;line-height:1.3}
.vaga{position:absolute;inset:0;background:#c3d0d1;font-weight:500}
@media(prefers-reduced-motion:no-preference){.lider{stroke-dasharray:1;animation:tr .7s cubic-bezier(.23,1,.32,1) calc(.15s + var(--i)*.07s) backwards}@keyframes tr{from{stroke-dashoffset:1}}}
@media(max-width:1099px){:root{--par:7px}.folha{margin:10px;display:block;min-height:0}header{padding:8px 14px}nav{gap:14px;font-size:16px}.marca span{font-size:19px}.logo{height:30px}
.abre{padding:26px 18px 28px}h1{font-size:clamp(2.2rem,10.4vw,4.4rem)}.sub{font-size:17px}.loc{border-left:0;border-top:var(--par) solid;padding:20px 18px 22px}
.mapa-g{display:none}.quadro{display:grid;grid-template-columns:minmax(120px,40%) 1fr;gap:16px;margin-top:14px;align-items:start}.mapa-p{display:block;width:100%;height:auto;position:sticky;top:12px}.mapa-p .uf{stroke-width:3}.mapa-p .n{fill:var(--lar);stroke:var(--tinta);stroke-width:2}.mapa-p text{font-size:22px;font-weight:700}
.lista{display:block}.lista li{display:grid;grid-template-columns:22px 1fr;padding:7px 0;border-top:1px solid var(--traco);line-height:1.3;font-size:15px}.lista b{font-size:17px}.lista span{display:block}.lista .ano{color:var(--lart)}
.sala{height:170px}.carimbo{grid-template-columns:1fr 1fr}.carimbo>*{border-left:0;border-top:1px solid var(--tinta);padding:10px 14px}.carimbo>:first-child{display:none}.carimbo>:nth-child(2),.carimbo>:nth-child(3){border-top:0}.carimbo>:nth-child(4){grid-column:1/-1}.carimbo>:nth-child(5){grid-column:1/-1}.carimbo>:nth-child(3){border-left:1px solid}}
@media(min-width:600px) and (max-width:1099px){.sala{height:260px}}
@media(max-width:400px){nav{gap:11px;font-size:15px}.carimbo dd{font-size:14.5px}.marca{gap:7px}.marca span{font-size:17px}}`;
  fs.writeFileSync(new URL('a-prancha.html', import.meta.url), pagina('A. Prancha técnica', css, `<div class="folha"><header>${marca}${nav}</header>
<main class="abre"><h1>${T.h1}</h1><p class="sub">${T.sub}</p>${acoes}</main>
<div class="sala">${planta}<small>Desenho ilustrativo</small>${vaga}</div>
<section class="loc" id="obras"><h2>Obras e contratos em nove cidades</h2>${mapaG}<div class="quadro">${mapaP}<ol class="lista">${O.map((o, i) => `<li><span>${i + 1}</span><div><b>${o.c}</b>${o.o ? `<span>${o.o}</span>` : ''}${o.a ? `<span class="ano">${contrato(o)}</span>` : ''}</div></li>`).join('')}</ol></div></section>
<dl class="carimbo"><div>${logo}</div><div><dt>Empresa</dt><dd>${T.razao}</dd></div><div><dt>CNPJ</dt><dd>${T.cnpj}</dd></div><div><dt>Sede</dt><dd>${T.end}</dd></div><div><dt>Telefone</dt><dd>${T.tel}</dd></div></dl></div>`));
}

/* ================= B. EDITORIAL ================= */
{
  const com = O.filter((o) => o.a), sem = O.filter((o) => !o.a);
  const css = fonte('Archivo', 'archivo.woff2', '100 900', 'font-stretch:62% 125%;') + `
:root{--fundo:#fff;--tinta:#191512;--lar:#ff5700;--lart:#c43f00}::selection{background:var(--lar);color:#fff}:focus-visible{outline:3px solid var(--lart);outline-offset:3px}
body{background:var(--fundo);color:var(--tinta);font:400 17px/1.45 Archivo,sans-serif;padding:0 40px}
header{display:flex;justify-content:space-between;align-items:center;padding:16px 0}.marca span{font-weight:700;font-size:20px}nav{gap:28px;font-weight:500}
.grade{display:grid;grid-template-columns:minmax(270px,3.1fr) minmax(0,8.9fr);gap:0 48px;align-items:start;padding-top:18px}
h1{font-size:clamp(1.7rem,2.35vw,2.3rem);font-weight:600;line-height:1.12;letter-spacing:-.015em}.sub{margin-top:18px}.acoes{display:flex;flex-direction:column;align-items:flex-start;gap:6px;margin-top:24px}
.zap{font-weight:600;background:var(--tinta);color:#fff;min-height:50px;padding:0 24px;transition:background .15s}.zap:hover{background:var(--lart)}.tel{font-weight:600;font-variant-numeric:tabular-nums}
.ind li{display:grid;grid-template-columns:minmax(0,1fr) 220px;gap:20px;align-items:end;border-top:2px solid var(--tinta);padding:9px 0 11px}.ind b{font-weight:800;font-stretch:88%;font-size:clamp(3rem,calc(9vw - 26px),7.4rem);line-height:.94;letter-spacing:-.035em;white-space:nowrap}
.ind p{line-height:1.3;font-size:16px;padding-bottom:4px}.ind .ano{display:block;color:var(--lart);font-weight:600}
.mais{border-top:2px solid var(--tinta);display:grid;grid-template-columns:repeat(4,auto);justify-content:space-between;gap:8px 24px;padding:14px 0 26px}.mais b{display:block;font-weight:800;font-stretch:88%;font-size:clamp(1.25rem,2vw,1.8rem);letter-spacing:-.02em;line-height:1.1}
footer{border-top:1px solid #b9b2ac;padding:14px 0 22px;display:flex;flex-wrap:wrap;gap:4px 36px;font-size:15px;font-variant-numeric:tabular-nums}
.vaga{background:#ddd9d5;font-weight:500;font-size:15px;aspect-ratio:4/5;margin-top:28px}
@media(prefers-reduced-motion:no-preference){.ind b{animation:ab .8s cubic-bezier(.23,1,.32,1) calc(var(--i)*.06s) backwards}@keyframes ab{from{font-stretch:62%;}}}
@media(max-width:1099px){body{padding:0 20px}header{padding:10px 0}nav{gap:14px;font-size:16px}.logo{height:30px}.marca span{font-size:19px}.grade{display:block;padding-top:14px}h1{font-size:clamp(1.65rem,7.4vw,2.6rem)}.sub{margin-top:12px;max-width:60ch}.acoes{flex-direction:row;gap:22px;align-items:center;margin:16px 0 26px}
.ind li{display:block;padding:8px 0 12px}.ind b{display:block;font-size:min(14.6vw,7rem);line-height:1}.ind p{padding:4px 0 0}.mais{grid-template-columns:1fr 1fr}.vaga{aspect-ratio:3/2;margin:0 0 24px}}
@media(max-width:400px){nav{gap:11px;font-size:15px}.marca{gap:7px}.marca span{font-size:17px}}`;
  fs.writeFileSync(new URL('b-editorial.html', import.meta.url), pagina('B. Editorial', css, `<header>${marca}${nav}</header>
<main class="grade"><div class="abre"><h1>${T.h1}</h1><p class="sub">${T.sub}</p>${acoes}${vaga}</div>
<section id="obras"><h2 class="sr">Obras e contratos em nove cidades</h2><ul class="ind">${com.map((o, i) => `<li style="--i:${i}"><b>${o.c}</b><p>${o.o}<span class="ano">${contrato(o)}</span></p></li>`).join('')}</ul>
<ul class="mais">${sem.map((o) => `<li><b>${o.c}</b>${o.o || ''}</li>`).join('')}</ul></section></main>
<footer><span>${T.razao}</span><span>CNPJ ${T.cnpj}</span><span>${T.end}</span></footer>`));
}

/* ================= C. NOTURNA ================= */
{
  // desktop: uma rede de nove postes, de norte a sul. celular: a mesma rede na vertical.
  const L = (1440 - 96) / 9, topo = 96, chao = 372; const cx = (i) => 52 + i * L;
  const fios = [0, 1, 2].map((k) => { const dx = (k - 1) * 22, y = topo + (k === 1 ? 8 : 12); let d = `M${cx(-1) + dx} ${y}`; for (let i = 0; i <= 10; i++) d += `Q${cx(i) - L / 2 + dx} ${y + 34} ${cx(i) + dx} ${y}`; return `<path d="${d}"/>`; }).join('');
  const poste = (o, i) => { const x = cx(i); return `<g class="p" style="--i:${i}"><path class="cone" d="M${x + 34} ${topo + 62}L${x + 104} ${chao}H${x - 36}Z"/><ellipse class="poca" cx="${x + 34}" cy="${chao}" rx="66" ry="9"/>
<path class="haste" d="M${x} ${topo}V${chao}M${x - 30} ${topo + 20}H${x + 30}M${x} ${topo + 62}Q${x + 6} ${topo + 50} ${x + 26} ${topo + 54}"/><path class="iso" d="M${x - 22} ${topo + 12}v8M${x} ${topo + 8}v8M${x + 22} ${topo + 12}v8"/><path class="lamp" d="M${x + 24} ${topo + 52}h20l3 8h-24z"/></g>`; };
  const css = fonte('Overpass', 'overpass-400.woff2', 400) + fonte('Overpass', 'overpass-600.woff2', 600) + fonte('Overpass', 'overpass-800.woff2', 800) + `
:root{--noite:#152344;--chao:#0e1830;--claro:#f4f1ea;--sec:#b9c4de;--lar:#ff5700;--luz:#ffb877}::selection{background:var(--lar);color:#0e1830}:focus-visible{outline:3px solid var(--luz);outline-offset:3px}
html{background:var(--chao)}body{background:linear-gradient(#152344,#1e3158 62%,#2a3f69);color:var(--claro);font:400 17px/1.5 Overpass,sans-serif;min-height:100svh;display:flex;flex-direction:column}
header{display:flex;justify-content:space-between;align-items:center;padding:18px 3.33vw}.marca span{font-weight:800;font-size:21px}nav{gap:28px;font-weight:600}
.abre{display:grid;grid-template-columns:1.75fr 1fr;gap:20px 72px;padding:34px 3.33vw 0;align-items:end}h1{font-weight:800;font-size:clamp(2.6rem,5.1vw,5rem);line-height:1.02;letter-spacing:-.028em}
.sub{color:var(--claro);font-size:18px}.acoes{display:flex;flex-wrap:wrap;gap:10px 24px;margin-top:20px}.zap{background:var(--lar);color:#0e1830;font-weight:800;padding:8px 24px 5px;min-height:50px;border-radius:25px;transition:background .15s}.zap:hover{background:var(--luz)}.tel{font-weight:600;min-height:50px;font-variant-numeric:tabular-nums}
.cena{margin-top:auto;position:relative}.rede{width:100%;height:auto;margin-top:-26px}.rede path{fill:none}.fios path{stroke:#8d9dc4;stroke-width:1.2}.haste{stroke:#c3cde4;stroke-width:3.5}.iso{stroke:#c3cde4;stroke-width:4}
.rede .lamp{fill:var(--luz)}.rede .cone{fill:url(#luz);filter:blur(5px)}.poca{fill:var(--luz);opacity:.5;filter:blur(3px)}
.lista{background:var(--chao);display:grid;grid-template-columns:repeat(9,1fr);padding:18px 3.33vw 20px}.lista li{padding:0 12px 0 0;font-size:15px;line-height:1.3}.lista b{display:block;font-size:17px;font-weight:800;line-height:1.2;margin-bottom:4px}.lista span{display:block;color:var(--sec)}.lista .ano{color:var(--luz);font-weight:600}
footer{background:var(--chao);color:var(--sec);padding:12px 3.33vw 18px;display:flex;flex-wrap:wrap;gap:2px 36px;font-size:15px;font-variant-numeric:tabular-nums}
.vaga{background:#3b4f7c;font-weight:600;aspect-ratio:16/9;margin-bottom:20px}
@media(prefers-reduced-motion:no-preference){.cone,.poca,.lamp,.lista li::before{animation:ac .5s cubic-bezier(.23,1,.32,1) calc(.3s + var(--i)*.13s) backwards}@keyframes ac{0%{opacity:0}35%{opacity:.7}50%{opacity:.25}}}
@media(max-width:1099px){header{padding:10px 20px}nav{gap:14px;font-size:16px}.logo{height:30px}.marca span{font-size:19px}.abre{display:block;padding:22px 20px 26px}h1{font-size:clamp(2.3rem,10.8vw,4.6rem)}.sub{font-size:17px;margin-top:16px}
.rede{display:none}.cena{background:var(--chao)}.lista{display:block;padding:6px 20px 14px;position:relative}.lista::before{content:"";position:absolute;left:31px;top:0;bottom:0;width:3px;background:#8d9dc4}
.lista li{position:relative;padding:13px 0 13px 52px;min-height:62px}.lista li::before{content:"";position:absolute;left:12px;top:17px;width:30px;height:9px;background:linear-gradient(90deg,#8d9dc4 12px,var(--luz) 12px);z-index:1}
.lista li::after{content:"";position:absolute;left:0;top:-14px;right:0;bottom:-14px;background:radial-gradient(190px 48px at 34px 36px,rgba(255,184,119,.4),rgba(255,184,119,0));pointer-events:none}.lista li>*{position:relative;z-index:1}.lista b{font-size:20px}.lista li{font-size:16px}
footer{padding:14px 20px 24px;display:block}footer span{display:block}}
@media(max-width:400px){nav{gap:11px;font-size:15px}.marca{gap:7px}.marca span{font-size:17px}}`;
  fs.writeFileSync(new URL('c-noturna.html', import.meta.url), pagina('C. Noturna', css, `<header>${marca}${nav}</header>
<main class="abre"><h1>${T.h1}</h1><div>${vaga}<p class="sub">${T.sub}</p>${acoes}</div></main>
<section class="cena" id="obras"><h2 class="sr">Obras e contratos em nove cidades</h2>
<svg class="rede" viewBox="0 60 1440 ${chao - 52}" aria-hidden="true"><defs><linearGradient id="luz" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffb877" stop-opacity=".6"/><stop offset="1" stop-color="#ffb877" stop-opacity="0"/></linearGradient></defs><g class="fios">${fios}</g>${O.map(poste).join('')}<path style="fill:#0e1830" d="M0 ${chao}H1440V460H0Z"/></svg>
<ol class="lista">${O.map((o, i) => `<li style="--i:${i}"><b>${o.c}</b>${o.o ? `<span>${o.o}</span>` : ''}${o.a ? `<span class="ano">${contrato(o)}</span>` : ''}</li>`).join('')}</ol></section>
<footer><span>${T.razao}</span><span>CNPJ ${T.cnpj}</span><span>${T.end}</span></footer>`));
}
