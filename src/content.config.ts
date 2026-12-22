import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Campo vazio no arquivo (null ou "") vale como "não informado".
const vazio = (v: unknown) => (v === null || v === '' ? undefined : v);
const texto = z.preprocess((v) => (vazio(v) === undefined ? undefined : String(v).trim()), z.string().optional());
const lista = z.preprocess((v) => vazio(v) ?? [], z.array(z.string()));
const simNao = z.preprocess((v) => vazio(v) ?? false, z.boolean());

const obras = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/dados/obras' }),
  schema: z.object({
    nome: z.string(),
    nome_curto: texto,
    cidade: texto,
    local: texto,
    categoria: z.preprocess(vazio, z.enum(['judiciario', 'educacao', 'iluminacao', 'saude', 'urbanizacao']).optional()),
    desenho: z.preprocess(vazio, z.enum(['guarita']).optional()),
    servicos: lista,
    cliente: z.preprocess(vazio, z.enum(['público', 'particular']).optional()),
    confirmada: simNao,
    escopo_confirmado: simNao,
    destaque: z.preprocess(vazio, z.number().int().positive().optional()),
    exemplo: simNao,
    situacao: z.preprocess(vazio, z.enum(['em andamento', 'concluída']).optional()),
    contratante: texto,
    contrato: texto,
    processo: texto,
    modalidade: texto,
    assinatura: texto,
    vigencia: texto,
    valor: texto,
    area: texto,
    inicio: texto,
    conclusao: texto,
    descricao: texto,
    escopo: lista,
    fonte: texto,
  }).strict(),
});

const empresa = defineCollection({
  loader: glob({ pattern: 'empresa.yaml', base: './src/dados' }),
  schema: z.object({
    nome: z.string(),
    razao_social: texto, cnpj: texto, situacao_cadastral: texto, situacao_consultada_em: texto, fundacao: texto,
    crea: texto, responsavel_tecnico: texto, responsavel_titulo: texto, responsavel_crea: texto, documentos: texto,
    telefone: texto, whatsapp: texto, email: texto,
    endereco: texto, bairro: texto, cidade: texto, uf: texto, cep: texto,
    publicar_valores: simNao,
    servicos: z.array(z.object({ id: z.string(), nome: z.string() })),
    atividades: lista,
    atestados: lista,
  }).strict(),
});

export const collections = { obras, empresa };
