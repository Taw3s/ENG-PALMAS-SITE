import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// ENDEREÇO DO SITE: ao comprar o domínio, troque só a primeira linha.
// Exemplo: SITE = 'https://www.dominio.com.br'
const SITE = 'https://engpalmas-site-nine.vercel.app';
const BASE = '/';

export default defineConfig({
  site: SITE,
  base: BASE,
  output: 'static',
  integrations: [sitemap({ filter: (pagina) => !pagina.endsWith('/404/') && !pagina.includes('/beta/') })],
});
