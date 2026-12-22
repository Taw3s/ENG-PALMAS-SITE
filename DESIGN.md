# Direção visual: prancha técnica

Escolhida pelo dono em 2026-12-22 entre três versões. O site é desenhado como uma folha de projeto: paredes, salas,
chamadas e carimbo. Os valores vivem em `src/styles/global.css`.

## Cores

| Token | Valor | Uso |
|---|---|---|
| `--papel` | `#eef2f1` | Fundo de tudo |
| `--papel2` | `#dfe7e6` | Cidade ainda apagada no mapa, fundo ao passar o mouse |
| `--tinta` | `#12303a` | Texto, paredes, botão principal, seção de contato |
| `--tinta2` | `#3d5963` | Texto secundário |
| `--traco` | `#8aa3a8` | Linhas finas, eixos, divisas. Nunca em texto |
| `--lar` | `#ff5700` | Marca: logo, cidades acesas, pilares. Não usar em texto pequeno sobre o papel |
| `--lart` | `#b83b00` | Laranja para texto e estados de foco |

O laranja vivo marca só o que é obra ou estrutura. Se tudo for laranja, o mapa deixa de funcionar.

## Tipografia

Uma família: **Saira** variável, hospedada no próprio site.
- Título principal: peso 650, largura 80%, entrelinha 1,02. `clamp(2.2rem, 4.5vw, 4.4rem)`
- Títulos de seção: peso 650, largura 88%
- Texto: 17 px, peso 400, entrelinha 1,5. Números sempre tabulares
- Títulos em uma cor só e alinhados à esquerda

## Paredes e espaços

- Parede: `--par`, 9 px no computador e 7 px no celular. Separa salas, isto é, assuntos diferentes
- Linha fina: 1 px. Separa itens do mesmo assunto
- Recuo interno: 32 px no computador, 18 px no celular
- Sem sombra, sem canto arredondado, sem cartão solto. Salas de tamanhos diferentes, não grade de cartões iguais
- O carimbo fecha toda página. Não fica preso na tela

## Página inicial

Um assunto por faixa: abertura, desenho ou foto larga, números, o que fazemos e onde (mapa), obras em destaque,
a empresa e contato. No mapa entra só o nome da cidade; obra e contrato ficam na lista ao lado.
Cada número da faixa é contado a partir dos dados, nunca digitado.

## Desenhos

SVG genérico por categoria (`src/components/Desenho.astro`), sempre com o rótulo "Desenho ilustrativo".
Foto real da obra substitui o desenho automaticamente. Imagem de IA nunca representa obra, equipe ou sede.

## Movimento

O movimento imita o ato de desenhar, e cada peça entra uma vez só.
- Na abertura, o desenho se traça em cerca de 1,5 s
- O mapa acende as cidades de norte a sul quando aparece na tela; escolher um serviço acende só as dele
- Passar o mouse numa cidade da lista destaca a chamada dela no mapa
- Texto nunca espera animação. Sem contador de números, sem blocos deslizando
- Curva `cubic-bezier(.23, 1, .32, 1)`
- Sem JavaScript, os botões somem e mapa e lista aparecem completos
- Nada mais se move, além de estados de botão e link

## Texto

Português direto, fatos antes de adjetivos. Sem "excelência", "referência em", "soluções inteligentes", "alta complexidade".
"Contrato de 2026" não é "obra concluída": a situação só aparece quando a empresa confirma.
