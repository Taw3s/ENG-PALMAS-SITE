import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// ENDEREÇO DO SITE: ao comprar o domínio, troque só estas duas linhas.
// Exemplo: SITE = 'https://www.dominio.com.br' e BASE = '/'
const SITE = 'https://taw3s.github.io';
const BASE = '/ENG-PALMAS-SITE';

export default defineConfig({
  site: SITE,
  base: BASE,
  output: 'static',
  integrations: [sitemap({ filter: (pagina) => !pagina.endsWith('/404/') })],
});
