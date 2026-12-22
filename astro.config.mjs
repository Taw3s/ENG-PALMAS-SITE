import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// ENDEREÇO DO SITE: ao comprar o domínio, troque só estas duas linhas.
// Exemplo: SITE = 'https://www.dominio.com.br' e BASE = '/'
const SITE = 'https://taw3s.github.io';
const BASE = '/ENG-PALMAS-SITE';

// Na Vercel o site fica na raiz do endereço, sem a pasta do GitHub Pages (ver vercel.json).
const naVercel = process.env.HOSPEDAGEM === 'vercel';
const enderecoVercel = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL || 'engpalmas-site-nine.vercel.app'}`;

export default defineConfig({
  site: naVercel ? enderecoVercel : SITE,
  base: naVercel ? '/' : BASE,
  output: 'static',
  integrations: [sitemap({ filter: (pagina) => !pagina.endsWith('/404/') })],
});
