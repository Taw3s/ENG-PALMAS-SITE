# Brief: novo site da EngPalmas

Decidido em entrevista (método `grill-me`) em 2026-12-22. Itens com **(padrão)** foram definidos
por quem escreveu o brief e podem ser trocados pelo dono do projeto.

## 1. Objetivo

Comprovar capacidade técnica a órgãos públicos e construtoras que já ouviram falar da empresa.
Não é um site para atrair cliente residencial.

Em menos de um minuto, no celular, o visitante precisa responder:
1. O que a EngPalmas executa?
2. Onde já executou?
3. A empresa é regular e tem responsável técnico?
4. Como falo com ela?

## 2. Regras que não podem ser quebradas

1. **Nada inventado.** Nenhum número, órgão, prazo, atestado, depoimento ou certificação sem fonte.
2. **Nenhum marcador visível.** Dado ausente some da página: sem `[[PREENCHER]]`, sem "em breve",
   sem rótulo com valor vazio. Isso vale para o site publicado; a prévia segue a regra 6.
3. **Imagem de IA nunca representa obra, equipe ou sede.** Desenho técnico em SVG é permitido.
4. **As fotos atuais dos dois fóruns ficam fora** até haver autorização de uso. Também não entram
   nas versões de teste.
5. **Refazer do zero.** Do site antigo só se aproveita o que está na seção 3.
6. **Falta de dado não para a construção.** Todos os campos já existem nos arquivos de dados, vazios.
   Na prévia local, os vazios aparecem como "a confirmar"; no site publicado, são omitidos.
   Preencher um campo depois não pode exigir mudança de layout ou de código.

## 3. Conteúdo disponível

**Empresa**
- Nome: EngPalmas, em Palmas/TO
- CNPJ: 38.062.973/0001-28 (informado pelo dono; dígitos verificadores corretos; cadastro ainda não consultado)
- Telefone (63) 3215-1305 e WhatsApp (63) 98422-2219
- Endereço: Qd. 903 Sul, Alameda 19, QD 15, Lote 11, Plano Diretor Sul. Sede própria (confirmado)
- Logo: `logoENG.png` (500×500; vetorizar em SVG e comparar com o original)
- Serviços: obras civis, subestações abrigadas de 34,5 kV, iluminação pública, projeto e execução
  integrados, levantamento topográfico

**Obras**

| Obra | Cidade | Categoria | Escopo no site antigo |
|---|---|---|---|
| Fórum de Natividade | Natividade | Judiciário | Construção civil completa e subestação abrigada de 34,5 kV |
| Fórum de Goiatins | Goiatins | Judiciário | Obra civil e elétrica, baixa e média tensão |
| CEM Félix Camoa | Porto Nacional | Educação | Sem informação |
| Escola Estadual Henrique Cirqueira Amori | Desconhecida | Educação | Sem informação |
| Iluminação pública | Miranorte | Iluminação pública | Sem informação |
| Iluminação pública | Monte do Carmo | Iluminação pública | Sem informação |
| Iluminação pública | Nova Rosalândia | Iluminação pública | Sem informação |
| Obra a identificar | Ananás | Desconhecida | Sem informação |

**A confirmar antes de publicar** (não impede a construção)
- Os dois escopos acima e a grafia do nome da escola
- **Em nome de qual empresa cada obra foi executada, e em que ano.** Se foi por outra empresa ou
  como subcontratada, o texto precisa dizer isso
- As coordenadas da sede no site antigo, que não foram conferidas

**A empresa vai enviar depois**
- CREA da empresa, nome e CREA do responsável técnico
- Fotos próprias, com o nome da obra em cada uma
- Cidade da escola e descrição da obra de Ananás
- Se houver: contratos ou atestados (órgão, objeto, área, prazo) e e-mail

Pesquisar pelo CNPJ, em fontes oficiais: razão social, situação, fundação, CEP e contratos (PNCP).
Registrar a fonte de cada dado. Se a rede da sessão bloquear a consulta, seguir sem ela.

## 4. Páginas

1. **Home**, curta: abertura, mapa das obras, até 3 obras em destaque, serviços, contato.
2. **Obras**: as que têm página aparecem em destaque; as outras, em lista simples com nome e cidade.
3. **Página de obra**: fotos, o que foi executado e ficha só com os campos existentes.
   A prévia mostra a página de todas. No site publicado, só entra a que tiver **escopo confirmado**.
   Foto é opcional: sem ela, a página abre com a localização da obra no mapa e um desenho técnico
   genérico da categoria, que não pode parecer retrato da obra real.
4. **Habilitação técnica**: dados cadastrais, CREA, responsável técnico, serviços e obras. Precisa
   imprimir bem em A4. Construir já; só entra no ar e no menu com CNPJ e CREA.

Hoje nenhuma obra tem escopo confirmado. Se isso não mudar, a home publicada mostra o mapa e a lista,
sem a seção de destaques, e o layout precisa continuar parecendo completo. Testar os dois estados:
com os dados de hoje e com uma obra de exemplo completa, que nunca é publicada.

## 5. Direção visual

**Mantém:** logo e laranja `#FF5700`.
**Descarta:** fundo preto padrão, Montserrat, títulos em duas cores, tudo centralizado, divisórias
com logo, botões inclinados e grades de cards iguais.

