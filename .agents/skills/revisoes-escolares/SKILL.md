---
name: revisoes-escolares
description: Planeja, implementa, testa, audita e prepara publicacao de revisoes no repositorio Revisoes Escolares para Alice e Mariana. Use ao criar ou evoluir atividades de Matematica, Gramatica/Portugues, Historia, Geografia, Ciencias, Ingles, Leitura, Computacao e futuras materias; ao trabalhar com PDFs, cadernos, prints ou sinteses pedagogicas; ou ao auditar Git, progresso, acessibilidade e testes desse projeto. Nao use para tarefas fora do repositorio Revisoes Escolares.
---

# Revisoes Escolares v2

Use esta skill como **roteador operacional**, nao como substituto das regras do repositorio.

## 1. Precedencia normativa e verificacao factual

### Precedencia normativa

Siga `AGENTS.md` e a hierarquia documental definida nele. As instrucoes do projeto e o documento
tematico vigente contem as regras especializadas. O inventario descreve o estado atual, o modelo
orienta novas revisoes e o relatorio interativo serve somente como historico detalhado.

### Verificacao factual

- `package.json` confirma os comandos existentes;
- a implementacao atual confirma as capacidades efetivamente disponiveis;
- uma revisao equivalente demonstra o uso concreto de uma capacidade vigente.

### Quando documentacao e implementacao divergirem

Nao invente comportamento nem transforme automaticamente o codigo existente em nova norma.
Identifique e reporte a divergencia: use a implementacao para saber o que existe e as fontes
normativas para saber o comportamento pretendido. Alinhe documentacao ou codigo apenas dentro do
escopo autorizado. Nao copie para esta skill regras que mudam com frequencia; releia as fontes.

## 2. Preflight obrigatorio

Antes de qualquer escrita:

- execute `git status --short --branch`;
- identifique branch, `HEAD`, relacao com a branch remota padrao e arquivos pendentes;
- preserve prompts locais, stashes e alteracoes alheias;
- se houver trabalho nao relacionado que possa conflitar, interrompa a mistura de lotes e consulte o protocolo de worktrees para escolher uma copia adequada;
- nunca use `git reset --hard`, `git clean -fd`, `git add -A`, `git add .` ou `git add -f` como atalho;
- nao faca commit, push, PR, merge ou publicacao sem autorizacao explicita para essa etapa.

Para nova revisao, crie branch propria `codex/<slug>` apenas quando a base estiver adequada e o usuario tiver pedido implementacao.

Para decidir sobre isolamento em worktree, manter copias localizaveis e entregar acesso local,
consulte `documentacao/ambiente-interativo/infraestrutura/WORKTREES_CATALOGO_E_ENTREGA_LOCAL.md`.
Releia esse protocolo tambem na integracao para confirmar o acesso pela checkout habitual;
nao duplique suas regras nesta skill nem no prompt de criacao de cada atividade.

## 3. Separe analise pedagogica de implementacao

A formula central da v2 e:

**analise pedagogica rica uma vez -> sintese rica -> implementacao tecnica economica**

Economia de contexto e processamento nunca significa economia pedagogica.

Para toda criação ou evolução pedagógica de revisão, independentemente da matéria, consulte
obrigatoriamente `documentacao/ambiente-interativo/pedagogia/QUALIDADE_DAS_QUESTOES.md` durante
o planejamento e a auditoria pedagógica. Utilize suas regras como critérios do gate pedagógico,
sem duplicar integralmente seu conteúdo nesta skill.

Quando a questão precisar de agrupamento pedagógico ou material de estudo após o acerto,
consulte a seção “Partes pedagógicas na mesma questão” de
`documentacao/ambiente-interativo/infraestrutura/QUESTIONARIOS_E_INTERACOES.md`. Reutilize
`partes`, enunciados, exemplos, apoios e cartões de `estudoAposAcerto` quando forem adequados,
respeitando o contrato documentado de restauração, índices, chaves e pontuação. Questões simples
podem usar a apresentação existente sem esses recursos.

Na fase pedagogica, estude todas as fontes relevantes, incluindo texto e elementos visuais, monte a matriz de cobertura e conclua o gate pedagogico. A prova define o nucleo obrigatorio, nao o limite da revisao. A revisao deve combinar **ensinar -> observar -> praticar -> verificar -> consolidar**.

Preencha a sintese durante a analise para registrar fontes, matriz, plano e resultado do gate. Somente depois de corrigir todas as lacunas e aprovar o gate, finalize a sintese e gere o Markdown de implementacao para o Codex. Leia `references/pedagogia-e-cobertura.md` para analisar materiais, planejar ensino, textos de apoio, diversidade, ilustracoes, validacao textual e o gate completo. Use `assets/modelo-sintese-pedagogica.md` para registrar a passagem entre as fases.

