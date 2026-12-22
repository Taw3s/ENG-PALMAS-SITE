# Direção visual: noturna

Escolhida pelo dono em 22/12/2026, depois de ver as versões completas A (prancha), B (editorial) e C (noturna).
A cena é uma rua à noite: até 8 postes acesos, um por cidade, de norte a sul (o mapa mostra todas). Cada poste ilumina o tipo de obra contratada ali
(escola, fórum, praça). Isso é obrigatório: sem os prédios, o site parece o de uma firma só de iluminação.
Os valores vivem em `src/styles/global.css`.

## Cores

| Token | Valor | Uso |
|---|---|---|
| `--papel` | `#152344` | Fundo geral |
| `--papel2` | `#263c69` | Cidade apagada no mapa, fundo ao passar o mouse |
| `--chao` | `#0e1830` | Faixas mais escuras: cidades, números, contato, rodapé. Texto sobre laranja |
| `--tinta` | `#f4f1ea` | Texto |
| `--tinta2` | `#b9c4de` | Texto secundário |
| `--linha`, `--traco` | `#3f568a`, `#5b70a3` | Linhas e eixos. Nunca em texto |
| `--luz` | `#ffb877` | Luz: lâmpadas, janelas, cidades acesas, ano do contrato, números |
| `--lar` | `#ff5700` | Marca e ação: logo, botão, filtro escolhido. Não usar em texto pequeno |

## Tipografia

Uma família: **Overpass**, hospedada no próprio site, nos pesos 400, 600 e 800.
- Títulos: peso 800, espaçamento de -0,02 em, alinhados à esquerda
- Texto: 17 px, entrelinha 1,5. Números sempre tabulares

## Espaços

- Linha de 1 px separa assuntos. Faixas `--papel` e `--chao` marcam a mudança de seção
- Recuo lateral: 3,33% da largura no computador, 20 px no celular
- Só botões são arredondados. Sem sombra e sem cartão solto
- Na impressão, tudo volta a fundo branco e texto preto

## Página inicial

Um assunto por faixa: abertura com a rua, números, o que fazemos e onde (mapa), obras em destaque, a empresa e contato.
Obra e contrato de cada cidade ficam sob os postes; ao lado do mapa entram só cidade e serviço.
Cada número da faixa é contado a partir dos dados, nunca digitado.

## Desenhos

SVG genérico por categoria (`src/components/Desenho.astro` e `Predio.astro`), sempre com o rótulo "Desenho ilustrativo".
Foto real da obra substitui o desenho automaticamente. Imagem de IA nunca representa obra, equipe ou sede.

## Movimento

O movimento é luz acendendo, e cada peça entra uma vez só.
- Na abertura, os postes acendem de norte a sul, com as janelas dos prédios, em cerca de 2 s
- O mapa acende as cidades de norte a sul quando aparece na tela; escolher um serviço acende só as dele
- Passar o mouse numa cidade da lista destaca a chamada dela no mapa
- Texto nunca espera animação. Sem contador de números, sem blocos deslizando
- Curva `cubic-bezier(.23, 1, .32, 1)`
- Sem JavaScript, os botões somem e mapa e lista aparecem completos
- Nada mais se move, além de estados de botão e link

## Texto

Português direto, fatos antes de adjetivos. Sem "excelência", "referência em", "soluções inteligentes", "alta complexidade".
"Contrato de 2026" não é "obra concluída": a situação só aparece quando a empresa confirma.
