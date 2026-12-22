// Mapa do Tocantins, calculado no build. O navegador recebe só o SVG pronto.
// Fonte da malha: IBGE, via tbrugz/geodata-br (CC0).
import { readFileSync } from 'node:fs';
import { geoIdentity, geoPath } from 'd3-geo';
import { topology } from 'topojson-server';
import { presimplify, simplify, quantile } from 'topojson-simplify';
import { feature, merge, mesh } from 'topojson-client';
import { curto, rotulo, type Obra } from './publicacao';

export const ALTURA = 600;
const bruto = JSON.parse(readFileSync('src/mapa/tocantins-ibge.json', 'utf8'));
const K = Math.cos((9.3 * Math.PI) / 180); // corrige a largura na latitude média do estado
const achatar = (c: any): any => (typeof c[0] === 'number' ? [c[0] * K, c[1]] : c.map(achatar));
for (const f of bruto.features) f.geometry.coordinates = achatar(f.geometry.coordinates);

let topo: any = presimplify(topology({ m: bruto }) as any);
topo = simplify(topo, quantile(topo, 0.12));
const geos = topo.objects.m.geometries;
const uf: any = merge(topo, geos);
const proj = geoIdentity().reflectY(true).fitExtent([[0, 0], [1e4, ALTURA]], uf);
const traco = geoPath(proj).digits(1);
const [[x0, y0], [x1]] = traco.bounds(uf);
proj.translate([proj.translate()[0] - x0, proj.translate()[1] - y0]);

export const LARGURA = Math.round(x1 - x0);
export const contorno = traco(uf)!;
export const divisas = traco(mesh(topo, topo.objects.m, (a: any, b: any) => a !== b))!;
const lons = bruto.features.flatMap((f: any) => f.geometry.coordinates.flat(3).filter((_: any, i: number) => i % 2 === 0));
export const larguraKm = Math.round((lons.reduce((a: number, b: number) => Math.max(a, b), -1e9) - lons.reduce((a: number, b: number) => Math.min(a, b), 1e9)) * 111.32);

export function municipio(nome: string) {
  const g = geos.find((x: any) => x.properties.name === nome);
  if (!g) throw new Error(`Cidade "${nome}" não existe no mapa do Tocantins. Confira a grafia e os acentos no arquivo da obra.`);
  const f = feature(topo, g) as any;
  const [x, y] = traco.centroid(f);
  return { d: traco(f)!, x: +x.toFixed(1), y: +y.toFixed(1) };
}

const partir = (t: string, n: number) => t.split(' ').reduce<string[]>((l, p) => {
  const u = l[l.length - 1];
  if (u !== undefined && (u + ' ' + p).length <= n) l[l.length - 1] = u + ' ' + p; else l.push(p);
  return l;
}, []);
/** Quebra em linhas equilibradas: menor largura que mantém o mesmo número de linhas. */
const quebrar = (t: string, max = 25) => {
  const total = partir(t, max).length;
  let n = max;
  while (n > 12 && partir(t, n - 1).length === total) n--;
  return partir(t, n);
};

/** Uma entrada por cidade, de norte a sul. */
export function cidadesDoMapa(obras: Obra[]) {
  const por = new Map<string, Obra[]>();
  for (const o of obras) if (o.data.cidade) por.set(o.data.cidade, [...(por.get(o.data.cidade) ?? []), o]);
  return [...por].map(([cidade, lista]) => ({
    cidade, obras: lista, ...municipio(cidade),
    linhas: lista.flatMap((o) => [
      ...(curto(o.data) ? quebrar(curto(o.data)!).map((t) => ({ t, ano: false })) : []),
      ...(rotulo(o.data) ? [{ t: rotulo(o.data)!, ano: true }] : []),
    ]),
  })).sort((a, b) => a.y - b.y);
}
export type Cidade = ReturnType<typeof cidadesDoMapa>[number];

/** Distribui os rótulos nas duas margens sem sobreposição, seja qual for a quantidade de obras. */
export function posicionar(cidades: Cidade[], sede?: string) {
  const itens = cidades.map((c) => ({ ...c, sede: false }));
  if (sede && !itens.some((i) => i.cidade === sede)) itens.push({ cidade: sede, obras: [], linhas: [], ...municipio(sede), sede: true });
  const corte = LARGURA * 0.512, topoMin = 40, fim = ALTURA + 40;
  return (['e', 'd'] as const).flatMap((lado) => {
    const g = itens.filter((i) => (i.x < corte ? 'e' : 'd') === lado)
      .map((i) => ({ ...i, lado, alt: 44 + i.linhas.length * 16, ordem: i.y + (lado === 'e' ? 0.2 : -0.2) * i.x, ry: 0 }))
      .sort((a, b) => a.ordem - b.ordem);
    let y = topoMin;
    for (const i of g) { i.ry = Math.max(y, i.y + 12); y = i.ry + i.alt; }
    let lim = fim;
    for (const i of [...g].reverse()) { i.ry = Math.min(i.ry, lim - i.alt + 24); lim = i.ry - 24 + 4; }
    return g;
  });
}

/** Afasta os números do mapa pequeno quando as cidades são vizinhas. */
export function afastar(cidades: Cidade[], d = 37) {
  const p = cidades.map((c) => ({ x: c.x, y: c.y }));
  for (let n = 0; n < 80; n++) for (let i = 0; i < p.length; i++) for (let j = i + 1; j < p.length; j++) {
    const dx = p[j].x - p[i].x || 0.1, dy = p[j].y - p[i].y, r = Math.hypot(dx, dy);
    if (r < d) { const k = (d - r) / r / 2; p[i].x -= dx * k; p[i].y -= dy * k; p[j].x += dx * k; p[j].y += dy * k; }
  }
  return p.map((q) => ({ x: +q.x.toFixed(1), y: +q.y.toFixed(1) }));
}