Para Ingles baseado em livro, workbook, caderno, PDF ou prints, feche tambem as dependencias entre questao e contexto: historias, dialogos, cenas, audios e informacoes visuais necessarios ao gabarito precisam aparecer dentro da propria revisao antes da cobranca. Use `references/ingles.md`.

No Codex, receba a sintese pronta, consulte poucos arquivos tecnicos, reutilize infraestrutura e evite reanalisar integralmente o material. Leia `references/materiais-locais.md` quando houver PDF, caderno, print, OCR, imagem, DOCX, planilha ou outro material bruto.

## 4. Entenda a entrada antes de codificar

Resolva explicitamente:

- crianca/perfil e serie;
- materia, assunto e data/prova quando relevante;
- material de referencia e quais paginas/prints sao relevantes;
- se existe sintese pedagogica rica e aprovada;
- saida desejada: interativa, cartilha/PDF, simulado, gabarito, auditoria ou planejamento;
- quantidade de questoes/pontos e restricoes especiais.

Se a analise pedagogica ainda nao passou pelo gate, nao reduza o material a uma implementacao apressada. Conclua a analise conforme `references/pedagogia-e-cobertura.md` antes do Markdown para implementacao.

Para montar um pedido curto, use
[Pedidos sucintos para novas revisões](../../../documentacao/ambiente-interativo/INSTRUCOES_PROJETO.md#pedidos-sucintos-para-novas-revisões)
e consulte a referência temática indicada para a atividade.

## 5. Modo economico e risco

Concentre o modo economico na implementacao tecnica:

1. **REUSE BEFORE PROCESS** — reutilize sintese, OCR, paginas renderizadas e implementacoes equivalentes.
2. **LOCAL BEFORE MODEL** — use ferramenta local para trabalho mecanico e deterministico.
3. **FILTER BEFORE CONTEXT** — filtre paginas, trechos, logs e diffs antes de leva-los ao contexto principal.
4. **VISION FOR PEDAGOGY** — na analise pedagogica, inspecione visualmente todas as paginas relevantes; no Codex, volte a elas apenas para esclarecer duvida pontual indispensavel.

Para inclusao declarativa de baixo risco, com equivalente conhecido e sem mudanca compartilhada, consulte o minimo, mantenha a implementacao declarativa e nao crie subagentes automaticamente.

Se a tarefa exigir controlador, armazenamento, audio, navegacao, motor ou componente compartilhado, o modo economico deixa de prevalecer: amplie a investigacao, justifique a necessidade, avalie impacto nas revisoes antigas, use auditoria quando fizer sentido e siga os gatilhos completos de regressao do `AGENTS.md`.

Leia `references/orquestracao-economia.md` para os criterios de risco e subagentes.

## 6. Escolha a infraestrutura antes de criar algo novo

Para tarefas estruturais, capacidades compartilhadas ou criação/evolução de infraestrutura,
consulte obrigatoriamente o procedimento de
[descoberta seletiva entre worktrees (GOV.WT.1-C)](../../../documentacao/ambiente-interativo/infraestrutura/WORKTREES_CATALOGO_E_ENTREGA_LOCAL.md#descoberta-seletiva-entre-worktrees-govwt1-c),
incluindo a avaliação de melhorias transversais candidatas à integração antecipada.

Consulte primeiro o inventario e uma revisao equivalente. Depois roteie:

- **Matematica visual/manipulativa ou digitada/tabuada**: `references/matematica.md`.
- **Gramatica/Portugues, Historia, Geografia, Ciencias e questionarios declarativos**: `references/questionarios-e-audio.md`.
- **Ingles**: leia primeiro `references/ingles.md`; para detalhes tecnicos de questionarios e audio, siga tambem `references/questionarios-e-audio.md` e as fontes normativas indicadas pela referencia de Ingles.
- **Leitura/PDF.js**: `references/leitura.md`.
- **Computacao**: leia primeiro `documentacao/computacao/README.md` e siga o ciclo editorial abaixo antes de qualquer integracao.
- **Outra materia futura**: inventario/modelo e extensao opt-in; nao presuma biblioteca ou controlador inexistente.

Para Computacao, consulte a trilha, o historico, a bibliografia/mapa de fontes e o padrao editorial indicados no README, alem de `documentacao/computacao/PROTOCOLO_REVISAO_VISUAL.md` e `documentacao/computacao/MODELO_CONTRATO_VISUAL.md`. Antes de cada novo volume, examine novas paginas relevantes das obras-base e atualize o mapa comparativo. Use obrigatoriamente:

**fontes → mapa comparativo → lacunas → ideia central → roteiro → texto → direcao visual → classificacao → contratos visuais → wireframes → auditoria dos wireframes → bloqueio da geometria pedagogica → ativos/arte final → diagramacao → render → revisao cega → validacao estrutural → correcao seletiva → PDF aprovado → integracao**

### Logica visual obrigatoria em Computacao

Antes de diagramar, classifique no roteiro ou briefing cada pagina planejada como uma ou mais: `N` narrativa, `C` conceito visual, `S` sequencia de comandos/passos, `X` comparacao, `D` depuracao/diagnostico, `R` repeticao/loop, `A` arquitetura/fluxo interno, `Q` questao/atividade ou `G` gabarito. A classificacao serve ao processo editorial e nao precisa aparecer no PDF.

Considere critica uma pagina que introduz vocabulario ou conceito novo, mostra a primeira execucao, erro, correcao, repeticao/loop, arquitetura/fluxo, uma questao integrada final ou uma comparacao necessaria para entender o resultado. Pagina critica exige renderizacao e revisao visual ampliada com o `documentacao/computacao/CHECKLIST_LOGICA_VISUAL.md`.

**Pagina critica de Computacao nao deve saltar do briefing para a arte final.** Preencha o contrato visual e aprove o wireframe antes do acabamento; depois, bloqueie a geometria pedagogica. Na revisao do render, descreva primeiro o que esta visualmente presente; depois compare com o contrato. Diagramas logicos devem ser deterministicos quando possivel, e validacao estrutural complementa, sem substituir, a revisao visual.

Em paginas que ensinam logica computacional, a prioridade e: **clareza logica e pedagogica > beleza cenica > ornamentacao**. Uma pagina bonita, sem cortes, erros tipograficos ou conflito de paleta nao esta aprovada se a relacao que ensina nao puder ser inferida visualmente.

Ao corrigir, preserve paginas aprovadas e altere apenas as problematicas quando tecnicamente possivel. Renderize novamente, compare antes/depois e registre uma verificacao deterministica (hash, render ou comparacao de imagem) de que paginas fora do escopo permaneceram inalteradas.

Preserve a arquitetura **historia → conceito → aplicacao cotidiana → aplicacao computacional → questoes**, Lina, Nino e a identidade visual. Produza conteudo e ilustracoes originais e nao re-OCRize nem rerenderize material ja sintetizado sem necessidade. Mantenha cartilha e questoes comuns a Alice e Mariana. Na futura integracao, reutilize Leitura/PDF e questionarios existentes, sem leitor paralelo, e isole o progresso por perfil, materia, revisao e chave.

Conteudo especifico fica em `ambiente_interativo/revisoes/<perfil>/` quando aplicavel. Comportamento reutilizavel fica em controlador compartilhado somente quando a capacidade realmente precisa ser geral. Nao reconstrua o ambiente nem crie controlador paralelo para trocar conteudo. Preserve revisoes antigas e nunca edite bundles gerados manualmente.

## 7. Contrato pedagogico, estado e acessibilidade

Preserve sempre:

`errar -> conferir -> corrigir -> conferir -> avancar -> voltar -> recarregar`

Garanta:

- erro recuperavel sem pular etapa e pontuacao sem duplicacao;
- estado visual e logico restaurados juntos;
- progresso isolado por perfil, materia, revisao e chave;
- `localStorage.clear()` proibido e limpeza somente da chave ativa;
- arrasto nunca como unico meio e toda manipulacao reversivel;
- clique, toque, teclado, foco visivel e `aria-live`;
- celular 390 x 844 sem rolagem horizontal quando aplicavel;
- conteudo infantil original, autossuficiente e adequado a serie;
- respostas e exigencias de escrita coerentes com o objetivo pedagogico da materia;
- alternativa fechada quando varias respostas legitimas nao puderem ser aceitas com seguranca.

Para material impresso ou simulado, inclua gabarito e siga as regras especificas do repositorio.

## 8. Audio, ditado e validacao textual

Use apenas os modulos compartilhados existentes. Audio comeca por acao da crianca, oferece repetir, parar e cancelar, usa vozes locais e nunca cria `speechSynthesis` paralelo.

Ditado e apoio auditivo sem preenchimento automatico nem exposicao da resposta. Use-o tambem como ferramenta pedagogica quando exercitar leitura, escrita ou vocabulario de forma apropriada.

Por padrao, Ciencias, Historia, Geografia, Matematica e Leitura nao devem rejeitar uma resposta apenas por diferenca de maiusculas/minusculas. Exija capitalizacao, pontuacao, acentuacao ou frase completa somente quando isso tiver valor pedagogico explicito. Reserve `maiusculasObrigatorias` principalmente para Gramatica/Portugues ou objetivos declarados de escrita. Detalhes ficam em `references/questionarios-e-audio.md`, `documentacao/ambiente-interativo/infraestrutura/AUDIO_E_VOZ.md` e `references/pedagogia-e-cobertura.md`.

## 9. Privacidade e direitos autorais

Nunca publique PDFs escolares reais, OCR bruto, renderizacoes privadas, prints do caderno, pastas identificadas por aluna, documentos pessoais, caches, relatorios ou temporarios. Crie textos, atividades e ilustracoes proprios. Use materiais privados para compreender conceitos e formatos pedagogicos, nao para reproduzir paginas, personagens, logos ou diagramacao.

## 10. Validacao proporcional ao risco

A politica de testes e exclusivamente a de `AGENTS.md`. Para toda mudanca de codigo, normalmente execute build, formatacao, lint e testes Playwright direcionados. Use `npm test` global apenas pelos gatilhos atuais do projeto; mudanca compartilhada, estrutural ou com alcance incerto antecipa a regressao correspondente.

Para testes locais inteligentes, consulte `validacao/PLANEJADOR.md` (criterios e comandos),
`validacao/ADICAO_INTEGRADA.md` (contratos de adicao), `validacao/COMPOSICAO_ATESTACAO.md`
(composicao/revisao deliberada), `validacao/IDENTIDADE.md` (identidade comprovada) e
`documentacao/ambiente-interativo/infraestrutura/TESTES_E_VALIDACAO_REAL.md` (politica tematica),
sempre subordinados a `AGENTS.md`. A elegibilidade depende da politica vigente, do planejador,
dos contratos resolvidos e da identidade comprovada; Playwright direcionado manualmente nao
constitui, por si, selecao local comprovada. R1 de adicao continua restrito as condicoes
demonstradas dos contratos; R2, ao contrato fechado de alteracoes SVG. R3/R4, alcance incerto,
contratos nao resolvidos ou identidade incompativel seguem o tratamento conservador da politica.

A selecao exige invocacao explicita do executor oficial, nao autoriza fabricar evidencias nem
atualizar fingerprints automaticamente e nao substitui a suite global obrigatoria em toda PR.
Esta skill apenas encaminha as fontes responsaveis; nao estabelece outra politica de testes.

Prefira testes reais e comandos deterministas. Filtre saidas longas e retorne apenas erros relevantes ou contagens PASS/FAIL. Leia `references/testes-git-publicacao.md`.

Para regressao de Leitura em worktrees, diferencie material real da crianca de fixture automatizada.
Nao copie automaticamente PDFs escolares privados entre copias nem enfraqueca a suite por sua
ausencia. Reutilize fixtures sinteticas e o preparo oficial indicados em `references/leitura.md`.

## 11. Gates de parada

Pare e informe antes de prosseguir quando:

- nao for possivel obter uma base adequada sem interferir em trabalho alheio, mesmo apos avaliar isolamento pelo protocolo de worktrees;
- uma inclusao aparentemente declarativa exigir mudanca compartilhada nao prevista;
- houver necessidade de destruir ou migrar progresso antigo;
- uma ferramenta local exigir instalacao ou elevacao nao autorizada;
- testes revelarem regressao compartilhada inesperada;
- material privado aparecer como candidato a versionamento;
- commit, push, PR, merge ou publicacao forem necessarios sem autorizacao explicita.

Nao esconda problemas alterando testes para faze-los passar.

## 12. Encerramento e uso real

O fluxo completo e:

**analise -> implementacao -> testes automatizados -> uso real por Alice/Mariana -> ajustes necessarios -> consolidacao -> publicacao**

Testes automatizados validam software. Uso real valida clareza, dificuldade, compreensao, ergonomia, valor pedagogico, ambiguidade, audio, imagens e regras de correcao. Registre validacao real somente quando o usuario a confirmar; pequenos achados podem orientar revisoes futuras sem reabrir automaticamente uma revisao concluida.

Antes de declarar uma implementacao pronta:

- resuma ID, chave, arquivo, questoes/etapas/pontos, cobertura pedagogica e infraestrutura reutilizada;
- informe arquivos compartilhados alterados ou confirme que nao houve;
- informe testes realmente executados e se a suite global foi exigida;
- execute `git diff --check`;
- confirme privacidade;
- pare antes de commit, push, PR ou merge salvo autorizacao explicita.

Para staging ou publicacao autorizados, siga `references/testes-git-publicacao.md` e preserve staging explicito.
