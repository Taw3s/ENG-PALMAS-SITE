import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

export type Obra = CollectionEntry<'obras'>;

/** Prévia: `npm run dev` ou `npm run previa`. O site publicado (`npm run build`) nunca é prévia. */
export const PREVIA = import.meta.env.DEV || process.env.PREVIA === '1';
export const FALTA = PREVIA ? 'a confirmar' : undefined;

/** REGRA ÚNICA de publicação de uma obra. */
export function nivel(obra: Obra['data']): 'pagina' | 'lista' | 'oculta' {
  if (PREVIA) return 'pagina';
  if (obra.exemplo || !obra.confirmada) return 'oculta';
  return obra.escopo_confirmado && obra.escopo.length > 0 ? 'pagina' : 'lista';
}

export const obterEmpresa = async () => (await getEntry('empresa', 'empresa'))!.data;
/** Obras visíveis, da mais recente para a mais antiga; sem data, em ordem alfabética no fim. */
export async function obterObras(): Promise<Obra[]> {
  const chave = (o: Obra) => o.data.assinatura?.split('/').reverse().join('') ?? '0';
  return (await getCollection('obras', (o) => nivel(o.data) !== 'oculta'))
    .sort((a, b) => chave(b).localeCompare(chave(a)) || a.data.nome.localeCompare(b.data.nome, 'pt-BR'));
}
export const temPagina = (o: Obra) => nivel(o.data) === 'pagina';

/** A página de habilitação só existe com CNPJ e CREA. */
export const temHabilitacao = (e: { cnpj?: string; crea?: string }) => PREVIA || Boolean(e.cnpj && e.crea);

export function rotulo(o: Obra['data']): string | undefined {
  if (o.situacao) return o.situacao === 'concluída' ? 'Obra concluída' : 'Obra em andamento';
  const ano = o.assinatura?.slice(-4);
  return ano ? `Contrato de ${ano}` : undefined;
}
/** Nome curto; se o nome só repete a cidade ("Obra em Ananás"), não há o que acrescentar. */
export const curto = (o: Obra['data']) => o.nome_curto ?? (o.nome === `Obra em ${o.cidade}` ? undefined : o.nome);

/** Situação no CNPJ, sempre com a data em que foi conferida. */
export const situacaoCnpj = (e: { situacao_cadastral?: string; situacao_consultada_em?: string }) =>
  e.situacao_cadastral && e.situacao_cadastral + (e.situacao_consultada_em ? `, em consulta de ${e.situacao_consultada_em}` : '');

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Todo link interno passa por aqui, para respeitar o endereço base. */
export const url = (caminho = '/') => `${base}${caminho.startsWith('/') ? '' : '/'}${caminho}`;

const digitos = (t: string) => t.replace(/\D/g, '');
export const linkTel = (t: string) => `tel:+55${digitos(t)}`;
export const linkZap = (t: string, msg = 'Olá, vi o site da EngPalmas e gostaria de falar sobre uma obra.') =>
  `https://wa.me/55${digitos(t)}?text=${encodeURIComponent(msg)}`;
export const linkMapa = (e: Record<string, any>) =>
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent([e.endereco, e.bairro, `${e.cidade} - ${e.uf}`, e.cep].filter(Boolean).join(', '));
