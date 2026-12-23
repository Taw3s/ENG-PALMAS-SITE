# Site da EngPalmas

Site da EngPalmas, empresa de obras civis e elétricas de Palmas (TO). Mostra a órgãos públicos e construtoras o que a
empresa executa, onde tem obras e contratos e como falar com ela.

Endereço: https://engpalmas-site-nine.vercel.app/

## Como preencher um dado

Não é preciso saber programar. Os dados ficam em arquivos de texto:

| O que mudar | Arquivo |
|---|---|
| CREA, responsável técnico, telefone, e-mail, endereço | `src/dados/empresa.yaml` |
| Dados de uma obra | `src/dados/obras/` (um arquivo por obra) |

1. No GitHub, abra o arquivo e clique no lápis (**Edit this file**).
2. Escreva depois dos dois-pontos, deixando um espaço. Exemplo: `area: 850 m²`
3. Clique em **Commit changes**.

Depois de 1 a 2 minutos o site se atualiza. Acompanhe pelo símbolo ao lado da última alteração, na página do
repositório: ✓ verde deu certo; ✗ vermelho deu erro, e o site antigo continua no ar.

**Campo vazio não aparece no site.** Não escreva "em breve" nem "a definir": deixe em branco.
Se o texto tiver dois-pontos ou `#`, coloque entre aspas: `descricao: "Etapa 1: cobertura"`.

### Campos que mudam o que aparece

| Campo | Efeito |
|---|---|
| `confirmada: false` | A obra não aparece em lugar nenhum |
| `escopo_confirmado: true` e `escopo` preenchido | A obra ganha página própria. Sem isso, fica só na lista |
| `destaque: 1` | Posição na página inicial (1, 2 ou 3) |
| `situacao: concluída` | Troca "Contrato de 2026" por "Obra concluída" e passa a mostrar a vigência. Aceita também `em andamento` |
| `desenho: guarita` | Troca o desenho da categoria por guarita e passarela. Para obra em escola sem salas de aula |
| `cliente: particular` | Mostra a obra em "Para cliente particular", na página inicial |
| `crea` em `empresa.yaml` | Coloca a página "Habilitação técnica" no ar e no menu |
| `documentos` em `empresa.yaml` | Frase sobre CREA e atestados em "A empresa". Vazio, some |
| `publicar_valores: true` em `empresa.yaml` | Mostra o valor dos contratos |

## Como adicionar fotos a uma obra

1. Dê a cada foto um nome com número e legenda: `01 Fachada.jpg`, `02 Passarela coberta.jpg`.
2. No GitHub, abra `src/fotos`, clique em **Add file → Create new file** e escreva `nome-da-obra/leia.md`, com o mesmo
   nome do arquivo da obra. Exemplo: `cem-felix-camoa/leia.md`. Escreva qualquer coisa dentro e salve. Isso cria a pasta.
3. Entre na pasta, clique em **Add file → Upload files**, arraste as fotos e salve.

A foto 01 vira a principal e substitui o desenho técnico. O site reduz o tamanho e apaga a localização das fotos que
exibe, mas **o repositório é público e guarda o original**. Só envie fotos próprias ou autorizadas.

## Como adicionar uma obra

Copie um arquivo de `src/dados/obras/`, troque o nome (sem espaço nem acento) e preencha. Só `nome` é obrigatório.
A cidade precisa estar escrita como no mapa do IBGE, com acentos; se estiver errada, a publicação falha e avisa qual é.

## Para quem programa

[Astro](https://astro.build) com saída estática. Precisa de Node 22.23.4 ou superior.

```bash
npm install
```

```bash
npm run dev
```

| Comando | O que faz |
|---|---|
| `npm run dev` | Prévia local: mostra todas as obras, com campos vazios como "a confirmar" |
| `npm run previa` | A mesma prévia, gerada em `dist-previa/` |
| `npm run build` | Site publicado, em `dist/` |
| `npm run conferir` | Procura marcadores proibidos e links quebrados em `dist/` |

- `src/lib/publicacao.ts`: regra única que decide o que é publicado
- `src/lib/mapa.ts`: gera o mapa em SVG no build, com a malha do IBGE ([geodata-br](https://github.com/tbrugz/geodata-br))
- `astro.config.mjs`: endereço do site. Ao comprar o domínio, troque só a constante `SITE`
- `src/dados/obras/exemplo-completo.yaml`: obra fictícia para testar o layout; nunca é publicada
- [DESIGN.md](DESIGN.md): regras visuais · [docs/BRIEF.md](docs/BRIEF.md): objetivo · [docs/dados-oficiais.md](docs/dados-oficiais.md): fontes

A Vercel publica a cada mudança na `main`, com as regras de `vercel.json`. Mudanças em outros branches geram só uma prévia.

## Autor

Davi Dantas, [github.com/Taw3s](https://github.com/Taw3s)

## Teste: "Da planta à obra"

Seção da página inicial em que a rolagem faz um prédio genérico subir da planta e acender. É um teste, ainda sem aprovação:
abre exceção às regras "Sem 3D" (`docs/BRIEF.md`) e "Nada mais se move" (`DESIGN.md`).

- Para tirar: apague as duas linhas de `DaPlanta` em `src/pages/index.astro`.
- Para mudar o prédio (precisa de Python 3.13 com `bpy==5.3.1` e `pillow`): `python 3d/obra.py PASTA --vista g`,
  `python 3d/obra.py PASTA --vista p --quadros 64` e `python 3d/montar.py PASTA`. Leva cerca de 20 minutos.
- Com movimento reduzido, economia de dados ou sem JavaScript, aparece só o prédio pronto.
