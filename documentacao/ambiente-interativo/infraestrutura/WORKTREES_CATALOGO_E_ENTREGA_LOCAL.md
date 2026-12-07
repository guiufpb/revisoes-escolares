# Worktrees, catálogo e entrega local

Este documento define o fluxo de isolamento, localização e acesso às revisões locais de todas
as matérias. Siga a precedência de `AGENTS.md`. A segurança do trabalho em worktree deve ser
acompanhada de uma entrega que permita ao responsável reencontrar e abrir a atividade.

## Escolha da cópia de trabalho

Use uma worktree quando houver conflito entre trabalhos pendentes, desenvolvimento simultâneo
ou risco concreto de interferência, especialmente em controladores, áudio, armazenamento e
navegação. Ter uma revisão aguardando validação ou publicação, por si só, não torna obrigatório
criar outra worktree. Uma inclusão compatível pode ocorrer na cópia habitual, preservando lotes
e alterações alheias; havendo conflito, interrompa a mistura e escolha isolamento adequado.

Antes de escrever, execute o preflight de Git. Identifique raiz, branch, HEAD, remoto, branch
padrão, commits locais fora da base remota, pendências, stashes, worktrees e capacidades da base.
Reutilize uma cópia adequada da tarefa quando possível; não ocupe uma de trabalho independente. Não
presuma que a branch remota padrão contém recursos presentes somente em outra cópia ou em
alterações não commitadas. Não faça stash, descarte, transplante ou merge automático de trabalho
alheio para obter uma base limpa. Criação/registro de worktree segue as ferramentas e regras
vigentes; commit, push, PR, merge e publicação continuam exigindo autorização explícita.

Registre qual cópia serve para desenvolvimento e qual é a pasta de uso habitual. Identifique-as
por Git e pelo launcher efetivamente utilizado, sem fixar um caminho de máquina na documentação
versionada. A pasta habitual não precisa estar na branch `main`: confirme sua branch real.

