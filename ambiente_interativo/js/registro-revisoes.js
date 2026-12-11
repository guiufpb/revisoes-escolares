(function () {
  'use strict';

  var revisoes = [
    {
      id: 'mariana-gramatica-portugues-revisao-dezembro-2026',
      aluno: 'mariana',
      titulo: 'Aventuras com as palavras — Revisão de Português e Gramática',
      cartaoId: 'abrir-mariana-gramatica-portugues-revisao-dezembro-2026',
      painelId: 'tela-gramatica-mariana',
      chaveArmazenamento: 'revisoesEscolares.mariana.gramatica.portuguesRevisaoDezembro2026.v1',
      totalEtapas: 30,
      controladorCompartilhado: 'gramatica-questionarios',
    },
    {
      id: 'alice-gramatica-noticias-substantivos-dezembro-2026',
      aluno: 'alice',
      titulo: 'Notícias e desafios de Gramática',
      cartaoId: 'abrir-alice-gramatica-noticias-substantivos-dezembro-2026',
      painelId: 'tela-gramatica-mariana',
      chaveArmazenamento: 'revisoesEscolares.alice.gramatica.noticiasSubstantivosDezembro2026.v1',
      totalEtapas: 27,
      controladorCompartilhado: 'gramatica-questionarios',
    },
    {
      id: 'alice-gramatica-pontuacao-interpretacao-outubro-2026',
      aluno: 'alice',
      titulo: 'Sinais de pontuação e interpretação de texto',
      cartaoId: 'abrir-alice-gramatica-pontuacao-interpretacao-outubro-2026',
      painelId: 'tela-gramatica-mariana',
      chaveArmazenamento: 'revisoesEscolares.alice.gramatica.pontuacaoInterpretacaoOutubro2026.v1',
      totalEtapas: 30,
      controladorCompartilhado: 'gramatica-questionarios',
    },
    {
      id: 'alice-historia-caixa-lembrancas-outubro-2026',
      aluno: 'alice',
      titulo: 'A caixa de lembranças',
      cartaoId: 'abrir-historia-caixa-lembrancas-outubro-2026',
      painelId: 'tela-gramatica-mariana',
      chaveArmazenamento: 'revisoesEscolares.alice.historia.caixaLembrancasOutubro2026.v1',
      totalEtapas: 6,
      controladorCompartilhado: 'gramatica-questionarios',
    },
    {
      id: 'mariana-gramatica-singular-plural-cotidiano-outubro-2026',
      aluno: 'mariana',
      titulo: 'Singular e plural no cotidiano',
      cartaoId: 'abrir-mariana-gramatica-singular-plural-cotidiano',
      painelId: 'tela-gramatica-mariana',
      chaveArmazenamento:
        'revisoesEscolares.mariana.gramatica.singularPluralCotidianoOutubro2026.v1',
      totalEtapas: 8,
      controladorCompartilhado: 'gramatica-questionarios',
    },
    {
      id: 'mariana-ingles-means-of-transportation-outubro-2026',
      aluno: 'mariana',
      titulo: 'Moving Around · Transport & Safety',
      cartaoId: 'abrir-ingles-transportes-outubro',
      painelId: 'tela-ingles',
      chaveArmazenamento: 'revisoesEscolares.mariana.ingles.meansOfTransportationOutubro2026.v1',
      totalEtapas: 46,
      possuiAudio: true,
      controladorCompartilhado: 'ingles',
    },
    {
      id: 'alice-matematica-dezenas-numeros-dinheiro-outubro-2026',
      aluno: 'alice',
      titulo: 'Dezenas, números e dinheiro — descobertas da Alice',
      cartaoId: 'abrir-matematica-dezenas-numeros-dinheiro-outubro-2026',
      painelId: 'tela-gramatica-mariana',
      chaveArmazenamento: 'revisoesEscolares.alice.matematica.dezenasNumerosDinheiroOutubro2026.v1',
      totalEtapas: 25,
      possuiAudio: true,
      controladorCompartilhado: 'gramatica-questionarios',
    },
    {
      id: 'alice-geografia-brincadeiras-lazer-outubro-2026',
      aluno: 'alice',
      titulo: 'Brincar, conviver e descobrir lugares',
      cartaoId: 'abrir-geografia-brincadeiras-lazer-outubro-2026',
      painelId: 'tela-gramatica-mariana',
      chaveArmazenamento: 'revisoesEscolares.alice.geografia.brincadeirasLazerOutubro2026.v1',
      totalEtapas: 30,
      possuiAudio: true,
      controladorCompartilhado: 'gramatica-questionarios',
    },
    {
      id: 'mariana-geografia-paisagens-qualidade-vida-outubro-2026',
      aluno: 'mariana',
      titulo: 'Lugares de viver, cuidar e transformar',
      cartaoId: 'abrir-geografia-paisagens-outubro-mariana',
      painelId: 'tela-gramatica-mariana',
      chaveArmazenamento:
        'revisoesEscolares.mariana.geografia.paisagensQualidadeVidaOutubro2026.v1',
      totalEtapas: 30,
      possuiAudio: true,
      controladorCompartilhado: 'gramatica-questionarios',
    },
    {
      id: 'alice-ciencias-sustentabilidade-rotina-objetos-outubro-2026',
      aluno: 'alice',
      titulo: 'Objetos, rotina e cuidado com o ambiente',
      cartaoId: 'abrir-ciencias-sustentabilidade-alice',
      painelId: 'tela-gramatica-mariana',
      chaveArmazenamento:
        'revisoesEscolares.alice.ciencias.sustentabilidadeRotinaObjetosOutubro2026.v1',
      totalEtapas: 30,
      possuiAudio: false,
      controladorCompartilhado: 'gramatica-questionarios',
    },
    {
      id: 'mariana-ciencias-sol-sombras-materiais-outubro-2026',
      aluno: 'mariana',
      titulo: 'Investigando o Sol, as sombras e os materiais',
      cartaoId: 'abrir-ciencias-sol-sombras-materiais',
      painelId: 'tela-gramatica-mariana',
      chaveArmazenamento: 'revisoesEscolares.mariana.ciencias.solSombrasMateriaisOutubro2026.v1',
      totalEtapas: 30,
      possuiAudio: true,
      controladorCompartilhado: 'gramatica-questionarios',
    },
    {
      id: 'alice-historia-objetos-memorias-outubro-2026',
      aluno: 'alice',
      titulo: 'Objetos e histórias — Uma investigação da Alice',
      cartaoId: 'abrir-historia-objetos-memorias-outubro-2026',
      painelId: 'tela-gramatica-mariana',
      chaveArmazenamento: 'revisoesEscolares.alice.historia.objetosMemoriasOutubro2026.v1',
      totalEtapas: 30,
      possuiAudio: true,
      controladorCompartilhado: 'gramatica-questionarios',
    },
    {
      id: 'mariana-historia-transportes-memorias-outubro-2026',
      aluno: 'mariana',
      titulo: 'Uma viagem pelas histórias e memórias',
      cartaoId: 'abrir-historia-memorias-outubro-mariana',
      painelId: 'tela-gramatica-mariana',
      chaveArmazenamento: 'revisoesEscolares.mariana.historia.transportesMemoriasOutubro2026.v1',
      totalEtapas: 30,
      possuiAudio: true,
      controladorCompartilhado: 'gramatica-questionarios',
    },
    {
      id: 'alice-historia-familias-objetos-agosto-2026',
      aluno: 'alice',
      titulo: 'Famílias e objetos: ontem e hoje',
      cartaoId: 'abrir-historia-familias-objetos',
      painelId: 'tela-gramatica-mariana',
      chaveArmazenamento: 'revisoesEscolares.alice.historia.familiasObjetosAgosto2026.v1',
      totalEtapas: 20,
      possuiAudio: true,
      controladorCompartilhado: 'gramatica-questionarios',
    },
    {
      id: 'mariana-historia-convivencia-transportes-agosto-2026',
      aluno: 'mariana',
      titulo: 'Convivência nos transportes: ontem e hoje',
      cartaoId: 'abrir-historia-transportes',
      painelId: 'tela-gramatica-mariana',
      chaveArmazenamento: 'revisoesEscolares.mariana.historia.convivenciaTransportesAgosto2026.v2',
      totalEtapas: 30,
      possuiAudio: true,
      controladorCompartilhado: 'gramatica-questionarios',
    },
    {
      id: 'mariana-geografia-transportes-comunicacao-setembro-2026',
      aluno: 'mariana',
      titulo: 'Meios de transporte e comunicação',
      cartaoId: 'abrir-geografia-transportes-comunicacao',
      painelId: 'tela-gramatica-mariana',
      chaveArmazenamento:
        'revisoesEscolares.mariana.geografia.transportesComunicacaoSetembro2026.v1',
      totalEtapas: 30,
      possuiAudio: true,
      controladorCompartilhado: 'gramatica-questionarios',
    },
    {
      id: 'alice-geografia-moradias-lugares-interior-setembro-2026',
      aluno: 'alice',
      titulo: 'Moradias, lugares e cômodos',
      cartaoId: 'abrir-geografia-moradias-lugares-interior',
      painelId: 'tela-gramatica-mariana',
      chaveArmazenamento:
        'revisoesEscolares.alice.geografia.moradiasLugaresInteriorSetembro2026.v1',
      totalEtapas: 25,
      possuiAudio: true,
      controladorCompartilhado: 'gramatica-questionarios',
    },
    {
      id: 'alice-ciencias-origem-materiais',
      aluno: 'alice',
      titulo: 'Origem dos materiais',
      cartaoId: 'materia-ciencias',
      painelId: 'tela-revisao',
      chaveArmazenamento: 'revisoesEscolares.alice.ciencias.origemMateriais',
      totalEtapas: 1,
      possuiDesenho: true,
    },
    {
      id: 'alice-ciencias-objetos-emocoes-alimentacao-setembro-2026',
      aluno: 'alice',
      titulo: 'Objetos, emoções e alimentação',
      cartaoId: 'abrir-ciencias-alice-objetos-emocoes-alimentacao',
      painelId: 'tela-gramatica-mariana',
      chaveArmazenamento:
        'revisoesEscolares.alice.ciencias.objetosEmocoesAlimentacaoSetembro2026.v1',
      totalEtapas: 30,
      possuiAudio: true,
      controladorCompartilhado: 'gramatica-questionarios',
    },
    {
      id: 'mariana-ciencias-plantas-sol-setembro-2026',
      aluno: 'mariana',
      titulo: 'Plantas, seres vivos e a luz do Sol',
      cartaoId: 'abrir-ciencias-plantas-sol',
      painelId: 'tela-gramatica-mariana',
      chaveArmazenamento: 'revisoesEscolares.mariana.ciencias.plantasSolSetembro2026.v1',
      totalEtapas: 30,
      possuiAudio: true,
      controladorCompartilhado: 'gramatica-questionarios',
    },
    {
      id: 'alice-ingles-at-school-unidade-3',
      aluno: 'alice',
      titulo: 'English Review – Unit 3: At School',
      cartaoId: 'materia-ingles',
      painelId: 'tela-ingles',
      chaveArmazenamento: 'revisoesEscolares.alice.ingles.atSchoolUnidade3.v1',
      totalEtapas: 37,
      possuiAudio: true,
      controladorCompartilhado: 'ingles',
    },
    {
      id: 'mariana-ingles-at-school-unidade-3',
      aluno: 'mariana',
      titulo: 'English Review – Unit 3: At School',
      cartaoId: 'materia-ingles',
      painelId: 'tela-ingles',
      chaveArmazenamento: 'revisoesEscolares.mariana.ingles.atSchoolUnidade3.v1',
      totalEtapas: 37,
      possuiAudio: true,
      controladorCompartilhado: 'ingles',
    },
    {
      id: 'mariana-ingles-city-life-unidade-5',
      aluno: 'mariana',
      titulo: 'English Review - Unit 5: City Life',
      cartaoId: 'abrir-ingles-city-life',
      painelId: 'tela-ingles',
      chaveArmazenamento: 'revisoesEscolares.mariana.ingles.cityLifeUnidade5.v2',
      totalEtapas: 103,
      possuiAudio: true,
      controladorCompartilhado: 'ingles',
    },
    {
      id: 'alice-ingles-at-the-farm-unidade-5',
      aluno: 'alice',
      titulo: 'English Review - Unit 5: At the Farm',
      cartaoId: 'abrir-ingles-at-the-farm',
      painelId: 'tela-ingles',
      chaveArmazenamento: 'revisoesEscolares.alice.ingles.atTheFarmUnidade5.v2',
      totalEtapas: 127,
      possuiAudio: true,
      controladorCompartilhado: 'ingles',
    },
    {
      id: 'alice-ingles-play-time-unidade-6-outubro-2026',
      aluno: 'alice',
      titulo: 'English Review · Play Time · Unit 6',
      cartaoId: 'abrir-ingles-play-time',
      painelId: 'tela-ingles',
      chaveArmazenamento: 'revisoesEscolares.alice.ingles.playTimeUnidade6Outubro2026.v1',
      totalEtapas: 51,
      possuiAudio: true,
      controladorCompartilhado: 'ingles',
    },
    {
      id: 'alice-ingles-friends-atividade-1',
      aluno: 'alice',
      titulo: 'English Review · Friends · Atividade 1',
      cartaoId: 'abrir-ingles-friends-atividade-1',
      painelId: 'tela-ingles',
      chaveArmazenamento: 'revisoesEscolares.alice.ingles.friendsAtividade1.v1',
      totalEtapas: 50,
      possuiAudio: true,
      controladorCompartilhado: 'ingles',
    },
    {
      id: 'mariana-ingles-friends-atividade-1',
      aluno: 'mariana',
      titulo: 'English Review · Friends · Atividade 1',
      cartaoId: 'abrir-ingles-friends-atividade-1',
      painelId: 'tela-ingles',
      chaveArmazenamento: 'revisoesEscolares.mariana.ingles.friendsAtividade1.v1',
      totalEtapas: 50,
      possuiAudio: true,
      controladorCompartilhado: 'ingles',
    },
    {
      id: 'mariana-ingles-at-school-atividade-2',
      aluno: 'mariana',
      titulo: 'English Review · At School · Atividade 2',
      cartaoId: 'abrir-ingles-at-school-atividade-2',
      painelId: 'tela-ingles',
      chaveArmazenamento: 'revisoesEscolares.mariana.ingles.atSchoolAtividade2.v1',
      totalEtapas: 50,
      possuiAudio: true,
      controladorCompartilhado: 'ingles',
    },
    {
      id: 'mariana-ingles-at-school-atividade-3',
      aluno: 'mariana',
      titulo: 'English Review · At School · Activity 3',
      cartaoId: 'abrir-ingles-at-school-atividade-3',
      painelId: 'tela-ingles',
      chaveArmazenamento: 'revisoesEscolares.mariana.ingles.atSchoolAtividade3.v1',
      totalEtapas: 43,
      possuiAudio: true,
      controladorCompartilhado: 'ingles',
    },
    {
      id: 'mariana-matematica-revisao-ampla',
      aluno: 'mariana',
      titulo: 'Revisão ampla de Matemática',
      cartaoId: 'abrir-revisao-mariana',
      painelId: 'tela-mariana-revisao',
      chaveArmazenamento: 'revisoesEscolares.mariana.matematica.revisaoAmpla',
      totalEtapas: 25,
      possuiDesenho: true,
    },
    {
      id: 'mariana-matematica-centenas-em-acao',
      aluno: 'mariana',
      titulo: 'Centenas em ação',
      cartaoId: 'abrir-centenas-em-acao',
      painelId: 'tela-matematica-cena',
      chaveArmazenamento: 'revisoesEscolares.mariana.matematica.centenasEmAcao.v2',
      totalEtapas: 20,
      controladorCompartilhado: 'matematica-manipulativa',
      possuiManipulaveis: true,
    },
    {
      id: 'mariana-matematica-formas-mosaicos-medidas',
      aluno: 'mariana',
      titulo: 'Formas, mosaicos e medidas',
      cartaoId: 'abrir-formas-mosaicos-medidas',
      painelId: 'tela-matematica-cena',
      chaveArmazenamento: 'revisoesEscolares.mariana.matematica.formasMosaicosMedidas.v1',
      totalEtapas: 32,
      controladorCompartilhado: 'matematica-manipulativa',
      possuiManipulaveis: true,
    },
    {
      id: 'mariana-matematica-formas-medidas-setembro-2026',
      aluno: 'mariana',
      titulo: 'Formas e medidas — revisão 03/09',
      cartaoId: 'abrir-formas-medidas-setembro',
      painelId: 'tela-matematica-cena',
      chaveArmazenamento: 'revisoesEscolares.mariana.matematica.formasMedidasSetembro2026.v1',
      totalEtapas: 32,
      controladorCompartilhado: 'matematica-manipulativa',
      possuiManipulaveis: true,
    },
    {
      id: 'mariana-matematica-multiplicacao-desafios-dezembro-2026',
      aluno: 'mariana',
      titulo: 'Multiplicação e desafios matemáticos',
      cartaoId: 'abrir-matematica-multiplicacao-desafios-dezembro-2026',
      painelId: 'tela-gramatica-mariana',
      chaveArmazenamento:
        'revisoesEscolares.mariana.matematica.multiplicacaoDesafiosDezembro2026.v1',
      totalEtapas: 30,
      possuiAudio: false,
      controladorCompartilhado: 'gramatica-questionarios',
    },
    {
      id: 'mariana-matematica-medir-calcular-descobrir-outubro-2026',
      aluno: 'mariana',
      titulo: 'Medir, calcular e descobrir',
      cartaoId: 'abrir-medir-calcular-descobrir',
      painelId: 'tela-matematica-cena',
      chaveArmazenamento:
        'revisoesEscolares.mariana.matematica.medirCalcularDescobrirOutubro2026.v1',
      totalEtapas: 32,
      controladorCompartilhado: 'matematica-manipulativa',
      possuiManipulaveis: true,
    },
    {
      id: 'alice-matematica-capacidade-operacoes-numeros',
      aluno: 'alice',
      titulo: 'Capacidade, continhas e números',
      cartaoId: 'abrir-capacidade-operacoes-numeros',
      painelId: 'tela-matematica-cena',
      chaveArmazenamento: 'revisoesEscolares.alice.matematica.capacidadeOperacoesNumeros.v1',
      totalEtapas: 32,
      controladorCompartilhado: 'matematica-manipulativa',
      possuiManipulaveis: true,
    },
    {
      id: 'alice-matematica-contas-dia-a-dia',
      aluno: 'alice',
      titulo: 'Contas do dia a dia',
      cartaoId: 'abrir-operacoes-matematica',
      painelId: 'tela-matematica-operacoes',
      chaveArmazenamento: 'revisoesEscolares.alice.matematica.contasDiaADia.v1',
      totalEtapas: 15,
      controladorCompartilhado: 'matematica-operacoes',
    },
    {
      id: 'mariana-matematica-contas-dia-a-dia',
      aluno: 'mariana',
      titulo: 'Contas do dia a dia',
      cartaoId: 'abrir-operacoes-matematica',
      painelId: 'tela-matematica-operacoes',
      chaveArmazenamento: 'revisoesEscolares.mariana.matematica.contasDiaADia.v1',
      totalEtapas: 20,
      controladorCompartilhado: 'matematica-operacoes',
    },
    {
      id: 'alice-matematica-contas-e-tabuada',
      aluno: 'alice',
      titulo: 'Contas e tabuada',
      cartaoId: 'abrir-operacoes-tabuada',
      painelId: 'tela-matematica-operacoes',
      chaveArmazenamento: 'revisoesEscolares.alice.matematica.contasETabuada.v1',
      totalEtapas: 18,
      controladorCompartilhado: 'matematica-operacoes',
    },
    {
      id: 'mariana-matematica-contas-e-tabuada',
      aluno: 'mariana',
      titulo: 'Contas e tabuada',
      cartaoId: 'abrir-operacoes-tabuada',
      painelId: 'tela-matematica-operacoes',
      chaveArmazenamento: 'revisoesEscolares.mariana.matematica.contasETabuada.v1',
      totalEtapas: 18,
      controladorCompartilhado: 'matematica-operacoes',
    },
    {
      id: 'alice-matematica-mais-contas-e-tabuada',
      aluno: 'alice',
      titulo: 'Mais contas e tabuada',
      cartaoId: 'abrir-mais-operacoes-tabuada',
      painelId: 'tela-matematica-operacoes',
      chaveArmazenamento: 'revisoesEscolares.alice.matematica.maisContasETabuada.v1',
      totalEtapas: 18,
      controladorCompartilhado: 'matematica-operacoes',
    },
    {
      id: 'mariana-matematica-mais-contas-e-tabuada',
      aluno: 'mariana',
      titulo: 'Mais contas e tabuada',
      cartaoId: 'abrir-mais-operacoes-tabuada',
      painelId: 'tela-matematica-operacoes',
      chaveArmazenamento: 'revisoesEscolares.mariana.matematica.maisContasETabuada.v1',
      totalEtapas: 18,
      controladorCompartilhado: 'matematica-operacoes',
    },
    {
      id: 'alice-matematica-dezenas-dinheiro-contas-tabuadas-setembro-2026',
      aluno: 'alice',
      titulo: 'Dezenas, dinheiro, contas e tabuadas',
      cartaoId: 'abrir-dezenas-dinheiro-tabuadas-setembro',
      painelId: 'tela-matematica-operacoes',
      chaveArmazenamento:
        'revisoesEscolares.alice.matematica.dezenasDinheiroContasTabuadasSetembro2026.v1',
      totalEtapas: 30,
      controladorCompartilhado: 'matematica-operacoes',
    },
    {
      id: 'mariana-matematica-dezenas-dinheiro-contas-tabuadas-setembro-2026',
      aluno: 'mariana',
      titulo: 'Dezenas, dinheiro, contas e tabuadas',
      cartaoId: 'abrir-dezenas-dinheiro-tabuadas-setembro',
      painelId: 'tela-matematica-operacoes',
      chaveArmazenamento:
        'revisoesEscolares.mariana.matematica.dezenasDinheiroContasTabuadasSetembro2026.v1',
      totalEtapas: 30,
      controladorCompartilhado: 'matematica-operacoes',
    },
    {
      id: 'mariana-gramatica-revisao-ampla',
      aluno: 'mariana',
      titulo: 'Revisão ampla de Gramática',
      cartaoId: 'abrir-gramatica-mariana',
      painelId: 'tela-gramatica-mariana',
      chaveArmazenamento: 'revisoesEscolares.mariana.gramatica.revisaoAmpla.v1',
      totalEtapas: 40,
      controladorCompartilhado: 'gramatica-questionarios',
    },
    {
      id: 'mariana-gramatica-contos-ortografia-pontuacao',
      aluno: 'mariana',
      titulo: 'Contos, ortografia e pontuação',
      cartaoId: 'abrir-gramatica-contos',
      painelId: 'tela-gramatica-mariana',
      chaveArmazenamento: 'revisoesEscolares.mariana.gramatica.contosOrtografiaPontuacao.v1',
      totalEtapas: 30,
      controladorCompartilhado: 'gramatica-questionarios',
    },
    {
      id: 'mariana-gramatica-pontuacao-ortografia-vocabulario-setembro-2026',
      aluno: 'mariana',
      titulo: 'Pontuação, ortografia e palavras',
      cartaoId: 'abrir-gramatica-pontuacao-ortografia-mariana',
      painelId: 'tela-gramatica-mariana',
      chaveArmazenamento:
        'revisoesEscolares.mariana.gramatica.pontuacaoOrtografiaVocabularioSetembro2026.v1',
      totalEtapas: 35,
      controladorCompartilhado: 'gramatica-questionarios',
    },
    {
      id: 'mariana-gramatica-portugues-prova-outubro-2026',
      aluno: 'mariana',
      titulo: 'Português e Gramática — Revisão da prova',
      cartaoId: 'abrir-gramatica-portugues-prova-outubro-mariana',
      painelId: 'tela-gramatica-mariana',
      chaveArmazenamento: 'revisoesEscolares.mariana.gramatica.portuguesProvaOutubro2026.v1',
      totalEtapas: 35,
      controladorCompartilhado: 'gramatica-questionarios',
    },
    {
      id: 'alice-gramatica-contos-digrafos-vocabulario',
      aluno: 'alice',
      titulo: 'Contos, dígrafos e vocabulário',
      cartaoId: 'abrir-gramatica-contos-digrafos-alice',
      painelId: 'tela-gramatica-mariana',
      chaveArmazenamento: 'revisoesEscolares.alice.gramatica.contosDigrafosVocabulario.v1',
      totalEtapas: 30,
      controladorCompartilhado: 'gramatica-questionarios',
    },
    {
      id: 'alice-gramatica-pontuacao-lh-xch-outubro-2026',
      aluno: 'alice',
      titulo: 'Pontuação, LH e X/CH — Revisão da prova',
      cartaoId: 'abrir-gramatica-pontuacao-lh-xch-alice',
      painelId: 'tela-gramatica-mariana',
      chaveArmazenamento: 'revisoesEscolares.alice.gramatica.pontuacaoLhXchOutubro2026.v1',
      totalEtapas: 30,
      controladorCompartilhado: 'gramatica-questionarios',
    },
    {
      id: 'alice-gramatica-h-til-vocabulario',
      aluno: 'alice',
      titulo: 'H, til e vocabulário',
      cartaoId: 'abrir-gramatica-h-til',
      painelId: 'tela-gramatica-mariana',
      chaveArmazenamento: 'revisoesEscolares.alice.gramatica.hTilVocabulario.v1',
      totalEtapas: 25,
      controladorCompartilhado: 'gramatica-questionarios',
    },
    {
      id: 'mariana-gramatica-h-til-vocabulario',
      aluno: 'mariana',
      titulo: 'H, til e vocabulário',
      cartaoId: 'abrir-gramatica-h-til',
      painelId: 'tela-gramatica-mariana',
      chaveArmazenamento: 'revisoesEscolares.mariana.gramatica.hTilVocabulario.v1',
      totalEtapas: 25,
      controladorCompartilhado: 'gramatica-questionarios',
    },
    {
      id: 'alice-leitura-primeiras-licoes-dinheiro',
      aluno: 'alice',
      titulo: 'Primeiras Lições sobre Dinheiro',
      cartaoId: 'materia-leitura',
      painelId: 'tela-biblioteca-leitura',
      chaveArmazenamento: 'revisoesEscolares.alice.leitura.primeirasLicoesDinheiro.v1',
      totalEtapas: 25,
      controladorCompartilhado: 'biblioteca-leituras',
      exibirEstadoNoCartao: false,
    },
    {
      id: 'mariana-leitura-primeiras-licoes-dinheiro',
      aluno: 'mariana',
      titulo: 'Primeiras Lições sobre Dinheiro',
      cartaoId: 'materia-leitura',
      painelId: 'tela-biblioteca-leitura',
      chaveArmazenamento: 'revisoesEscolares.mariana.leitura.primeirasLicoesDinheiro.v1',
      totalEtapas: 25,
      controladorCompartilhado: 'biblioteca-leituras',
      exibirEstadoNoCartao: false,
    },
    {
      id: 'alice-leitura-quem-e-o-rei-dos-animais',
      aluno: 'alice',
      titulo: 'Quem é o rei dos animais?',
      cartaoId: 'materia-leitura',
      painelId: 'tela-biblioteca-leitura',
      chaveArmazenamento: 'revisoesEscolares.alice.leitura.quemEReiAnimais.v1',
      totalEtapas: 32,
      controladorCompartilhado: 'biblioteca-leituras',
      exibirEstadoNoCartao: false,
    },
    {
      id: 'mariana-leitura-quem-e-o-rei-dos-animais',
      aluno: 'mariana',
      titulo: 'Quem é o rei dos animais?',
      cartaoId: 'materia-leitura',
      painelId: 'tela-biblioteca-leitura',
      chaveArmazenamento: 'revisoesEscolares.mariana.leitura.quemEReiAnimais.v1',
      totalEtapas: 32,
      controladorCompartilhado: 'biblioteca-leituras',
      exibirEstadoNoCartao: false,
    },
    {
      id: 'alice-leitura-a-galinha-dos-ovos-de-ouro',
      aluno: 'alice',
      titulo: 'A Galinha dos Ovos de Ouro',
      cartaoId: 'materia-leitura',
      painelId: 'tela-biblioteca-leitura',
      chaveArmazenamento: 'revisoesEscolares.alice.leitura.galinhaOvosOuro.v1',
      totalEtapas: 35,
      controladorCompartilhado: 'biblioteca-leituras',
      exibirEstadoNoCartao: false,
    },
    {
      id: 'mariana-leitura-a-galinha-dos-ovos-de-ouro',
      aluno: 'mariana',
      titulo: 'A Galinha dos Ovos de Ouro',
      cartaoId: 'materia-leitura',
      painelId: 'tela-biblioteca-leitura',
      chaveArmazenamento: 'revisoesEscolares.mariana.leitura.galinhaOvosOuro.v1',
      totalEtapas: 35,
      controladorCompartilhado: 'biblioteca-leituras',
      exibirEstadoNoCartao: false,
    },
    {
      id: 'alice-leitura-a-raposa-e-as-uvas',
      aluno: 'alice',
      titulo: 'A Raposa e as Uvas',
      cartaoId: 'materia-leitura',
      painelId: 'tela-biblioteca-leitura',
      chaveArmazenamento: 'revisoesEscolares.alice.leitura.raposaEUvas.v1',
      totalEtapas: 21,
      controladorCompartilhado: 'biblioteca-leituras',
      exibirEstadoNoCartao: false,
    },
    {
      id: 'mariana-leitura-a-raposa-e-as-uvas',
      aluno: 'mariana',
      titulo: 'A Raposa e as Uvas',
      cartaoId: 'materia-leitura',
      painelId: 'tela-biblioteca-leitura',
      chaveArmazenamento: 'revisoesEscolares.mariana.leitura.raposaEUvas.v1',
      totalEtapas: 21,
      controladorCompartilhado: 'biblioteca-leituras',
      exibirEstadoNoCartao: false,
    },
    {
      id: 'alice-leitura-o-dia-que-o-sol-tirou-ferias',
      aluno: 'alice',
      titulo: 'O dia que o Sol tirou férias',
      cartaoId: 'materia-leitura',
      painelId: 'tela-biblioteca-leitura',
      chaveArmazenamento: 'revisoesEscolares.alice.leitura.solTirouFerias.v1',
      totalEtapas: 30,
      controladorCompartilhado: 'biblioteca-leituras',
      exibirEstadoNoCartao: false,
    },
    {
      id: 'mariana-leitura-o-dia-que-o-sol-tirou-ferias',
      aluno: 'mariana',
      titulo: 'O dia que o Sol tirou férias',
      cartaoId: 'materia-leitura',
      painelId: 'tela-biblioteca-leitura',
      chaveArmazenamento: 'revisoesEscolares.mariana.leitura.solTirouFerias.v1',
      totalEtapas: 30,
      controladorCompartilhado: 'biblioteca-leituras',
      exibirEstadoNoCartao: false,
    },
    {
      id: 'alice-leitura-a-formiga-que-queria-cantar',
      aluno: 'alice',
      titulo: 'A formiga que queria cantar',
      cartaoId: 'materia-leitura',
      painelId: 'tela-biblioteca-leitura',
      chaveArmazenamento: 'revisoesEscolares.alice.leitura.formigaQueriaCantar.v1',
      totalEtapas: 36,
      controladorCompartilhado: 'biblioteca-leituras',
      exibirEstadoNoCartao: false,
    },
    {
      id: 'mariana-leitura-a-formiga-que-queria-cantar',
      aluno: 'mariana',
      titulo: 'A formiga que queria cantar',
      cartaoId: 'materia-leitura',
      painelId: 'tela-biblioteca-leitura',
      chaveArmazenamento: 'revisoesEscolares.mariana.leitura.formigaQueriaCantar.v1',
      totalEtapas: 36,
      controladorCompartilhado: 'biblioteca-leituras',
      exibirEstadoNoCartao: false,
    },
    {
      id: 'alice-leitura-um-castelo-bem-assombrado',
      aluno: 'alice',
      titulo: 'Um castelo bem assombrado',
      cartaoId: 'materia-leitura',
      painelId: 'tela-biblioteca-leitura',
      chaveArmazenamento: 'revisoesEscolares.alice.leitura.casteloBemAssombrado.v1',
      totalEtapas: 25,
      controladorCompartilhado: 'biblioteca-leituras',
      exibirEstadoNoCartao: false,
    },
    {
      id: 'mariana-leitura-um-castelo-bem-assombrado',
      aluno: 'mariana',
      titulo: 'Um castelo bem assombrado',
      cartaoId: 'materia-leitura',
      painelId: 'tela-biblioteca-leitura',
      chaveArmazenamento: 'revisoesEscolares.mariana.leitura.casteloBemAssombrado.v1',
      totalEtapas: 25,
      controladorCompartilhado: 'biblioteca-leituras',
      exibirEstadoNoCartao: false,
    },
    {
      id: 'alice-leitura-a-bela-desadormecida',
      aluno: 'alice',
      titulo: 'A Bela Desadormecida',
      cartaoId: 'materia-leitura',
      painelId: 'tela-biblioteca-leitura',
      chaveArmazenamento: 'revisoesEscolares.alice.leitura.belaDesadormecida.v1',
      totalEtapas: 30,
      controladorCompartilhado: 'biblioteca-leituras',
      exibirEstadoNoCartao: false,
    },
    {
      id: 'mariana-leitura-a-bela-desadormecida',
      aluno: 'mariana',
      titulo: 'A Bela Desadormecida',
      cartaoId: 'materia-leitura',
      painelId: 'tela-biblioteca-leitura',
      chaveArmazenamento: 'revisoesEscolares.mariana.leitura.belaDesadormecida.v1',
      totalEtapas: 30,
      controladorCompartilhado: 'biblioteca-leituras',
      exibirEstadoNoCartao: false,
    },
    {
      id: 'alice-leitura-a-joaninha-que-perdeu-as-pintinhas',
      aluno: 'alice',
      titulo: 'A Joaninha que Perdeu as Pintinhas',
      cartaoId: 'materia-leitura',
      painelId: 'tela-biblioteca-leitura',
      chaveArmazenamento: 'revisoesEscolares.alice.leitura.joaninhaPerdeuPintinhas.v1',
      totalEtapas: 21,
      controladorCompartilhado: 'biblioteca-leituras',
      exibirEstadoNoCartao: false,
    },
    {
      id: 'mariana-leitura-a-joaninha-que-perdeu-as-pintinhas',
      aluno: 'mariana',
      titulo: 'A Joaninha que Perdeu as Pintinhas',
      cartaoId: 'materia-leitura',
      painelId: 'tela-biblioteca-leitura',
      chaveArmazenamento: 'revisoesEscolares.mariana.leitura.joaninhaPerdeuPintinhas.v1',
      totalEtapas: 21,
      controladorCompartilhado: 'biblioteca-leituras',
      exibirEstadoNoCartao: false,
    },
    {
      id: 'alice-leitura-uma-formiga-especial',
      aluno: 'alice',
      titulo: 'Uma Formiga Especial',
      cartaoId: 'materia-leitura',
      painelId: 'tela-biblioteca-leitura',
      chaveArmazenamento: 'revisoesEscolares.alice.leitura.umaFormigaEspecial.v1',
      totalEtapas: 31,
      controladorCompartilhado: 'biblioteca-leituras',
      exibirEstadoNoCartao: false,
    },
    {
      id: 'mariana-leitura-uma-formiga-especial',
      aluno: 'mariana',
      titulo: 'Uma Formiga Especial',
      cartaoId: 'materia-leitura',
      painelId: 'tela-biblioteca-leitura',
      chaveArmazenamento: 'revisoesEscolares.mariana.leitura.umaFormigaEspecial.v1',
      totalEtapas: 31,
      controladorCompartilhado: 'biblioteca-leituras',
      exibirEstadoNoCartao: false,
    },
  ];

  function avisar(revisao, mensagem) {
    console.warn('[Registro de revisões] ' + mensagem, revisao || '');
  }

  function marcarIndisponivel(revisao, mensagem) {
    var cartao = revisao && document.getElementById(revisao.cartaoId);
    if (!cartao) {
      return;
    }
    cartao.disabled = true;
    cartao.classList.add('revisao-indisponivel');
    cartao.setAttribute('aria-disabled', 'true');
    cartao.title = mensagem;
  }

  function validar() {
    var ids = Object.create(null);
    var chaves = Object.create(null);
    var cartoes = Object.create(null);
    var paineis = Object.create(null);

    function compartilhamentoValido(anterior, atual) {
      return Boolean(
        anterior &&
        atual.controladorCompartilhado &&
        anterior.controladorCompartilhado === atual.controladorCompartilhado
      );
    }

    return revisoes.filter(function (revisao) {
      var camposObrigatorios = [
        'id',
        'titulo',
        'cartaoId',
        'painelId',
        'chaveArmazenamento',
        'totalEtapas',
      ];
      var ausentes = camposObrigatorios.filter(function (campo) {
        return revisao[campo] == null || revisao[campo] === '';
      });

      if (ausentes.length) {
        avisar(revisao, 'Configuração incompleta: ' + ausentes.join(', ') + '.');
        marcarIndisponivel(revisao, 'Esta revisão está temporariamente indisponível.');
        return false;
      }

      var conflitos = [];
      if (ids[revisao.id]) conflitos.push('ID lógico duplicado');
      if (chaves[revisao.chaveArmazenamento]) conflitos.push('chave de armazenamento duplicada');
      if (
        cartoes[revisao.cartaoId] &&
        !compartilhamentoValido(cartoes[revisao.cartaoId], revisao)
      ) {
        conflitos.push('cartão associado a mais de uma revisão');
      }
      if (
        paineis[revisao.painelId] &&
        !compartilhamentoValido(paineis[revisao.painelId], revisao)
      ) {
        conflitos.push('painel associado a mais de uma revisão');
      }

      ids[revisao.id] = revisao;
      chaves[revisao.chaveArmazenamento] = revisao;
      cartoes[revisao.cartaoId] = revisao;
      paineis[revisao.painelId] = revisao;

      if (conflitos.length) {
        avisar(revisao, conflitos.join('; ') + '.');
        marcarIndisponivel(revisao, 'Esta revisão possui uma configuração inconsistente.');
        return false;
      }

      if (!document.getElementById(revisao.cartaoId)) {
        avisar(revisao, 'Cartão inexistente: #' + revisao.cartaoId + '.');
        return false;
      }
      if (!document.getElementById(revisao.painelId)) {
        avisar(revisao, 'Painel inexistente: #' + revisao.painelId + '.');
        marcarIndisponivel(revisao, 'O painel desta revisão não foi encontrado.');
        return false;
      }
      return true;
    });
  }

  function obter(id) {
    return revisoes.find(function (revisao) {
      return revisao.id === id;
    });
  }

  window.RegistroRevisoes = {
    listar: function () {
      return revisoes.slice();
    },
    obter: obter,
    validar: validar,
  };
})();