O laranja da marca sobre branco tem contraste de cerca de 3,2:1. Em texto pequeno sobre fundo claro,
usar um tom mais escuro, como `#C43F00` (cerca de 5,2:1).

Construir **3 versões da primeira tela**, em celular e desktop, com o mesmo texto:
- **A. Prancha técnica** (recomendada): fundo claro, linhas de planta baixa, cotas e carimbo de projeto.
- **B. Editorial**: tipografia grande e a lista de obras e cidades como elemento principal, laranja só
  em detalhes. Substitui a versão fotográfica, impossível de avaliar sem fotos.
- **C. Noturna**: escura, com rede elétrica e iluminação acendendo.

As três precisam funcionar sem foto, ter lugar para receber fotos depois e diferir em composição e tipografia, não só em cor. **Parar e esperar a escolha.**
Depois dela, registrar cores, fontes, espaçamentos e regras em `DESIGN.md`.

**Momento principal:** o mapa do Tocantins acende cada cidade atendida conforme a rolagem, com o nome
da obra ao lado. O resto do movimento é discreto. Sem 3D. O mapa mostra 7 cidades e não inclui a
escola enquanto a cidade dela for desconhecida. Com `prefers-reduced-motion` ou sem JavaScript,
aparece pronto e completo.

## 6. Texto

- Português direto, frases curtas, fatos antes de adjetivos. **(padrão)**
- Proibido: "excelência", "referência em", "soluções inteligentes", "alta complexidade" e afins.
- Título inicial sugerido: "Obras civis e elétricas para o poder público no Tocantins." **(padrão)**
- Contato por botão de WhatsApp com mensagem pronta e telefone, sem formulário. **(padrão)**
- Link para o mapa no lugar do mapa embutido do Google. **(padrão)**
- Sem ferramenta de análise de visitas no lançamento. **(padrão)**

## 7. Tecnologia

- **Astro**, saída estática. A versão no npm em 2026-12-22 é a 7.5.3 e pede Node 22.23.4 ou superior.
- Uma coleção `obras` em `src/content.config.ts`, com um arquivo por obra. Só nome é obrigatório;
  os demais campos são opcionais e o template omite os ausentes. Uma função única decide se a obra
  entra no site publicado, conforme a regra da seção 4.
- Mapa: `geojs-17-mun.json` do `tbrugz/geodata-br`, projetado com `d3-geo` e simplificado no build.
  O resultado é SVG; o GeoJSON não vai para o navegador.
- Fotos em AVIF/WebP com vários tamanhos e metadados removidos. Fontes hospedadas no próprio site.
- Animação com CSS e `IntersectionObserver`. GSAP só se a direção escolhida exigir.
- GitHub Pages com a action oficial do Astro. `site: 'https://taw3s.github.io'` e
  `base: '/ENG-PALMAS-SITE'`, ambos em um só lugar, para trocar fácil quando houver domínio.
  Todo link interno precisa respeitar o `base`.
- O dono precisa mudar **Settings → Pages → Source** para **GitHub Actions**.
- Incluir título e descrição por página, imagem de compartilhamento, dados estruturados só com
  campos reais, sitemap e página 404.

**Ferramentas do agente:** instalar `impeccable` (direção visual e auditoria) e
`emilkowalski/skills` (animação). Nenhuma outra skill de direção visual. Ler o conteúdo antes de
instalar. Lista completa em [pesquisa-repositorios.md](pesquisa-repositorios.md).

## 8. Etapas

1. Pesquisar com o CNPJ. Não esperar os dados que faltam.
2. Criar as 3 versões da primeira tela. **Parar para a escolha.**
3. Escrever `DESIGN.md`, montar a base em Astro, os dados e o mapa.
4. Construir todas as páginas e revisar por capturas de tela.
5. Passar pelos critérios da seção 9 e corrigir.
6. Remover os arquivos do site antigo e atualizar o README.
7. Mostrar o resultado. **Só publicar na `main` com autorização**, porque isso troca o site no ar.

## 9. Critérios de aprovação

- [ ] O README explica, para leigo, como preencher um dado e adicionar foto a uma obra
- [ ] Busca por `PREENCHER`, `a confirmar`, `em breve` e `SEU-DOMINIO` no site gerado retorna zero
- [ ] Cada dado publicado tem fonte ou confirmação da empresa
- [ ] Sem rolagem horizontal ou texto cortado em 360, 390, 768 e 1440 px
- [ ] Lighthouse em celular: 90+ em performance e 95+ em acessibilidade, boas práticas e SEO
- [ ] axe sem violações sérias ou críticas; navegação completa por teclado
- [ ] Mapa correto com e sem animação, e sem JavaScript
- [ ] Links e imagens funcionam sob `/ENG-PALMAS-SITE/`
- [ ] Página de habilitação, se publicada, imprime bem em A4
- [ ] Apagar um campo opcional de uma obra não deixa buraco na página
- [ ] O dono compara com o site antigo e aprova

## 10. Fora do escopo

Blog, área de login, painel de edição, formulário, outros idiomas e 3D. O domínio próprio fica para
depois da aprovação, mas deve existir antes de divulgar o site a órgãos públicos.