Uma worktree nova prepara os PDFs sintéticos de regressão pelo mecanismo oficial de
[Testes e validação real](TESTES_E_VALIDACAO_REAL.md#pdfs-sintéticos-e-preparo-reproduzível).
Não use cópia automática de materiais escolares privados como dependência da suíte.

## Descoberta seletiva entre worktrees (GOV.WT.1-C)

Este procedimento é obrigatório para mudanças estruturais, ampliação de capacidades
compartilhadas e criação ou evolução de infraestrutura. Uma inclusão declarativa simples,
com equivalente conhecido e suficiente, conserva o fluxo econômico existente. Se o alcance
passar a exigir mudança compartilhada, aplique o procedimento antes da implementação.

1. Confira a atualidade da base técnica e da skill, suas referências Git, pendências e
   capacidades efetivamente disponíveis. Registre diferenças relevantes em relação à base
   oficial identificada no preflight.
2. Obtenha os metadados de `git worktree list --porcelain`, sem percorrer recursivamente
   as cópias. Preserve a interpretação dos campos e dos caminhos informados pelo Git.
3. Produza em memória um resumo compacto, com uma linha por worktree, ordenado por caminho
   em ordem ordinal determinística. Inclua caminho, branch ou HEAD destacado, SHA do HEAD
   e condições relevantes presentes no retorno, como bare, locked e prunable. Mantenha os
   motivos informados pelo Git e as ausências explícitas. Não acrescente capacidades ou
   homologações inferidas desses metadados.
4. Selecione inicialmente até cinco candidatas pela relevância para a tarefa. Registre
   o critério de seleção, considerando os indícios conhecidos de conteúdo, contratos e
   infraestrutura. Não é necessário preencher cinco posições quando menos forem suficientes.
5. Leia somente os arquivos, contratos, documentação e evidências necessários nas candidatas
   selecionadas. Evite carregar integralmente relatórios extensos ou inventariar seus conteúdos
   privados. Metadados Git não comprovam automaticamente a existência de uma capacidade.
6. Justifique eventual ampliação com a lacuna concreta encontrada, as novas candidatas
   ou fontes necessárias e o alcance adicional da consulta.
7. Registre procedência, arquivos e contratos, dependências, compatibilidade com a base
   oficial, maturidade, validação humana conhecida e alcance das verificações disponíveis.
8. Distinga conteúdo commitado, alterações locais e o snapshot efetivamente homologado,
   incluindo a identificação e as limitações de suas evidências. Um HEAD ou uma declaração
   documental isolada não comprova que os bytes locais atuais foram testados.
9. Priorize reaproveitamento seguro antes de desenvolver infraestrutura. Descreva o menor
   conjunto compatível e a validação necessária antes de propor sua incorporação.

O resumo é uma apresentação operacional dos metadados do Git. Este procedimento não pressupõe
uma CLI própria de inventário compacto ou um serviço automático de descoberta na base oficial.
Os caminhos e registros de máquina permanecem privados, conforme as regras do catálogo.

Use os mecanismos ORG somente dentro dos contratos disponíveis na cópia consultada.
O [inventário ORG.4B–4D](../../../validacao/INVENTARIO_SEGURO.md) inspeciona caminhos explícitos,
sem enumerar diretórios. O [leitor ORG.5A](../../../validacao/REGISTRO_WORKTREES.md) consulta
registros privados opcionais, cuja ausência conserva o desconhecimento. O
[adaptador ORG.6A](../../../validacao/INTEGRACAO_EVIDENCIAS.md) converte relatórios em evidências
em memória. O [reconhecedor ORG.6B](../../../validacao/CLASSIFICADOR_SINTETICO.md) permanece
restrito à classe sintética de seu contrato. Nenhum desses alcances deve ser ampliado por
inferência para provar capacidades de worktrees reais.

A descoberta não autoriza copiar, alterar, integrar ou excluir trabalhos de outras worktrees.
As autorizações e a precedência de `AGENTS.md` continuam aplicáveis.

### Melhorias transversais candidatas à integração antecipada

Durante a descoberta, identifique e registre melhorias independentes, maduras e homologadas
que possam beneficiar outras frentes antes da integração completa da origem. Avalie o benefício
transversal, a procedência e as evidências do snapshot homologado, o menor conjunto de arquivos
e dependências, a compatibilidade com a base oficial, os riscos de regressão e a validação
proporcional ao alcance. Confirme a independência de funcionalidades experimentais incompletas.

O reaproveitamento da contenção de concorrência Node nas etapas VAL.LAB.3d/3e/4a/4b/4e é uma
referência histórica desse princípio. Suas medições pertencem aos ambientes e snapshots
observados e não constituem garantia universal de desempenho ou eliminação de timeouts.
O comando vigente e os critérios de validação permanecem em
[Testes e validação real](TESTES_E_VALIDACAO_REAL.md#contenção-de-recursos-na-suíte-node).

A identificação de uma candidata não autoriza transplante de código, staging, commit, push,
PR ou merge. Registre a proposta e obtenha a autorização aplicável antes da incorporação.

## Launcher, servidor e pronúncia

O [launcher principal](../../../abrir_ambiente_interativo.bat) e o
[launcher Chromium](../../../abrir_chromium_ambiente_interativo.bat) são wrappers de
[scripts/abrir-ambiente-local.ps1](../../../scripts/abrir-ambiente-local.ps1). Ambos passam
explicitamente a própria raiz; Chromium acrescenta a opção de navegador. O auxiliar valida
package.json, arquivos essenciais e dependências da cópia selecionada. Não troca de
worktree nem reúne atividades de outras branches.

Antes de preparar pronúncia ou abrir navegador, verifica a porta habitual e a identidade do
servidor. A preparação chama somente o
[auxiliar de pronúncia](../../../scripts/preparar-pronuncia-azure.ps1) da raiz selecionada.
O gateway existente continua opcional: falha não impede estudo ou áudio local. Consulte
[Pronúncia com Azure](PRONUNCIA_AZURE.md). Os comandos npm run dev e npm run interativo
continuam disponíveis, com porta 5173 e strictPort; o segundo solicita abertura do navegador.
Esses comandos diretos não preparam pronúncia nem reutilizam servidores. Para o fluxo completo,
use o auxiliar compartilhado.

Uma entrega isolada deve oferecer acesso por duplo clique, além do diretório e do caminho até
o cartão. Reutilize os auxiliares; não duplique gateway, credenciais, fila de áudio ou controlador.
Não redirecione o launcher automaticamente à tarefa mais recente. Verifique destinos dos atalhos
e dependências; diferencie inspeção de abertura efetivamente testada.

Na origem habitual, o auxiliar inicia Vite com --host 127.0.0.1 --port 5173 --strictPort.
A proteção também está em vite.config.js e nos comandos npm; impede porta alternativa mesmo
se a ocupação ocorrer entre conferência e início. A identidade é confirmada após iniciar e
imediatamente antes de abrir, inclusive após atrasos de login Azure. O Vite criado fica oculto;
mantenha a janela do launcher aberta durante o estudo. A limpeza só pode encerrar o processo
criado pela própria invocação. Ao reutilizar um servidor confirmado, não assume sua propriedade
nem o encerra.

Progresso depende de protocolo, host, porta, perfil do navegador e chaves da aplicação. Mudança
de origem ou perfil pode mostrar armazenamento separado; não diagnostique perda nem limpe,
copie ou migre progresso automaticamente. Mantenha os contratos de
[Armazenamento e progresso](ARMAZENAMENTO_E_PROGRESSO.md).

### Identidade e ocupação da porta

O plugin de desenvolvimento em
[scripts/identidade-ambiente-local.cjs](../../../scripts/identidade-ambiente-local.cjs) fornece
GET /__revisoes_local__/identity (e HEAD). A resposta contém somente application:
revisoes-escolares, schema: 1 e copyId. O ID é SHA-256 da raiz real normalizada, com namespace
e versão; normaliza caixa no Windows. Não inclui branch, caminho absoluto, usuário, catálogo
ou variáveis Azure. Identifica a cópia para impedir reuso acidental; não autentica contra
processos locais maliciosos capazes de imitar o protocolo.

O endpoint é de desenvolvimento, não entra no bundle e não executa ações ou comandos. Recusa
métodos diferentes de GET/HEAD, Host não local e Origin diferente do próprio servidor; usa
Cache-Control: no-store. O Vite bloqueia o catálogo privado e os diretórios locais tmp,
output, .codex e .git, também nas URLs /@fs/ correspondentes à raiz servida.

| Situação em 5173 | Comportamento do auxiliar |
| --- | --- |
| Livre | Prepara pronúncia opcional da raiz escolhida, inicia com strictPort e confirma identidade. |
| Mesma cópia, identidade válida | Compara o ID esperado e revalida antes de reutilizar/abrir. |
| Outra cópia | Recusa abertura e preparação; não encerra o servidor. |
| Identidade ausente, inválida ou serviço estranho | Informa identidade indisponível; exige identificação e ação explícita do responsável. |

Um servidor legado ativo não recebe identidade inventada nem é presumido como entrada do
catálogo. Quando a porta está livre, o auxiliar pode servir uma cópia antiga explicitamente
selecionada usando o executável Vite dela e a configuração de desenvolvimento da infraestrutura.
A nova instância recebe identidade sem editar essa worktree. As dependências da cópia e da
infraestrutura devem permanecer instaladas; não remova a cópia que fornece o auxiliar enquanto
os atalhos privados dependerem dela.

Opções locais: -Raiz, -Navegador Chromium, -SomentePronuncia, -SemPronuncia e -Verificar.
-Verificar apenas valida e diagnostica, sem pronúncia, servidor ou navegador. Não há parâmetro
de porta habitual nem seleção de raiz pelo navegador. -SomentePronuncia também recusa um
servidor de outra cópia ou sem identidade na porta habitual.

### Evidências e limites da validação de 07/10/2026

Os testes Windows cobrem duas raízes, espaços/acentos, dependências, porta livre, mesma/outra
cópia, respostas inválidas, strictPort e corrida de porta. A partida real do auxiliar em cópia
legada foi verificada em porta isolada explicitamente pelo harness. Os dois .bat também foram
executados contra o servidor legado real em 5173 e recusaram a abertura.

Na auditoria inicial, esse servidor foi preservado e a abertura manual com 5173 livre ficou
pendente. Posteriormente, o responsável forneceu validação humana dos dois launchers: navegador
padrão e Chromium abriram http://127.0.0.1:5173/ambiente_interativo/index.html, com perfis e revisões
carregados. O Vite exibiu Local: http://127.0.0.1:5173/ e nenhuma porta alternativa foi observada.
O responsável também informou gateway em http://127.0.0.1:5190 e /health com ok:true e configured:true.
Essa é evidência humana fornecida pelo responsável, não validação visual executada pelo Codex;
ela não comprova avaliação de pronúncia, uso de microfone, audição ou uso infantil. Comandos,
isolamento e limitação de CI Windows constam em [Testes e validação real](TESTES_E_VALIDACAO_REAL.md).

### Otimização da configuração externa — 09/10/2026

O auxiliar continua executando o Vite instalado na cópia selecionada, com raiz explícita e
configuração da infraestrutura. A configuração não deve usar seu próprio `__dirname` para
excluir artefatos de outra cópia. O plugin local de observação captura `config.root` em
`configResolved`, antes da criação do watcher, e adiciona um predicado específico por servidor.
Ele exclui somente `tmp`, `output` e `MINHAS_REVISOES_LOCAIS` no primeiro nível da raiz servida.
Raízes irmãs, fontes internas homônimas e uma checkout localizada sob `.codex` ou `tmp` não
são excluídas por esse predicado. Configuração, fontes, CSS, imagens e bundles seguem observados.
Opções de observação recebidas são preservadas, inclusive a desativação explícita do watcher.

PostCSS é explícito, sem plugins externos. A descoberta usa os padrões relativos
`ambiente_interativo/index.html` e `ambiente_interativo/leitor.html`: Vite considera somente
os arquivos existentes na raiz servida. A ausência do leitor opcional não habilita uma busca
geral por HTML. Ao acrescentar outro HTML funcional, inclua-o deliberadamente e teste a cópia
antiga sem esse arquivo. Não exclua imagens, SVGs, PDFs ou fontes para reduzir descoberta.

Uma configuração interna pode usar sua própria raiz quando ela coincide com a aplicação;
isso não é uma garantia para configurações externas. Não transplante o arquivo inteiro:
preserve identidade, bloqueios HTTP, `fs.deny`, host, porta estrita e bloco de build. O ajuste
de desenvolvimento não muda launcher, gateway, portas ou chaves de progresso.

Para novos atalhos, confira destino, argumentos, branch e conteúdo, e execute os contratos de
configuração externa e abertura descritos em [Testes e validação real](TESTES_E_VALIDACAO_REAL.md).
Use portas temporárias, contextos isolados e fixtures sintéticas; não dispute origens de estudo.
O caso de recarregamento precisa executar o Vite da raiz servida, como faz o auxiliar real.
Um teste que empresta o runtime de outra raiz introduz URLs absolutas de dependências externas
e não representa integralmente esse contrato.

Identidade continua identificando a raiz, não versão de configuração nem progresso. Cópias na
mesma origem/perfil podem acessar a mesma chave de revisão; portas diferentes têm armazenamento
separado. Não copie, migre ou limpe dados para conferir a atualização. Instâncias já abertas
precisam de reinício controlado pelo responsável para carregar a nova configuração; o auxiliar
pode reutilizar uma instância da mesma raiz ainda com a configuração anterior.

A integração remota concilia este plugin com a configuração habitual do PR #37: quando a
configuração está dentro da aplicação, a raiz resolvida coincide com a raiz habitual; quando
externa, a regra acompanha a cópia atendida. PostCSS, entradas HTML, build/PDF.js, identidade,
host, porta estrita e proteções HTTP permanecem. Os auxiliares necessários já estão na main;
novas worktrees não dependem de arquivos exclusivos da branch original.

O responsável confirmou a validação humana das entradas 03 (Play Time, 5173, gateway
disponível, imagens e progresso), 06 (Transportes, 5173 após liberação, questões 16/17,
progresso e novas respostas) e 09 (Ciências, 5187, ilustrações, Desktop Amplo e progresso).
Também confirmou a recusa de outra worktree em 5173 ocupada. São relatos humanos da
implementação local, sem alegação de avaliação real de pronúncia ou validação da nova base.
Essa etapa humana está concluída; a base reconciliada recebe validação automatizada própria.
Publicar o PR não atualiza atalhos, catálogo, servidores nem a pasta habitual.

## Catálogo privado de revisões locais

Ao entregar uma revisão ainda isolada, registre ou atualize sua entrada no catálogo local,
quando existente. Na instalação que motivou este fluxo, ele é `MINHAS_REVISOES_LOCAIS`, na pasta
habitual identificada por Git. O nome é uma convenção local; não crie catálogos concorrentes em
cada worktree. Preserve entradas anteriores e confirme a localização antes de atualizar.

Cada entrada deve permitir recuperar:

- perfil, matéria, título e IDs de revisão/unidade quando disponíveis;
- diretório, branch e arquivo de conteúdo, com caminho até o cartão;
- data da conferência, disponibilidade da cópia e forma de abertura;
- localização da integração: isolada, cópia de integração ou pasta habitual;
- evidências e pendências de testes, validação humana e ações de Git/publicação.

Localização e validação são informações distintas. A presença do arquivo não comprova testes;
testes simulados não comprovam audição humana, Azure real ou uso infantil. Registre origem e
alcance de resultados recebidos de outro chat. Não transforme “merge remoto concluído” em
“pasta habitual atualizada” nem deduza que todas as atividades estão numa cópia de integração.

Na instalação inspecionada, o catálogo contém `catalogo-local.json`, um índice legível,
instruções e atalhos. Essa organização não é um formato obrigatório para outras instalações.
Seus registros de estado são descritivos; eles não formam um controlador de progresso nem um
novo schema do aplicativo. Preserve compatibilidade dos auxiliares ao alterar o formato.
Metadados estruturados adicionais precisam ser definidos e verificados na tarefa correspondente.

O auxiliar privado existente pode delegar a abertura ao auxiliar compartilhado com raiz
explicitamente selecionada. Preserve os argumentos dos atalhos antes de adaptá-lo. No modo de
pronúncia, escolha a entrada indicada ou solicite seleção/cancelamento sem uma entrada padrão;
nunca use a primeira disponível. Na adaptação local de 07/10/2026, JSON e 17 atalhos foram
preservados; apenas auxiliar e instruções privados mudaram. O atalho .url para ambiente já
em execução continua sendo acesso explícito ao servidor atual, sem seleção de cópia ou garantia
de identidade; suas instruções distinguem esse acesso do fluxo verificado.

Mantenha caminhos absolutos, comandos locais, atalhos e registros privados fora do Git, usando
exclusão local apropriada. Não publique o catálogo da máquina, PDFs, OCR, prints ou credenciais.
Não importe os arquivos privados para bundles nem suponha que exclusão do Git substitui os
cuidados com recursos servidos ou exportados. A documentação versionada registra o procedimento,
não a lista privada de diretórios da família.

Atualize a entrada quando houver entrega, pausa relevante, integração ou mudança de localização.
Se uma cópia desaparecer, conserve sua referência e marque o acesso indisponível até localizar
o trabalho; não apague a entrada silenciosamente nem recrie conteúdo como se fosse a mesma versão.
O catálogo facilita localizar: não é backup, integração ou autorização para arquivar worktrees.

## Integração e encerramento

### Registro auxiliar do ciclo de vida — ORG.5A

O [registro privado v1](../../../validacao/REGISTRO_WORKTREES.md) é uma fonte auxiliar
opcional, com UUID persistente por worktree, declarações e observações reconciliáveis.
Seus arquivos reais ficam em diretório central privado externo às checkouts e ao catálogo;
não substituem `copyId` nem `MINHAS_REVISOES_LOCAIS`. O leitor apenas consulta/valida,
sem criar arquivos ou reconstruir o histórico. Estado declarado, referências históricas
e observações independentes têm procedências distintas. Nenhum campo autoriza limpeza.
O envelope mínimo de evidências permite evolução paralela da ORG.6, sem acoplar o futuro
classificador ao schema completo dos registros. Classificação e manutenção não estão
implementadas nesta etapa.

A integração à pasta habitual é uma etapa explícita, sujeita às autorizações de Git vigentes.
Identifique base e destino, preserve mudanças locais, resolva conflitos e execute as verificações
exigidas pelo alcance. Não copie pastas inteiras nem reúna branches para apenas facilitar acesso.
Atualize os registros da revisão e do catálogo sem alterar suas chaves de progresso indevidamente.

Commit, push, PR e merge remoto não atualizam automaticamente a pasta local que o responsável abre.
Depois da integração autorizada, confirme que essa pasta/branch contém a revisão e que o
launcher e o servidor apresentam o cartão, preservando a origem e o perfil habituais. Diferencie
pronta para validação, validada, integrada localmente e publicada.

Antes de remover ou arquivar uma worktree, confirme preservação recuperável do trabalho e acesso
funcional à atividade. Arquivos ignorados necessários não devem ser considerados incluídos em
um snapshot sem verificação. Não elimine materiais privados, estado ou cópias alheias por rotina.
Siga as regras das ferramentas de arquivamento e a autorização aplicável.

## Catálogo dentro do ambiente interativo — proposta futura

**Ainda não implementado.** A proposta é uma seção do responsável para localizar atividades,
mantendo o fluxo infantil e os controladores de revisão existentes. Sua implementação exige
escopo próprio, preflight, definição de dados/ações, verificação visual e testes.

O primeiro incremento recomendado é um painel de consulta:

1. Exibir perfil, matéria, título, localização, disponibilidade e pendências verificáveis.
2. Para uma revisão registrada na cópia em execução, abrir pelo roteamento existente e consultar
   seu progresso pela chave principal, sem criar um cartão ou progresso paralelo.
3. Para atividade somente em outra cópia, indicar “fora desta cópia” e oferecer instruções de
   acesso. Uma referência não deve fingir que o conteúdo foi integrado ou está disponível ali.
4. Ler apenas uma fonte local opcional e validada, definida na implementação; sem ela, preservar
   a aplicação atual. Distinguir a fonte privada de localização do registro normal de revisões.
5. Tratar caminho antigo, arquivo ausente, dados inválidos, entradas duplicadas e estado
   desatualizado sem fabricar disponibilidade, conclusão ou validação.

Uma página web comum não pode ler livremente diretórios Git nem iniciar um `.bat`, atalho ou
comando do sistema por um link convencional. Portanto, não prometer um botão de abertura de
outra worktree sem mecanismo local compatível e testado. A ação de abrir revisão da cópia atual
é diferente de iniciar o servidor de outra cópia.

Se um incremento posterior precisar coordenar servidores pelo navegador, deverá definir um
auxiliar local separado, com ações explícitas do responsável, IDs permitidos e diretórios
confirmados. Não aceitar comandos ou caminhos arbitrários vindos do navegador ou do catálogo;
validar origem, entradas e ciclo de vida, preservar servidores alheios e não mudar a origem
habitual silenciosamente. Não ampliar o gateway de pronúncia para execução genérica de comandos.
Nenhum serviço ou modificação de launcher está autorizado automaticamente por esta proposta.

Uma futura implementação deve testar navegação, teclado/toque, foco, isolamento, fonte ausente
ou inválida, referência externa indisponível, atualização após integração e separação entre
localização e progresso. Mudanças em navegação, registros, armazenamento, launcher ou estrutura
seguem os gatilhos de [Testes e validação real](TESTES_E_VALIDACAO_REAL.md), além dos contratos
de [Layout e acessibilidade](LAYOUT_E_ACESSIBILIDADE.md). Testes de serviços usam simulações;
não ativar microfone ou consumir Azure como efeito de consultar o catálogo.

## Checklist de entrega

- [ ] Cópia, branch, base e lote identificados; trabalho alheio preservado.
- [ ] Isolamento justificado e capacidades confirmadas na base efetiva.
- [ ] Atividade registrada no catálogo privado existente, com evidências e pendências precisas.
- [ ] Acesso por duplo clique e caminho até o cartão entregues; pronúncia preparada quando aplicável.
- [ ] Origem/perfil habituais preservados; conflito de porta tratado sem encerrar servidor alheio.
- [ ] Inspeção, testes simulados e validação humana diferenciados no relato.
- [ ] Após integração autorizada, pasta habitual e entrada do catálogo reconferidas.
- [ ] Antes de arquivar, preservação do trabalho e acesso verificados.
