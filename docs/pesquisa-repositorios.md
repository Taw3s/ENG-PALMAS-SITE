# Pesquisa de repositórios para o novo site

Levantamento de 2026-12-22 (estrelas e datas vêm da busca do GitHub nesse dia).
Nenhum foi instalado ou testado aqui: a avaliação se baseia em descrição, README e licença.
A escolha final depende das decisões do brief.

## Usar (núcleo)

| # | Repositório | Estrelas | Licença | Para quê neste site |
|---|---|---|---|---|
| 1 | [mattpocock/skills](https://github.com/mattpocock/skills) | 355 mil | MIT | Contém `grill-me` e `grilling`: a entrevista que gera o brief |
| 2 | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | 130 mil | Apache-2.0 | Direção visual, crítica e auditoria contra "cara de IA" (`npx impeccable install`) |
| 3 | [emilkowalski/skills](https://github.com/emilkowalski/skills) | não apurado | conferir | Decisões e revisão de animação (`npx skills@latest add emilkowalski/skills`) |
| 4 | [greensock/gsap-skills](https://github.com/greensock/gsap-skills) | 20 mil | MIT | Ensina o agente a usar GSAP corretamente |
| 5 | [greensock/GSAP](https://github.com/greensock/GSAP) | 33 mil | Própria, gratuita | Animação ligada à rolagem (ScrollTrigger) |
| 6 | [withastro/astro](https://github.com/withastro/astro) | 65 mil | conferir | Um template para todas as obras, em vez de 8 HTMLs copiados; saída estática |
| 7 | [tbrugz/geodata-br](https://github.com/tbrugz/geodata-br) | 917 | CC0-1.0 | Malha dos municípios do Tocantins (`geojson/geojs-17-mun.json`, ~800 KB: simplificar no build) |
| 8 | [d3/d3-geo](https://github.com/d3/d3-geo) | 1,1 mil | conferir | Projetar a malha em SVG no build, sem JS no navegador |
| 9 | [lovell/sharp](https://github.com/lovell/sharp) | 33 mil | Apache-2.0 | Fotos em AVIF/WebP e vários tamanhos |
| 10 | [fontsource/fontsource](https://github.com/fontsource/fontsource) | 6,4 mil | MIT | Fontes hospedadas no próprio site |
| 11 | [microsoft/playwright](https://github.com/microsoft/playwright) | 103 mil | Apache-2.0 | Capturas em celular e desktop para revisão visual |
| 12 | [dequelabs/axe-core](https://github.com/dequelabs/axe-core) | 8,1 mil | MPL-2.0 | Teste automático de acessibilidade |
| 13 | [GoogleChrome/lighthouse-ci](https://github.com/GoogleChrome/lighthouse-ci) | 7,2 mil | Apache-2.0 | Orçamento de performance |

## Usar conforme as respostas do brief

| # | Repositório | Estrelas | Licença | Quando faz sentido |
|---|---|---|---|---|
| 14 | [nateherkai/scroll-craft](https://github.com/nateherkai/scroll-craft) | 6,6 mil | MIT | Se a home for uma narrativa guiada pela rolagem |
| 15 | [Moh4696/open-3d-skills](https://github.com/Moh4696/open-3d-skills) | 819 | MIT | Se houver cena 3D ou vista explodida (ex.: subestação) |
| 16 | [mrdoob/three.js](https://github.com/mrdoob/three.js) | 122 mil | MIT | Base do item 15 |
| 17 | [oil-oil/oil-motion](https://github.com/oil-oil/oil-motion) | 3,4 mil | MIT | Se houver vídeo ou sequência controlada pela rolagem |
| 18 | [darkroomengineering/lenis](https://github.com/darkroomengineering/lenis) | 18 mil | MIT | Rolagem suave; só se a narrativa exigir |
| 19 | [dimsemenov/PhotoSwipe](https://github.com/dimsemenov/PhotoSwipe) | 25 mil | MIT | Se houver várias fotos por obra |
| 20 | [maplibre/maplibre-gl-js](https://github.com/maplibre/maplibre-gl-js) | 12 mil | conferir | Só se o mapa precisar de zoom e ruas; senão, itens 7 e 8 |

## Referência (consultar, não instalar)

| # | Repositório | Estrelas | Licença | Utilidade |
|---|---|---|---|---|
| 21 | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | 132 mil | MIT | Alternativa ao impeccable |
| 22 | [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 144 mil | MIT | Exemplos do formato `DESIGN.md`; não copiar a marca de terceiros |
| 23 | [oil-oil/oil-ui](https://github.com/oil-oil/oil-ui) | 4,8 mil | MIT | Método de comparar 3 direções visuais antes de construir |
| 24 | [alchaincyf/huashu-design](https://github.com/alchaincyf/huashu-design) | 33 mil | MIT | Biblioteca de estilos com amostras |
| 25 | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 167 mil | MIT | Gerador de design system |
| 26 | [Turki-Sh/Foreman](https://github.com/Turki-Sh/Foreman) | 38 | MIT | Roteiro de decisões para construir um site com agente |
| 27 | [addyosmani/web-quality-skills](https://github.com/addyosmani/web-quality-skills) | 3,3 mil | MIT | Checklist de Core Web Vitals |
| 28 | [wilwaldon/Claude-Code-Frontend-Design-Toolkit](https://github.com/wilwaldon/Claude-Code-Frontend-Design-Toolkit) | 1,5 mil | não declarada | Índice de outras ferramentas |

## Regras

- **Só uma skill de direção visual ativa.** Impeccable, taste-skill, ui-ux-pro-max e huashu dão
  instruções que competem entre si. Recomendação: impeccable.
- **Templates de construtora foram descartados.** Os encontrados têm de 17 a 59 estrelas, e a
  maioria não é atualizada desde 2022 ou 2023.
- Conferir licença e conteúdo de cada skill antes de instalar.
