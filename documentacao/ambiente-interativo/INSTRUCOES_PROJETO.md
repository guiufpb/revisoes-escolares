# Instruções atualizadas do projeto

## Objetivo

Manter o **Revisões Escolares** como ambiente local, infantil, acessível e confiável. Toda mudança
deve conservar o que já funciona, preservar progresso e permitir que a estudante se recupere de
erros sem abandonar a atividade.

## Antes de alterar

1. Leia `AGENTS.md`, este mapa e o documento temático relacionado.
2. Execute `git status --short --branch` e preserve trabalho pendente e stashes.
3. Identifique perfil, matéria, revisão, controlador, chave e testes atingidos.
4. Para revisão nova, leia o modelo e examine uma implementação equivalente.
5. Não reprocese material escolar já sintetizado sem dúvida pontual indispensável.

## Arquitetura

1. **HTML/CSS:** painéis, cartões, controles e layout.
2. **Registros:** metadados de revisões, Inglês e Leitura.
3. **Controladores compartilhados:** navegação, armazenamento, áudio, questionários, leitura e
   Matemática.
4. **Conteúdo por perfil:** `ambiente_interativo/revisoes/alice/` e `mariana/`.
5. **Build:** `app.entry.js` gera `app.bundle.js`; PDF.js tem build próprio.
6. **Testes:** Playwright e axe-core em `tests/`.

Comportamento reutilizável pertence aos controladores; enunciados, respostas e exemplos pertencem
ao conteúdo. Não duplique um motor inteiro para trocar matéria ou perguntas.

## Roteamento por domínio

- [Laboratório de Atividades Avulsas](infraestrutura/LABORATORIO_ATIVIDADES_AVULSAS.md):
  LAB.2D.4 acrescenta alternância explícita principal/responsável, validação estrita e recuperação
  da origem à execução opt-in LAB.2D.3; Fase B global integral aprovada;
  LAB.2D.5 acrescenta escolha visual Desktop Amplo antes da abertura (global integral aprovada).
  LAB.2D.6A valida estruturalmente contrato v2 de ditados; admissão operacional segue v1,
  sem áudio/execução v2 (global integral aprovada).
  LAB.2D.6B integra adaptação/áudio internos com apresentação neutra e en-US opt-in;
  admissão v2 segue bloqueada (global integral aprovada).
  LAB.2D.6C.1 prepara reconhecimento compartilhado, projeção e análise estrita de snapshots,
  backup e journal; operações públicas v2 continuam bloqueadas (Fase B global integral aprovada).
  LAB.2D.6C.2 integra admissão operacional v2, identidade/progresso/recuperação autênticos e
  apresentação neutra; Fase B global integral aprovada. Sem novas interfaces de backup/administração.
  Não altera o catálogo oficial nem os contratos de adição integrada ou ORG.
- [Áudio e voz](infraestrutura/AUDIO_E_VOZ.md): `audio.js`, ditado, prefixos, vozes e validação
  humana. O protótipo opt-in de microfone e Azure tem contrato próprio em
  [Pronúncia com Azure](infraestrutura/PRONUNCIA_AZURE.md).
- [Questionários e interações](infraestrutura/QUESTIONARIOS_E_INTERACOES.md): campos, alternativas,
  seleção, ordenação, mapa visual e motores declarativos.
- [Pedagogia especializada de Inglês](../../.agents/skills/revisoes-escolares/references/ingles.md):
  análise, estudo ativo, contexto autossuficiente e consolidação.
- [Armazenamento e progresso](infraestrutura/ARMAZENAMENTO_E_PROGRESSO.md): chaves, normalização,
  recarga, isolamento e limpeza.
- [Layout e acessibilidade](infraestrutura/LAYOUT_E_ACESSIBILIDADE.md): desktop amplo, celular,
  teclado, toque e axe-core.
- [Testes e validação real](infraestrutura/TESTES_E_VALIDACAO_REAL.md): comandos, matriz de risco,
  suíte global e limites da automação.
- [Worktrees, catálogo e entrega local](infraestrutura/WORKTREES_CATALOGO_E_ENTREGA_LOCAL.md):
  isolamento por risco, localização das atividades, abertura local e integração à pasta
  habitual; a apresentação do catálogo no ambiente interativo é proposta futura.
- [Matemática e ordenação](infraestrutura/MATEMATICA_E_ORDENACAO.md): cenas, operações, cartões e
  regras manipulativas.
- [Leitura e PDF.js](infraestrutura/LEITURA_E_PDF.md): cadastro de livros, leitor e integração.
- [Qualidade das questões](pedagogia/QUALIDADE_DAS_QUESTOES.md): ambiguidade, bancos fechados,
  imagens e distribuição de gabarito.
- [Computação](../computacao/README.md): fluxo editorial e continuidade da coleção.

## Decisões transversais

- Preserve o contrato `errar → conferir → corrigir → conferir → avançar → voltar → recarregar`.
- Uma rodada com novo significado recebe ID ou chave versionada nova; a anterior não é apagada.
- A aplicação continua sem dependência obrigatória da internet e sem serviço externo de voz.
- Bundles gerados nunca são editados manualmente.
- O servidor observa fontes, não artefatos de testes ou catálogos privados. A política de
  processamento CSS, entradas Vite e comparação dev/preview fica em
  [Testes e validação real](infraestrutura/TESTES_E_VALIDACAO_REAL.md).
- Preserve a qualidade das imagens; meça bytes, requisições e variantes antes de atribuir
  lentidão às dimensões visuais ou acrescentar outra infraestrutura de carregamento.
- Conteúdo privado orienta a análise, mas não entra no repositório.
- Interface global, controladores e persistência só mudam quando a capacidade precisa ser comum.
- Uma capacidade compartilhada entre sessões deve, quando apropriado, manter uma fonte única de
  conteúdo e progresso completamente independente por sessão e chave; isso não a torna universal.
- `INVENTARIO_IMPLEMENTACOES.md` descreve o estado atual; o relatório interativo registra fatos
  históricos; ADRs explicam decisões; documentos temáticos guardam regras vigentes.
- Consulte o protocolo de worktrees na escolha da cópia, na entrega isolada e na integração à
  pasta habitual; localização, testes, validação humana e publicação são estados distintos.

## Pedidos sucintos para novas revisões

Use o [modelo de nova revisão](../../ambiente_interativo/revisoes/MODELO_NOVA_REVISAO.txt)
como roteiro de execução. No pedido, descreva o que varia nesta entrega: perfil, série,
matéria, tema e cobertura, síntese ou referências disponíveis, produto esperado e restrições
específicas. Para uma revisão existente, identifique também a versão ou chave anterior e a
compatibilidade esperada. Indique o critério de aceite que depende de avaliação humana.

Use [Qualidade das questões](pedagogia/QUALIDADE_DAS_QUESTOES.md) para autoria, cobertura e
revisão pedagógica. Encaminhe as regras comuns aos documentos do projeto, seguindo a precedência de
[AGENTS.md](../../AGENTS.md) e o roteamento por domínio acima. Para Matemática, indique
quais conceitos, representações e decisões a criança deve praticar. Para Inglês,
indique as habilidades, os contextos que precisam estar no percurso e a função da escuta,
da escrita ou da fala. Identifique uma revisão equivalente quando ela for relevante.
Confirme as capacidades na base escolhida antes de propor exemplos executáveis.

## Critérios de aceite

- Pedido funciona no fluxo real e comportamento fora do escopo foi preservado.
- Perfis, revisões, chaves e pontos continuam isolados.
- Erro permanece corrigível e a recarga restaura lógica e interface.
- Teclado, toque e mouse têm caminhos adequados; celular não tem overflow horizontal.
- Build, formatação, lint e testes aplicáveis passaram.
- Documentação e inventário refletem a capacidade atual.
- Git e privacidade foram auditados antes de qualquer publicação autorizada.

## GitHub e publicação

- Use branch com prefixo `codex/` e preserve commits e trabalho local existente.
- Selecione arquivos intencionais; não use `git add -A`, `git add .` ou `git add -f` como atalho.
- Commit, push, PR, merge e publicação exigem autorização explícita.
- Mantenha a PR em rascunho enquanto houver trabalho ou decisão pendente.
- Antes do merge, aguarde o check **Formatação, lint e testes**; abra logs completos somente para
  investigar falha.
- Não exponha dados pessoais em issue, commit, PR ou artefato público.
