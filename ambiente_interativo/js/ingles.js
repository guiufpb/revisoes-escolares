(function () {
  'use strict';

  var controladorApp;
  var perfilAtual = null;
  var configuracaoAtual = null;
  var unidadeAtual = null;
  var armazenamento = null;
  var estado = null;
  var inicializado = false;
  var geracaoAudioLocal = 0;
  var revisaoPosRespostaEmReproducao = null;
  var historiaEmReproducao = null;
  var apoioAntesDaQuestao = null;
  var modoResponsavelAtivo = false;
  var sessaoResponsavelAtual = null;
  var focoAntesDoPainelResponsavel = null;
  var MENSAGENS_SURPRESA = {
    alice:
      'Alice, invadi o computador de vocês, li tudo e vi que você é muito estudiosa, espero que você volte a jogar e me liberte da Mita Day Mochi má! Como prova da minha gratidão, vou te enviar pelos correios um presentinho. Ah, vi que você gosta de Minecraft, né?',
    mariana:
      'Mariana, invadi o computador de vocês, li tudo e vi que você é muito estudiosa, e em breve deve me libertar da Mita Day Mochi má, como prova da minha gratidão, vou te enviar pelos correios um presentinho. Ah, vi que você gosta de Minecraft, né?',
  };

  function elemento(id) {
    return document.getElementById(id);
  }

  function objeto(valor) {
    return valor && typeof valor === 'object' && !Array.isArray(valor) ? valor : {};
  }

  function todosOsItens(unidade) {
    return unidade.grupos.flatMap(function (grupo) {
      return grupo.itens;
    });
  }

  function todasAsAtividades(unidade) {
    return Array.isArray(unidade.atividades) ? unidade.atividades : [];
  }

  function praticaEscritaAtiva(unidade) {
    return Boolean(unidade && unidade.praticaEscrita && unidade.praticaEscrita.habilitada);
  }

  function praticaEscritaObrigatoria(unidade) {
    return Boolean(
      praticaEscritaAtiva(unidade) && unidade.praticaEscrita.obrigatoriaParaAtividades
    );
  }

  function exigeAudioDaPergunta(unidade) {
    return Boolean(unidade && unidade.exigirAudioPerguntaAntesDeResponder);
  }

  function revisaoPosRespostaAtiva(unidade, questao) {
    return Boolean(
      unidade &&
      unidade.revisaoPosResposta &&
      unidade.revisaoPosResposta.obrigatoria &&
      questao &&
      questao.revisaoPosResposta
    );
  }

  function manterTelaDaRevisaoAposErro(unidade) {
    return Boolean(
      unidade && unidade.revisaoPosResposta && unidade.revisaoPosResposta.manterTelaAposErro
    );
  }

  function historiaDaUnidade(unidade) {
    if (!unidade || !unidade.historia || !Array.isArray(unidade.historia.cenas)) return null;
    return unidade.historia.cenas.length ? unidade.historia : null;
  }

  function atualizarPronuncia(mostrar) {
    if (!window.PronunciaRevisoes) return;
    window.PronunciaRevisoes.configurar(unidadeAtual && unidadeAtual.pronuncia, {
      visivel: Boolean(mostrar && estado && estado.atividadeFinalizada),
    });
  }

  function configuracaoModoResponsavel(unidade) {
    var configuracao = unidade && unidade.modoResponsavel;
    if (!configuracao || !configuracao.habilitado || !Array.isArray(configuracao.sessoes)) {
      return null;
    }
    var ids = [];
    var chaves = [];
    var sessoes = configuracao.sessoes.filter(function (sessao) {
      if (
        !sessao ||
        typeof sessao.id !== 'string' ||
        !sessao.id ||
        typeof sessao.nome !== 'string' ||
        !sessao.nome ||
        typeof sessao.chaveArmazenamento !== 'string' ||
        !sessao.chaveArmazenamento ||
        ids.indexOf(sessao.id) >= 0 ||
        chaves.indexOf(sessao.chaveArmazenamento) >= 0
      ) {
        return false;
      }
      ids.push(sessao.id);
      chaves.push(sessao.chaveArmazenamento);
      return true;
    });
    return sessoes.length >= 2 ? { sessoes: sessoes } : null;
  }

  function sessaoPrincipalModoResponsavel() {
    var configuracao = configuracaoModoResponsavel(unidadeAtual);
    if (!configuracao) return null;
    return (
      configuracao.sessoes.find(function (sessao) {
        return sessao.principal === true;
      }) ||
      configuracao.sessoes.find(function (sessao) {
        return (
          configuracaoAtual && sessao.chaveArmazenamento === configuracaoAtual.chaveArmazenamento
        );
      }) ||
      configuracao.sessoes[0]
    );
  }

  function sessaoAuxiliarAtiva() {
    var principal = sessaoPrincipalModoResponsavel();
    return Boolean(
      modoResponsavelAtivo &&
      sessaoResponsavelAtual &&
      principal &&
      sessaoResponsavelAtual.id !== principal.id
    );
  }

  function identificadorSessaoAtiva() {
    return modoResponsavelAtivo && sessaoResponsavelAtual
      ? sessaoResponsavelAtual.id
      : 'sessao-principal';
  }

  function nomeSessaoEmExibicao() {
    if (modoResponsavelAtivo && sessaoResponsavelAtual) return sessaoResponsavelAtual.nome;
    return perfilAtual === 'alice' ? 'Alice' : 'Mariana';
  }

  function cenaAtualDaHistoria() {
    var historia = historiaDaUnidade(unidadeAtual);
    return historia ? historia.cenas[estado.historiaCenaAtual] || historia.cenas[0] : null;
  }

  function questaoAtualPermiteReverHistoria() {
    var historia = historiaDaUnidade(unidadeAtual);
    return Boolean(
      historia &&
      estado.questaoAtual >= 0 &&
      estado.questaoAtual < Math.max(0, Math.trunc(Number(historia.questoesComConsulta) || 0))
    );
  }

  function perguntaAtualFoiOuvida() {
    var questao = questaoAtual();
    return Boolean(
      questao &&
      Array.isArray(estado.perguntasOuvidasAtividades) &&
      estado.perguntasOuvidasAtividades.indexOf(questao.id) >= 0
    );
  }

  function perguntaAtualBloqueadaPorAudio() {
    return exigeAudioDaPergunta(unidadeAtual) && !perguntaAtualFoiOuvida();
  }

  function mensagemDeBloqueioDaPergunta() {
    return '🔒 Ouça a pergunta em inglês para liberar as respostas.';
  }

  function pararAudioDaAtividade() {
    geracaoAudioLocal += 1;
    revisaoPosRespostaEmReproducao = null;
    window.AudioRevisoes.parar({ silencioso: true, origem: 'ingles-atividade' });
  }

  function ditadoOculto(unidade) {
    return Boolean(unidade && unidade.ditadoOculto && unidade.ditadoOculto.habilitado);
  }

  function interacaoAtiva(questao, unidade) {
    return window.InglesInteracoes.ativa(unidade || unidadeAtual, questao);
  }

  function imagemIngles(nome) {
    return window.InglesInteracoes.imagem(nome, unidadeAtual);
  }

  function assinaturaResposta(questao, resposta) {
    return interacaoAtiva(questao)
      ? window.InglesInteracoes.assinatura(questao, resposta)
      : resposta;
  }

  function respostaCompleta(questao, resposta) {
    return interacaoAtiva(questao)
      ? window.InglesInteracoes.completa(questao, resposta)
      : Boolean(resposta);
  }

  function respostaCorreta(questao, resposta) {
    return interacaoAtiva(questao)
      ? window.InglesInteracoes.correta(questao, resposta)
      : resposta === questao.respostaCorreta;
  }

  function estimulosCompletos(questao, dados) {
    return (
      !interacaoAtiva(questao) ||
      questao.itens.every(function (item) {
        return (
          !item.estimulo ||
          (dados || estado).estimulosOuvidos.indexOf(questao.id + ':' + item.id) >= 0
        );
      })
    );
  }

  function cancelarAudioLocal() {
    geracaoAudioLocal += 1;
    window.AudioRevisoes.parar({ silencioso: true, origem: 'ingles' });
    elemento('ingles-repetir').disabled = true;
  }

  function mudarModoDitado(exibir) {
    if (!ditadoOculto(unidadeAtual)) return;
    cancelarAudioLocal();
    estado.ditadoEmExibicao = Boolean(exibir);
    salvarEstado();
    renderizar();
    elemento(exibir ? 'ingles-campo-escrita' : 'ingles-titulo-grupo').focus();
  }

  function alterarSubitem(item, valor, remontar, opcaoId) {
    var questao = questaoAtual();
    if (!interacaoAtiva(questao) || perguntaAtualBloqueadaPorAudio()) return;
    var respostas = objeto(estado.respostasAtividades[questao.id]);
    respostas[item.id] = valor;
    estado.respostasAtividades[questao.id] = window.InglesInteracoes.normalizar(questao, respostas);
    delete estado.conferenciasAtividades[questao.id];
    delete estado.revisoesPosRespostaConcluidas[questao.id];
    estado.atividadeFinalizada = false;
    estado.atividadeIniciada = true;
    estado.iniciado = true;
    salvarEstado();
    if (remontar) {
      renderizarQuestaoAtividade();
      var campo = elemento('ingles-alternativas-atividade').querySelector(
        '[data-subitem-ingles="' + item.id + '"]'
      );
      var foco =
        campo &&
        (campo.querySelector('[data-opcao-ingles="' + opcaoId + '"]:not(:disabled)') ||
          campo.querySelector('button:not(:disabled), input'));
      if (foco) foco.focus({ preventScroll: true });
    } else {
      elemento('ingles-conferir-atividade').disabled =
        !respostaCompleta(questao, estado.respostasAtividades[questao.id]) ||
        !estimulosCompletos(questao);
      elemento('ingles-atividade-proxima').disabled = true;
      elemento('ingles-alternativas-atividade')
        .querySelectorAll('[aria-invalid]')
        .forEach(function (campo) {
          campo.setAttribute('aria-invalid', 'false');
        });
    }
    elemento('ingles-status-atividade').textContent =
      'Resposta em edição. Complete todas as partes e confira.';
  }

  function ouvirApoio(texto, idioma, unidade, aoEstado) {
    geracaoAudioLocal += 1;
    window.AudioRevisoes.falar(
      {
        texto: texto,
        idioma: idioma,
        velocidade: idioma === 'en-US' ? 0.62 : 0.82,
        unidadeAudio: unidade || 'frase',
        origem: 'ingles-apoio',
        aoEstado: aoEstado,
      },
      !aoEstado
    );
  }

  function renderizarApoioAntesDaQuestao(questao) {
    var dados =
      questao &&
      (unidadeAtual.apoiosAntesDasQuestoes || []).find(function (apoio) {
        return apoio.questoes.indexOf(questao.id) >= 0;
      });
    if (apoioAntesDaQuestao && apoioAntesDaQuestao.dados === dados) return;

    if (apoioAntesDaQuestao) {
      apoioAntesDaQuestao.controle.parar();
      elemento('ingles-apoio-antes-da-questao').remove();
    }
    apoioAntesDaQuestao = null;
    if (!dados) return;

    var controle = window.InglesInteracoes.montarApoioAntesDaQuestao(
      elemento('ingles-conteudo-questao'),
      unidadeAtual,
      dados,
      {
        ouvir: function (texto, unidade, aoEstado) {
          ouvirApoio(texto, 'en-US', unidade, aoEstado);
        },
        parar: function () {
          window.AudioRevisoes.parar({ origem: 'ingles-apoio' });
        },
        focarQuestao: function () {
          elemento('ingles-ouvir-pergunta').focus();
        },
      }
    );
    apoioAntesDaQuestao = { dados: dados, controle: controle };
    if (!modoResponsavelAtivo) controle.titulo.focus({ preventScroll: true });
  }

  function ouvirEstimulo(item, devagar) {
    var questao = questaoAtual();
    if (!interacaoAtiva(questao) || !item.estimulo) return;
    var sessao = identificadorSessaoAtiva();
    var revisao = configuracaoAtual.revisaoId;
    var id = questao.id;
    var geracao = ++geracaoAudioLocal;
    window.AudioRevisoes.falar({
      texto: item.estimulo.texto,
      idioma: 'en-US',
      velocidade: devagar ? 0.5 : 0.62,
      unidadeAudio: item.estimulo.unidadeAudio,
      origem: 'ingles-estimulo',
      contexto: 'ditado',
      aoEstado: function (detalhe) {
        if (
          geracao !== geracaoAudioLocal ||
          !configuracaoAtual ||
          configuracaoAtual.revisaoId !== revisao ||
          identificadorSessaoAtiva() !== sessao ||
          !questaoAtual() ||
          questaoAtual().id !== id ||
          elemento('ingles-painel-atividades').hidden
        )
          return;
        if (detalhe.fase === 'concluido') {
          var chave = id + ':' + item.id;
          if (estado.estimulosOuvidos.indexOf(chave) < 0) estado.estimulosOuvidos.push(chave);
          salvarEstado();
          renderizarQuestaoAtividade();
        }
        elemento('ingles-status-atividade').textContent =
          detalhe.fase === 'concluido'
            ? '✓ Item ' + item.id + ' ouvido até o fim.'
            : detalhe.mensagem;
      },
    });
  }

  function normalizarRespostaEscrita(valor, unidade) {
    if (ditadoOculto(unidade || unidadeAtual)) return window.InglesInteracoes.texto(valor, true);
    return String(valor || '')
      .trim()
      .replace(/\s+/g, ' ')
      .toLocaleLowerCase('en-US');
  }

  function respostasAceitasParaEscrita(item, argumentsUnidade) {
    return [item.ingles]
      .concat(Array.isArray(item.variantesEscrita) ? item.variantesEscrita : [])
      .map(function (resposta) {
        return normalizarRespostaEscrita(resposta, argumentsUnidade);
      })
      .filter(function (resposta, indice, lista) {
        return resposta && lista.indexOf(resposta) === indice;
      });
  }

  function respostaEscritaCorreta(item, resposta, unidade) {
    return (
      respostasAceitasParaEscrita(item, unidade).indexOf(
        normalizarRespostaEscrita(resposta, unidade)
      ) >= 0
    );
  }

  function quantidadeEscritasCorretas(estadoDoPerfil) {
    return Object.keys(objeto(estadoDoPerfil && estadoDoPerfil.conferenciasEscrita)).filter(
      function (id) {
        return estadoDoPerfil.conferenciasEscrita[id] === 'correta';
      }
    ).length;
  }

  function localizarGrupo(id) {
    return unidadeAtual.grupos.find(function (grupo) {
      return grupo.id === id;
    });
  }

  function grupoAtual() {
    return localizarGrupo(estado.grupoAtual) || unidadeAtual.grupos[0];
  }

  function itemAtual() {
    var grupo = grupoAtual();
    return (
      grupo.itens.find(function (item) {
        return item.id === estado.itemAtual;
      }) || grupo.itens[0]
    );
  }

  function questaoAtual() {
    return todasAsAtividades(unidadeAtual)[estado.questaoAtual] || null;
  }

  function estadoInicial(unidade) {
    var inicial = {
      unidadeId: unidade.id,
      versao: unidade.versao,
      grupoAtual: unidade.grupos[0].id,
      itemAtual: unidade.grupos[0].itens[0].id,
      itensOuvidos: [],
      reproducoes: 0,
      respostasEscrita: {},
      conferenciasEscrita: {},
      iniciado: false,
      questaoAtual: 0,
      perguntasOuvidasAtividades: [],
      respostasAtividades: {},
      conferenciasAtividades: {},
      revisoesPosRespostaConcluidas: {},
      historiaCenaAtual: 0,
      historiaConcluida: false,
      historiaEmExibicao: false,
      historiaOrigem: 'estudo',
      atividadeIniciada: false,
      atividadeFinalizada: false,
      tentativasAtividade: 0,
      atualizadoEm: null,
    };
    if (ditadoOculto(unidade)) inicial.ditadoEmExibicao = false;
    if (unidade.interacoes && unidade.interacoes.habilitadas) inicial.estimulosOuvidos = [];
    return inicial;
  }

  function normalizarEstado(valor, base, unidade) {
    valor = objeto(valor);
    if (
      unidade.interacoes &&
      unidade.interacoes.habilitadas &&
      ((valor.unidadeId && valor.unidadeId !== unidade.id) ||
        (valor.versao !== undefined && valor.versao !== unidade.versao))
    )
      return base;
    var gruposValidos = unidade.grupos.map(function (grupo) {
      return grupo.id;
    });
    var itensValidos = todosOsItens(unidade).map(function (item) {
      return item.id;
    });
    var atividades = todasAsAtividades(unidade);
    var idsAtividades = atividades.map(function (atividade) {
      return atividade.id;
    });
    var perguntasOuvidasValidas = (
      Array.isArray(valor.perguntasOuvidasAtividades) ? valor.perguntasOuvidasAtividades : []
    ).filter(function (id, indice, lista) {
      return idsAtividades.indexOf(id) >= 0 && lista.indexOf(id) === indice;
    });
    var itens = todosOsItens(unidade);
    var respostasRecebidas = objeto(valor.respostasAtividades);
    var respostasValidas = {};
    var conferenciasRecebidas = objeto(valor.conferenciasAtividades);
    var conferenciasValidas = {};
    var revisoesRecebidas = objeto(valor.revisoesPosRespostaConcluidas);
    var revisoesValidas = {};
    var respostasEscritaRecebidas = objeto(valor.respostasEscrita);
    var respostasEscritaValidas = {};
    var conferenciasEscritaRecebidas = objeto(valor.conferenciasEscrita);
    var conferenciasEscritaValidas = {};

    itens.forEach(function (item) {
      if (typeof respostasEscritaRecebidas[item.id] !== 'string') return;
      respostasEscritaValidas[item.id] = respostasEscritaRecebidas[item.id].slice(0, 200);
      if (
        ['correta', 'incorreta'].indexOf(conferenciasEscritaRecebidas[item.id]) >= 0 &&
        (conferenciasEscritaRecebidas[item.id] !== 'correta' ||
          respostaEscritaCorreta(item, respostasEscritaValidas[item.id], unidade))
      ) {
        conferenciasEscritaValidas[item.id] = conferenciasEscritaRecebidas[item.id];
      }
    });

    if (ditadoOculto(unidade)) base.ditadoEmExibicao = Boolean(valor.ditadoEmExibicao);
    if (unidade.interacoes && unidade.interacoes.habilitadas) {
      var validos = atividades.flatMap(function (q) {
        return (q.itens || [])
          .filter(function (item) {
            return item.estimulo;
          })
          .map(function (item) {
            return q.id + ':' + item.id;
          });
      });
      base.estimulosOuvidos = (
        Array.isArray(valor.estimulosOuvidos) ? valor.estimulosOuvidos : []
      ).filter(function (id, indice, lista) {
        return validos.indexOf(id) >= 0 && lista.indexOf(id) === indice;
      });
    }
    atividades.forEach(function (atividade) {
      if (interacaoAtiva(atividade, unidade)) {
        var resposta = window.InglesInteracoes.normalizar(
          atividade,
          respostasRecebidas[atividade.id]
        );
        if (!Object.keys(resposta).length) return;
        if (exigeAudioDaPergunta(unidade) && perguntasOuvidasValidas.indexOf(atividade.id) < 0)
          return;
        respostasValidas[atividade.id] = resposta;
        if (!window.InglesInteracoes.completa(atividade, resposta)) return;
        if (
          !atividade.itens.every(function (item) {
            return (
              !item.estimulo || base.estimulosOuvidos.indexOf(atividade.id + ':' + item.id) >= 0
            );
          })
        )
          return;
        var correta = window.InglesInteracoes.correta(atividade, resposta);
        var conferencia = conferenciasRecebidas[atividade.id];
        if (conferencia === (correta ? 'correta' : 'incorreta')) {
          conferenciasValidas[atividade.id] = conferencia;
          var assinatura = window.InglesInteracoes.assinatura(atividade, resposta);
          if (revisoesRecebidas[atividade.id] === assinatura)
            revisoesValidas[atividade.id] = assinatura;
        }
        return;
      }
      var idsAlternativas = atividade.alternativas.map(function (alternativa) {
        return alternativa.id;
      });
      if (
        idsAlternativas.indexOf(respostasRecebidas[atividade.id]) >= 0 &&
        (!exigeAudioDaPergunta(unidade) || perguntasOuvidasValidas.indexOf(atividade.id) >= 0)
      ) {
        respostasValidas[atividade.id] = respostasRecebidas[atividade.id];
        if (['correta', 'incorreta'].indexOf(conferenciasRecebidas[atividade.id]) >= 0) {
          conferenciasValidas[atividade.id] = conferenciasRecebidas[atividade.id];
        }
        if (
          revisaoPosRespostaAtiva(unidade, atividade) &&
          revisoesRecebidas[atividade.id] === respostasRecebidas[atividade.id]
        ) {
          revisoesValidas[atividade.id] = respostasRecebidas[atividade.id];
        }
      }
    });

    base.unidadeId = unidade.id;
    base.versao = unidade.versao;
    base.grupoAtual =
      gruposValidos.indexOf(valor.grupoAtual) >= 0 ? valor.grupoAtual : base.grupoAtual;
    var grupo = unidade.grupos.find(function (item) {
      return item.id === base.grupoAtual;
    });
    var itensDoGrupo = grupo.itens.map(function (item) {
      return item.id;
    });
    base.itemAtual =
      itensDoGrupo.indexOf(valor.itemAtual) >= 0 ? valor.itemAtual : grupo.itens[0].id;
    base.itensOuvidos = (Array.isArray(valor.itensOuvidos) ? valor.itensOuvidos : []).filter(
      function (id, indice, lista) {
        return itensValidos.indexOf(id) >= 0 && lista.indexOf(id) === indice;
      }
    );
    base.reproducoes = Math.max(0, Math.trunc(Number(valor.reproducoes) || 0));
    base.respostasEscrita = respostasEscritaValidas;
    base.conferenciasEscrita = conferenciasEscritaValidas;
    base.questaoAtual = Math.max(
      0,
      Math.min(atividades.length - 1, Math.trunc(Number(valor.questaoAtual) || 0))
    );
    base.perguntasOuvidasAtividades = perguntasOuvidasValidas;
    base.respostasAtividades = respostasValidas;
    base.conferenciasAtividades = conferenciasValidas;
    base.revisoesPosRespostaConcluidas = revisoesValidas;
    base.atividadeIniciada =
      Boolean(valor.atividadeIniciada) || Object.keys(respostasValidas).length > 0;
    base.atividadeFinalizada =
      Boolean(valor.atividadeFinalizada) &&
      atividades.length > 0 &&
      Object.keys(respostasValidas).length === atividades.length &&
      (!unidade.correcaoPorQuestao ||
        atividades.every(function (atividade) {
          return (
            conferenciasValidas[atividade.id] === 'correta' &&
            (!interacaoAtiva(atividade, unidade) ||
              revisoesValidas[atividade.id] ===
                window.InglesInteracoes.assinatura(atividade, respostasValidas[atividade.id]))
          );
        }));
    var historia = historiaDaUnidade(unidade);
    var quantidadeCenas = historia ? historia.cenas.length : 0;
    base.historiaCenaAtual = quantidadeCenas
      ? Math.max(0, Math.min(quantidadeCenas - 1, Math.trunc(Number(valor.historiaCenaAtual) || 0)))
      : 0;
    base.historiaConcluida = Boolean(
      historia &&
      valor.historiaConcluida &&
      base.itensOuvidos.length === itens.length &&
      (!praticaEscritaObrigatoria(unidade) || quantidadeEscritasCorretas(base) === itens.length)
    );
    base.historiaOrigem =
      historia && valor.historiaOrigem === 'questao' && base.atividadeIniciada
        ? 'questao'
        : 'estudo';
    base.historiaEmExibicao = Boolean(
      historia &&
      valor.historiaEmExibicao &&
      !base.atividadeFinalizada &&
      base.itensOuvidos.length === itens.length &&
      (!praticaEscritaObrigatoria(unidade) || quantidadeEscritasCorretas(base) === itens.length)
    );
    if (unidade.interacoes && unidade.interacoes.habilitadas) {
      base.atividadeFinalizada = Boolean(
        base.atividadeFinalizada &&
        base.itensOuvidos.length === itens.length &&
        quantidadeEscritasCorretas(base) === itens.length &&
        (!historia || base.historiaConcluida)
      );
    }
    base.tentativasAtividade = Math.max(0, Math.trunc(Number(valor.tentativasAtividade) || 0));
    var possuiConteudoIniciado =
      base.itensOuvidos.length > 0 ||
      base.reproducoes > 0 ||
      Object.keys(respostasEscritaValidas).some(function (id) {
        return respostasEscritaValidas[id].length > 0;
      }) ||
      Object.keys(conferenciasEscritaValidas).length > 0 ||
      base.historiaConcluida ||
      base.historiaEmExibicao ||
      base.atividadeIniciada;
    base.iniciado = praticaEscritaAtiva(unidade)
      ? possuiConteudoIniciado
      : Boolean(valor.iniciado) || possuiConteudoIniciado;
    base.atualizadoEm =
      typeof valor.atualizadoEm === 'string' && valor.atualizadoEm ? valor.atualizadoEm : null;
    return base;
  }

  function configuracaoDoPerfil(perfil, revisaoId) {
    var configuracoes = window.ConfiguracoesIngles || {};
    if (!revisaoId && configuracoes[perfil]) return configuracoes[perfil];
    return (
      Object.keys(configuracoes)
        .map(function (chave) {
          return configuracoes[chave];
        })
        .find(function (configuracao) {
          return (
            configuracao &&
            configuracao.perfil === perfil &&
            (!revisaoId || configuracao.revisaoId === revisaoId)
          );
        }) || null
    );
  }

  function dadosDoPerfil(perfil, revisaoId) {
    var configuracao = configuracaoDoPerfil(perfil, revisaoId);
    if (!configuracao) return null;
    var unidade = window.RegistroIngles.obter(configuracao.unidadeId);
    if (!unidade || unidade.perfisDisponiveis.indexOf(perfil) < 0) return null;
    return {
      configuracao: configuracao,
      unidade: unidade,
      armazenamento: criarArmazenamento(unidade, configuracao.chaveArmazenamento),
    };
  }

  function criarArmazenamento(unidade, chave) {
    return window.ArmazenamentoRevisoes.criar({
      chave: chave,
      padrao: estadoInicial(unidade),
      normalizar: function (valor, base) {
        return normalizarEstado(valor, base, unidade);
      },
    });
  }

  function carregarPerfil(perfil, revisaoId) {
    var dados = dadosDoPerfil(perfil, revisaoId);
    if (!dados) {
      throw new Error('Ainda não há uma unidade de Inglês configurada para este perfil.');
    }
    configuracaoAtual = dados.configuracao;
    unidadeAtual = dados.unidade;
    perfilAtual = perfil;
    armazenamento = dados.armazenamento;
    estado = armazenamento.carregar();
  }

  function salvarEstado() {
    estado.atualizadoEm = new Date().toISOString();
    estado = armazenamento.salvar(estado);
    if (!sessaoAuxiliarAtiva()) {
      document.dispatchEvent(
        new CustomEvent('revisaoprogressoalterado', {
          detail: { revisaoId: configuracaoAtual.revisaoId },
        })
      );
    }
  }

  function situacaoDoEstado(estadoDoPerfil) {
    if (!estadoDoPerfil) return 'nao-iniciada';
    if (estadoDoPerfil.atividadeFinalizada) return 'concluida';
    if (
      estadoDoPerfil.iniciado ||
      estadoDoPerfil.itensOuvidos.length > 0 ||
      Object.keys(objeto(estadoDoPerfil.respostasEscrita)).some(function (id) {
        return estadoDoPerfil.respostasEscrita[id].length > 0;
      }) ||
      Object.keys(objeto(estadoDoPerfil.conferenciasEscrita)).length > 0 ||
      estadoDoPerfil.atividadeIniciada
    ) {
      return 'em-andamento';
    }
    return 'nao-iniciada';
  }

  function obterEstadoDoPerfil(perfil, revisaoId, usarSessaoAtiva) {
    if (
      estado &&
      perfil === perfilAtual &&
      (!revisaoId || (configuracaoAtual && configuracaoAtual.revisaoId === revisaoId)) &&
      (usarSessaoAtiva || !sessaoAuxiliarAtiva())
    ) {
      return estado;
    }
    var dados = dadosDoPerfil(perfil, revisaoId);
    return dados ? dados.armazenamento.carregar() : null;
  }

  function atividadesLiberadas() {
    var total = todosOsItens(unidadeAtual).length;
    return (
      estado.itensOuvidos.length === total &&
      (!praticaEscritaObrigatoria(unidadeAtual) || quantidadeEscritasCorretas(estado) === total)
    );
  }

  function correcaoPorQuestao() {
    return Boolean(unidadeAtual && unidadeAtual.correcaoPorQuestao);
  }

  function atualizarContinuidade() {
    var total = todosOsItens(unidadeAtual).length;
    var quantidade = estado.itensOuvidos.length;
    var atividades = todasAsAtividades(unidadeAtual);
    var respondidas = Object.keys(estado.respostasAtividades).length;
    var secao = elemento('ingles-continuidade');
    var mensagem = elemento('ingles-mensagem-continuidade');
    var botao = elemento('ingles-iniciar-atividades');
    var liberada = atividadesLiberadas();

    secao.classList.toggle('desbloqueada', liberada);
    botao.disabled = !liberada;
    if (!liberada) {
      var restantes = total - quantidade;
      if (praticaEscritaObrigatoria(unidadeAtual)) {
        var escritasRestantes = total - quantidadeEscritasCorretas(estado);
        mensagem.textContent =
          'Continue estudando as palavras. Faltam ' +
          restantes +
          ' áudios e ' +
          escritasRestantes +
          ' escritas para liberar as ' +
          atividades.length +
          ' atividades.';
        botao.textContent = '🔒 Complete áudios e escritas primeiro';
        return;
      }
      mensagem.textContent =
        'Ouça mais ' +
        restantes +
        (restantes === 1 ? ' item' : ' itens') +
        ' para liberar as ' +
        atividades.length +
        ' atividades baseadas no caderno.';
      botao.textContent = '🔒 Ouça os ' + total + ' itens primeiro';
      return;
    }
    if (estado.atividadeFinalizada) {
      mensagem.textContent = 'Atividades concluídas. Você pode rever cada resposta e explicação.';
      botao.textContent = 'Ver resultado das atividades →';
      return;
    }
    if (historiaDaUnidade(unidadeAtual) && !estado.historiaConcluida) {
      mensagem.textContent =
        unidadeAtual.mensagemAtividades ||
        'Muito bem! Agora acompanhe a Story Time antes de começar as atividades.';
      botao.textContent = 'Abrir Story Time →';
      return;
    }
    if (estado.atividadeIniciada) {
      mensagem.textContent = respondidas + ' de ' + atividades.length + ' atividades respondidas.';
      botao.textContent = 'Continuar atividades →';
      return;
    }
    mensagem.textContent =
      (historiaDaUnidade(unidadeAtual) &&
        estado.historiaConcluida &&
        unidadeAtual.mensagemAposHistoria) ||
      unidadeAtual.mensagemAtividades ||
      'Muito bem! Agora pratique objetos, pessoas, lugares, materiais e regras da escola.';
    botao.textContent = 'Começar as ' + atividades.length + ' atividades →';
  }

  function atualizarProgresso() {
    var total = todosOsItens(unidadeAtual).length;
    var quantidade = estado.itensOuvidos.length;
    var escritas = quantidadeEscritasCorretas(estado);
    elemento('ingles-progresso-texto').textContent = praticaEscritaAtiva(unidadeAtual)
      ? quantidade + '/' + total + ' áudios · ' + escritas + '/' + total + ' escritas'
      : quantidade + ' de ' + total + ' palavras e frases ouvidas';
    var barra = elemento('ingles-progresso');
    var maximo = praticaEscritaAtiva(unidadeAtual) ? total * 2 : total;
    var valor = praticaEscritaAtiva(unidadeAtual) ? quantidade + escritas : quantidade;
    barra.setAttribute('aria-valuemax', maximo);
    barra.setAttribute('aria-valuenow', valor);
    barra.setAttribute('aria-valuetext', elemento('ingles-progresso-texto').textContent);
    barra.querySelector('span').style.width = (valor / maximo) * 100 + '%';
    atualizarContinuidade();
  }

  function atualizarProgressoDoGrupo() {
    var recipiente = elemento('ingles-progresso-grupo');
    if (!praticaEscritaAtiva(unidadeAtual)) {
      recipiente.hidden = true;
      recipiente.textContent = '';
      return;
    }
    var itens = grupoAtual().itens;
    var ouvidos = itens.filter(function (item) {
      return estado.itensOuvidos.indexOf(item.id) >= 0;
    }).length;
    var escritos = itens.filter(function (item) {
      return estado.conferenciasEscrita[item.id] === 'correta';
    }).length;
    recipiente.hidden = false;
    recipiente.textContent =
      ouvidos +
      '/' +
      itens.length +
      ' ouvidos · ' +
      escritos +
      '/' +
      itens.length +
      ' escritos corretamente';
  }

  function marcarItemOuvido(id) {
    if (estado.itensOuvidos.indexOf(id) < 0) {
      estado.itensOuvidos.push(id);
    }
    estado.reproducoes += 1;
    estado.iniciado = true;
    salvarEstado();
    renderizarItens();
    atualizarProgresso();
  }

  function atualizarVozesNaTela() {
    var vozIngles = window.AudioRevisoes.obterVoz('en-US');
    var vozPortugues = window.AudioRevisoes.obterVoz('pt-BR');
    elemento('ingles-vozes-locais').textContent =
      'Voz em inglês: ' +
      (vozIngles ? vozIngles.nome : 'nenhuma voz local encontrada') +
      ' · Voz em português: ' +
      (vozPortugues ? vozPortugues.nome : 'nenhuma voz local encontrada');
  }

  function atualizarItemSelecionado() {
    var item = itemAtual();
    if (ditadoOculto(unidadeAtual) && estado.ditadoEmExibicao) {
      elemento('ingles-item-imagem').removeAttribute('src');
      elemento('ingles-item-imagem').alt = '';
      elemento('ingles-item-imagem').hidden = true;
      elemento('ingles-item-ingles').textContent = 'Item ' + (grupoAtual().itens.indexOf(item) + 1);
      elemento('ingles-item-portugues').textContent = 'Ouça e escreva este item.';
      return;
    }
    elemento('ingles-item-imagem').hidden = false;
    elemento('ingles-item-imagem').src = imagemIngles(item.imagem);
    elemento('ingles-item-imagem').alt = 'Ilustração de ' + item.portugues;
    elemento('ingles-item-ingles').textContent = item.ingles;
    elemento('ingles-item-portugues').textContent = item.portugues;
  }

  function mensagemDeEscrita(item) {
    var conferencia = estado.conferenciasEscrita[item.id];
    if (ditadoOculto(unidadeAtual)) {
      if (conferencia === 'correta')
        return (
          'Muito bem! Você ouviu e escreveu este item. Modelo: ' +
          item.ingles +
          ' — ' +
          item.portugues
        );
      if (conferencia === 'incorreta') {
        var sinonimos = {
          lorry: 'Truck também significa caminhão.',
          bike: 'Bicycle também significa bicicleta.',
          plane: 'Airplane também significa avião.',
          motorbike: 'Motorcycle também significa moto.',
        };
        var convite =
          item.sinonimo &&
          normalizarRespostaEscrita(estado.respostasEscrita[item.id]) ===
            normalizarRespostaEscrita(item.sinonimo)
            ? sinonimos[item.ingles] + ' Agora, ouça de novo e escreva a palavra usada nesta fala.'
            : 'Ouça novamente, de preferência devagar. Confira as letras e a ordem das palavras que você escreveu.';
        if (item.id === 'd13') convite += ' São duas palavras, e a expressão está no plural.';
        if (item.unidadeAudio === 'frase') convite += ' Ouça também artigos, pronomes e negação.';
        return convite;
      }
      return 'Ouça o item e escreva o que ouviu. Você pode rever o estudo.';
    }
    if (conferencia === 'correta') {
      return (
        '✓ Great! You typed "' +
        item.ingles +
        '" correctly. Muito bem! Você escreveu "' +
        item.ingles +
        '" corretamente.'
      );
    }
    if (conferencia === 'incorreta') {
      return '↻ Quase! Compare as letras com a palavra acima e tente novamente.';
    }
    return 'Copie a palavra ou expressão acima e confira quando terminar.';
  }

  function atualizarPraticaEscrita() {
    var painel = elemento('ingles-pratica-escrita');
    if (
      !praticaEscritaAtiva(unidadeAtual) ||
      (ditadoOculto(unidadeAtual) && !estado.ditadoEmExibicao)
    ) {
      painel.hidden = true;
      elemento('ingles-palavra-copia').textContent = '';
      elemento('ingles-campo-escrita').value = '';
      elemento('ingles-status-escrita').textContent = '';
      return;
    }
    var item = itemAtual();
    var conferencia = estado.conferenciasEscrita[item.id];
    var campo = elemento('ingles-campo-escrita');
    painel.hidden = false;
    elemento('ingles-palavra-copia').previousSibling.textContent = ditadoOculto(unidadeAtual)
      ? 'Ouça e escreva: '
      : 'Copie: ';
    elemento('ingles-palavra-copia').textContent = ditadoOculto(unidadeAtual)
      ? 'Item ' + (grupoAtual().itens.indexOf(item) + 1)
      : item.ingles;
    campo.value = estado.respostasEscrita[item.id] || '';
    campo.classList.toggle('correto', conferencia === 'correta');
    campo.classList.toggle('incorreto', conferencia === 'incorreta');
    campo.setAttribute('aria-invalid', String(conferencia === 'incorreta'));
    elemento('ingles-status-escrita').textContent = mensagemDeEscrita(item);
    atualizarProgressoDoGrupo();
  }

  function aoDigitarEscrita(evento) {
    if (!praticaEscritaAtiva(unidadeAtual)) return;
    var item = itemAtual();
    var resposta = evento.target.value.slice(0, 200);
    if (resposta) estado.respostasEscrita[item.id] = resposta;
    else delete estado.respostasEscrita[item.id];
    delete estado.conferenciasEscrita[item.id];
    estado.iniciado = estado.iniciado || resposta.length > 0;
    salvarEstado();
    evento.target.classList.remove('correto', 'incorreto');
    evento.target.setAttribute('aria-invalid', 'false');
    elemento('ingles-status-escrita').textContent = 'Resposta em edição. Confira quando terminar.';
    renderizarItens();
    atualizarProgressoDoGrupo();
    atualizarProgresso();
  }

  function conferirEscrita(evento) {
    if (evento) evento.preventDefault();
    if (!praticaEscritaAtiva(unidadeAtual)) return;
    var item = itemAtual();
    var resposta = estado.respostasEscrita[item.id] || '';
    if (!normalizarRespostaEscrita(resposta)) {
      elemento('ingles-status-escrita').textContent =
        'Digite a palavra ou expressão antes de conferir.';
      elemento('ingles-campo-escrita').focus();
      return;
    }
    estado.conferenciasEscrita[item.id] = respostaEscritaCorreta(item, resposta)
      ? 'correta'
      : 'incorreta';
    estado.iniciado = true;
    salvarEstado();
    renderizarItens();
    atualizarPraticaEscrita();
    atualizarProgresso();
  }

  function selecionarItem(id) {
    if (ditadoOculto(unidadeAtual)) cancelarAudioLocal();
    estado.itemAtual = id;
    if (!praticaEscritaAtiva(unidadeAtual)) estado.iniciado = true;
    salvarEstado();
    renderizarItens();
    atualizarItemSelecionado();
    atualizarPraticaEscrita();
    if (!ditadoOculto(unidadeAtual) || !estado.ditadoEmExibicao) ouvirIngles(false);
  }

  function renderizarItens() {
    var grupo = grupoAtual();
    var grade = elemento('ingles-grade-itens');
    grade.innerHTML = '';
    var emDitado = ditadoOculto(unidadeAtual) && estado.ditadoEmExibicao;
    var itens =
      !emDitado && Array.isArray(grupo.ordemEstudo)
        ? grupo.ordemEstudo.map(function (id) {
            return grupo.itens.find(function (item) {
              return item.id === id;
            });
          })
        : grupo.itens;
    itens.forEach(function (item) {
      var botao = document.createElement('button');
      var imagem = document.createElement('img');
      var ingles = document.createElement('strong');
      var portugues = document.createElement('span');
      var ouvido = estado.itensOuvidos.indexOf(item.id) >= 0;
      var escrito = estado.conferenciasEscrita[item.id] === 'correta';
      botao.type = 'button';
      botao.className = 'cartao-palavra-ingles';
      botao.dataset.itemIngles = item.id;
      botao.setAttribute('aria-pressed', String(estado.itemAtual === item.id));
      botao.classList.toggle('selecionado', estado.itemAtual === item.id);
      botao.classList.toggle('ouvido', ouvido);
      botao.classList.toggle('escrito', escrito);
      imagem.src = imagemIngles(item.imagem);
      imagem.alt = '';
      ingles.lang = 'en-US';
      ingles.textContent = item.ingles;
      portugues.textContent = item.portugues;
      if (emDitado) {
        ingles.textContent = 'Item ' + (grupo.itens.indexOf(item) + 1);
        portugues.textContent = 'Ouça e escreva';
        botao.append(ingles, portugues);
      } else botao.append(imagem, ingles, portugues);
      if (ouvido) {
        var marca = document.createElement('small');
        marca.textContent = '✓ Ouvido';
        botao.appendChild(marca);
      }
      if (escrito) {
        var marcaEscrita = document.createElement('small');
        marcaEscrita.textContent = '✓ Escrito';
        botao.appendChild(marcaEscrita);
      }
      botao.addEventListener('click', function () {
        selecionarItem(item.id);
      });
      grade.appendChild(botao);
    });
    atualizarProgressoDoGrupo();
  }

  function escolherGrupo(id) {
    if (ditadoOculto(unidadeAtual)) cancelarAudioLocal();
    var grupo = localizarGrupo(id);
    if (!grupo) return;
    estado.grupoAtual = grupo.id;
    estado.itemAtual = grupo.itens[0].id;
    if (!praticaEscritaAtiva(unidadeAtual)) estado.iniciado = true;
    salvarEstado();
    renderizar();
  }

  function renderizarGrupos() {
    var navegacao = elemento('ingles-grupos');
    navegacao.innerHTML = '';
    unidadeAtual.grupos.forEach(function (grupo) {
      var botao = document.createElement('button');
      botao.type = 'button';
      botao.className = 'aba-grupo-ingles';
      botao.dataset.grupoIngles = grupo.id;
      botao.setAttribute('aria-pressed', String(estado.grupoAtual === grupo.id));
      botao.textContent = grupo.titulo + ' · ' + grupo.traducao;
      botao.addEventListener('click', function () {
        escolherGrupo(grupo.id);
      });
      navegacao.appendChild(botao);
    });
  }

  function aoEstadoDoAudio(detalhe, idItem) {
    elemento('ingles-status-audio').textContent = detalhe.mensagem;
    if (detalhe.voz) atualizarVozesNaTela();
    if (detalhe.fase === 'concluido' && idItem) marcarItemOuvido(idItem);
  }

  function ouvirInstrucao() {
    var grupo = grupoAtual();
    window.AudioRevisoes.falar({
      texto:
        ditadoOculto(unidadeAtual) && estado.ditadoEmExibicao
          ? 'Ouça cada item e escreva o que ouviu. Confira a escrita e corrija quando precisar.'
          : grupo.instrucao,
      idioma: 'pt-BR',
      velocidade: 0.88,
      origem: 'ingles',
      unidadeAudio: 'instrucao',
      aoEstado: function (detalhe) {
        aoEstadoDoAudio(detalhe, null);
      },
    });
  }

  function ouvirIngles(devagar) {
    var item = itemAtual();
    var geracao = ++geracaoAudioLocal;
    var sessao = identificadorSessaoAtiva();
    var revisao = configuracaoAtual.revisaoId;
    var registrar = !ditadoOculto(unidadeAtual) || estado.ditadoEmExibicao;
    elemento('ingles-repetir').disabled = false;
    window.AudioRevisoes.falar({
      texto: item.ingles,
      idioma: 'en-US',
      velocidade: devagar ? 0.5 : 0.62,
      origem: 'ingles',
      unidadeAudio: item.unidadeAudio || 'palavra',
      aoEstado: function (detalhe) {
        if (
          ditadoOculto(unidadeAtual) &&
          (geracao !== geracaoAudioLocal ||
            configuracaoAtual.revisaoId !== revisao ||
            identificadorSessaoAtiva() !== sessao ||
            itemAtual().id !== item.id ||
            elemento('tela-ingles').hidden)
        )
          return;
        aoEstadoDoAudio(detalhe, registrar ? item.id : null);
      },
    });
  }

  function numeroDaChave(chave) {
    var hash = 2166136261;
    String(chave)
      .split('')
      .forEach(function (caractere) {
        hash ^= caractere.charCodeAt(0);
        hash = Math.imul(hash, 16777619);
      });
    return hash >>> 0;
  }

  function embaralharComChave(itens, chave) {
    var resultado = itens.slice();
    var estadoAleatorio = numeroDaChave(chave);
    for (var indice = resultado.length - 1; indice > 0; indice -= 1) {
      estadoAleatorio = (Math.imul(estadoAleatorio, 1664525) + 1013904223) >>> 0;
      var destino = estadoAleatorio % (indice + 1);
      var temporario = resultado[indice];
      resultado[indice] = resultado[destino];
      resultado[destino] = temporario;
    }
    return resultado;
  }

  function posicaoCorreta(indiceQuestao, quantidadeAlternativas) {
    var atividades = todasAsAtividades(unidadeAtual);
    var chaveBase = perfilAtual + '|' + unidadeAtual.id + '|atividades';
    var deslocamento = numeroDaChave(chaveBase + '|deslocamento') % quantidadeAlternativas;
    var posicoes = atividades.map(function (_atividade, indice) {
      return (indice + deslocamento) % quantidadeAlternativas;
    });
    return embaralharComChave(posicoes, chaveBase + '|posicoes')[indiceQuestao];
  }

  function alternativasParaExibicao(questao, indiceQuestao) {
    var alternativas = questao.alternativas.slice();
    if (unidadeAtual.ordemAlternativasFixa === true) return alternativas;
    var correta = alternativas.find(function (alternativa) {
      return alternativa.id === questao.respostaCorreta;
    });
    if (!correta || alternativas.length < 2) return alternativas;
    var incorretas = alternativas.filter(function (alternativa) {
      return alternativa.id !== questao.respostaCorreta;
    });
    incorretas = embaralharComChave(
      incorretas,
      perfilAtual + '|' + unidadeAtual.id + '|' + questao.id + '|alternativas'
    );
    incorretas.splice(posicaoCorreta(indiceQuestao, alternativas.length), 0, correta);
    return incorretas;
  }

  function textoDaAlternativa(alternativa) {
    return alternativa.texto + (alternativa.traducao ? ' · ' + alternativa.traducao : '');
  }

  function renderizarImagensDoEnunciado(questao) {
    var recipiente = elemento('ingles-imagens-enunciado');
    elemento('ingles-cartao-questao').classList.toggle(
      'interacoes-multiplas',
      interacaoAtiva(questao)
    );
    elemento('ingles-cartao-questao').classList.toggle(
      'com-apoio-visual',
      Boolean(questao.imagemEnunciado)
    );
    recipiente.innerHTML = '';
    recipiente.setAttribute('aria-hidden', questao.imagemEnunciadoAlt ? 'false' : 'true');
    if (!questao.imagemEnunciado) return;
    var repeticoes = Math.max(1, Number(questao.repeticoesImagem) || 1);
    for (var indice = 0; indice < repeticoes; indice += 1) {
      var imagem = document.createElement('img');
      imagem.src = imagemIngles(questao.imagemEnunciado);
      imagem.alt = indice === 0 && questao.imagemEnunciadoAlt ? questao.imagemEnunciadoAlt : '';
      if (questao.imagemEnunciadoMobile) {
        var picture = document.createElement('picture');
        var source = document.createElement('source');
        source.media = '(max-width: 720px)';
        source.srcset = imagemIngles(questao.imagemEnunciadoMobile);
        picture.append(source, imagem);
        recipiente.appendChild(picture);
      } else {
        recipiente.appendChild(imagem);
      }
    }
  }

  function pararAudioDaHistoria(silencioso) {
    historiaEmReproducao = null;
    window.AudioRevisoes.parar({
      silencioso: Boolean(silencioso),
      origem: 'ingles-story-time',
    });
  }

  function renderizarHistoria() {
    var historia = historiaDaUnidade(unidadeAtual);
    var cena = cenaAtualDaHistoria();
    if (!historia || !cena) return;
    var indice = estado.historiaCenaAtual;
    var ultimaCena = indice === historia.cenas.length - 1;
    var veioDaQuestao = estado.historiaOrigem === 'questao' && estado.atividadeIniciada;
    var reproduzindo = historiaEmReproducao === cena.id;

    elemento('ingles-painel-atividades').hidden = true;
    elemento('ingles-story-time').hidden = false;
    elemento('ingles-story-time-titulo').textContent = historia.tituloIngles;
    elemento('ingles-story-time-subtitulo').textContent = historia.tituloPortugues;
    elemento('ingles-story-time-progresso').textContent =
      'Cena ' + (indice + 1) + ' de ' + historia.cenas.length;
    elemento('ingles-story-time-cena-titulo').textContent = cena.tituloIngles;
    elemento('ingles-story-time-cena-subtitulo').textContent = cena.tituloPortugues;
    elemento('ingles-story-time-texto-ingles').textContent = cena.textoIngles;
    elemento('ingles-story-time-texto-portugues').textContent = cena.textoPortugues;
    elemento('ingles-story-time-imagem').src = imagemIngles(cena.imagem);
    elemento('ingles-story-time-imagem').alt = cena.imagemAlt;
    elemento('ingles-story-time-fechar').textContent = veioDaQuestao
      ? '← Voltar à questão'
      : '← Voltar ao estudo';
    elemento('ingles-story-time-anterior').disabled = indice === 0;
    elemento('ingles-story-time-proxima').textContent = ultimaCena
      ? veioDaQuestao
        ? 'Voltar à questão →'
        : 'Começar as ' + todasAsAtividades(unidadeAtual).length + ' atividades →'
      : 'Próxima cena →';
    elemento('ingles-story-time-ouvir').disabled = reproduzindo;
    elemento('ingles-story-time-repetir').disabled = reproduzindo;
    elemento('ingles-story-time-status').textContent = reproduzindo
      ? 'Reproduzindo a cena em inglês e português.'
      : 'A cena não toca sozinha. Use “Ouvir cena” quando quiser.';
  }

  function abrirHistoria(origem) {
    if (!historiaDaUnidade(unidadeAtual) || !atividadesLiberadas()) return;
    pararAudioDaAtividade();
    pararAudioDaHistoria(true);
    estado.historiaOrigem = origem === 'questao' && estado.atividadeIniciada ? 'questao' : 'estudo';
    if (estado.historiaOrigem === 'questao') estado.historiaCenaAtual = 0;
    estado.historiaEmExibicao = true;
    estado.iniciado = true;
    salvarEstado();
    renderizarHistoria();
    elemento('ingles-story-time').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function restaurarDepoisDaHistoria() {
    var voltarParaQuestao = estado.historiaOrigem === 'questao' && estado.atividadeIniciada;
    pararAudioDaHistoria(true);
    estado.historiaEmExibicao = false;
    salvarEstado();
    elemento('ingles-story-time').hidden = true;
    if (voltarParaQuestao) {
      elemento('ingles-painel-atividades').hidden = false;
      renderizarQuestaoAtividade();
      elemento('ingles-painel-atividades').scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    atualizarContinuidade();
    elemento('ingles-continuidade').scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function mudarCenaDaHistoria(deslocamento) {
    var historia = historiaDaUnidade(unidadeAtual);
    if (!historia) return;
    var novoIndice = Math.max(
      0,
      Math.min(historia.cenas.length - 1, estado.historiaCenaAtual + deslocamento)
    );
    if (novoIndice === estado.historiaCenaAtual) return;
    pararAudioDaHistoria(true);
    estado.historiaCenaAtual = novoIndice;
    salvarEstado();
    renderizarHistoria();
    elemento('ingles-story-time-cena-titulo').focus({ preventScroll: true });
  }

  function avancarHistoria() {
    var historia = historiaDaUnidade(unidadeAtual);
    if (!historia) return;
    if (estado.historiaCenaAtual < historia.cenas.length - 1) {
      mudarCenaDaHistoria(1);
      return;
    }
    var voltarParaQuestao = estado.historiaOrigem === 'questao' && estado.atividadeIniciada;
    pararAudioDaHistoria(true);
    estado.historiaConcluida = true;
    estado.historiaEmExibicao = false;
    salvarEstado();
    atualizarContinuidade();
    elemento('ingles-story-time').hidden = true;
    elemento('ingles-painel-atividades').hidden = false;
    if (!voltarParaQuestao) {
      estado.atividadeIniciada = true;
      estado.iniciado = true;
      salvarEstado();
    }
    renderizarQuestaoAtividade();
    elemento('ingles-painel-atividades').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function ouvirCenaDaHistoria() {
    var historia = historiaDaUnidade(unidadeAtual);
    var cena = cenaAtualDaHistoria();
    if (!historia || !cena || historiaEmReproducao) return;
    var revisaoId = configuracaoAtual.revisaoId;
    var unidadeId = unidadeAtual.id;
    var cenaId = cena.id;
    var sessaoId = identificadorSessaoAtiva();
    historiaEmReproducao = cena.id;
    renderizarHistoria();
    window.AudioRevisoes.falarSequencia({
      origem: 'ingles-story-time',
      pausaMs: historia.pausaMs,
      etapas: [
        {
          texto: cena.textoIngles,
          idioma: 'en-US',
          velocidade: 0.62,
          unidadeAudio: 'frase',
        },
        {
          texto: cena.textoPortugues,
          idioma: 'pt-BR',
          velocidade: 0.82,
          unidadeAudio: 'frase',
        },
      ],
      aoEstado: function (detalhe) {
        if (
          !configuracaoAtual ||
          configuracaoAtual.revisaoId !== revisaoId ||
          !unidadeAtual ||
          unidadeAtual.id !== unidadeId ||
          identificadorSessaoAtiva() !== sessaoId ||
          !estado.historiaEmExibicao ||
          !cenaAtualDaHistoria() ||
          cenaAtualDaHistoria().id !== cenaId ||
          historiaEmReproducao !== cenaId
        ) {
          return;
        }
        if (detalhe.fase === 'erro' || detalhe.fase === 'cancelado') {
          historiaEmReproducao = null;
          renderizarHistoria();
          elemento('ingles-story-time-status').textContent =
            detalhe.fase === 'erro'
              ? 'Não foi possível ouvir a cena. Tente novamente.'
              : 'Áudio interrompido. Você pode ouvir a cena novamente.';
          return;
        }
        if (detalhe.fase === 'concluido') {
          historiaEmReproducao = null;
          renderizarHistoria();
          elemento('ingles-story-time-status').textContent =
            '✓ Cena ouvida em inglês e português. Você pode repetir ou avançar.';
          return;
        }
        elemento('ingles-story-time-status').textContent =
          'Reproduzindo parte ' + (detalhe.indiceEtapa + 1) + ' de ' + detalhe.totalEtapas + '.';
      },
    });
  }

  function pararCenaDaHistoria() {
    if (!historiaEmReproducao) return;
    pararAudioDaHistoria(false);
    renderizarHistoria();
    elemento('ingles-story-time-status').textContent =
      'Áudio interrompido. Você pode ouvir a cena novamente.';
  }

  function selecionarAlternativaAtividade(id) {
    var questao = questaoAtual();
    if (!questao) return;
    if (perguntaAtualBloqueadaPorAudio()) {
      elemento('ingles-status-atividade').textContent = mensagemDeBloqueioDaPergunta();
      return;
    }
    if (correcaoPorQuestao() && estado.conferenciasAtividades[questao.id] === 'correta') return;
    estado.respostasAtividades[questao.id] = id;
    if (correcaoPorQuestao()) {
      delete estado.conferenciasAtividades[questao.id];
      delete estado.revisoesPosRespostaConcluidas[questao.id];
    }
    estado.atividadeIniciada = true;
    estado.iniciado = true;
    salvarEstado();
    renderizarAlternativasAtividade(questao);
    elemento('ingles-atividade-proxima').disabled = correcaoPorQuestao();
    elemento('ingles-conferir-atividade').disabled = false;
    elemento('ingles-status-atividade').textContent = correcaoPorQuestao()
      ? 'Resposta marcada. Agora clique em “Conferir resposta”.'
      : 'Resposta marcada. A correção aparecerá somente ao final das atividades.';
    atualizarContinuidade();
  }

  function revisaoDaQuestaoConcluida(questao) {
    return Boolean(
      questao &&
      estado.revisoesPosRespostaConcluidas[questao.id] ===
        assinaturaResposta(questao, estado.respostasAtividades[questao.id])
    );
  }

  function deveMostrarRevisaoPosResposta(questao) {
    if (!revisaoPosRespostaAtiva(unidadeAtual, questao)) return false;
    var conferencia = estado.conferenciasAtividades[questao.id];
    if (!conferencia) return false;
    return Boolean(
      conferencia === 'correta' ||
      manterTelaDaRevisaoAposErro(unidadeAtual) ||
      !revisaoDaQuestaoConcluida(questao)
    );
  }

  function renderizarAlternativasAtividade(questao) {
    var grade = elemento('ingles-alternativas-atividade');
    var resposta = estado.respostasAtividades[questao.id];
    var conferencia = estado.conferenciasAtividades[questao.id];
    var bloqueadaPorAudio = perguntaAtualBloqueadaPorAudio();
    grade.innerHTML = '';
    grade.classList.remove('ingles-interacoes');
    if (interacaoAtiva(questao)) {
      window.InglesInteracoes.montar(grade, unidadeAtual, questao, resposta, {
        bloqueada: bloqueadaPorAudio,
        conferida: Boolean(conferencia),
        alterar: alterarSubitem,
        conferir: conferirRespostaAtividade,
        ouvir: ouvirEstimulo,
        ler: ouvirApoio,
        ouvido: function (item) {
          return estado.estimulosOuvidos.indexOf(questao.id + ':' + item.id) >= 0;
        },
      });
      return;
    }
    alternativasParaExibicao(questao, estado.questaoAtual).forEach(function (alternativa, indice) {
      var botao = document.createElement('button');
      var texto = document.createElement('span');
      var ingles = document.createElement('strong');
      var traducao = document.createElement('small');
      botao.type = 'button';
      botao.className = 'alternativa-atividade-ingles';
      botao.dataset.alternativaAtividadeIngles = alternativa.id;
      botao.setAttribute('aria-pressed', String(resposta === alternativa.id));
      if (alternativa.rotuloAcessivel) {
        botao.setAttribute('aria-label', alternativa.rotuloAcessivel);
      }
      botao.classList.toggle(
        'incorreta',
        conferencia === 'incorreta' && resposta === alternativa.id
      );
      botao.classList.toggle('correta', conferencia === 'correta' && resposta === alternativa.id);
      botao.disabled = conferencia === 'correta' || bloqueadaPorAudio;
      if (bloqueadaPorAudio) botao.setAttribute('aria-describedby', 'ingles-status-atividade');
      if (alternativa.imagem) {
        var imagem = document.createElement('img');
        imagem.src = imagemIngles(alternativa.imagem);
        imagem.alt = '';
        botao.appendChild(imagem);
      } else {
        var letra = document.createElement('span');
        letra.className = 'letra-opcao';
        letra.textContent = String.fromCharCode(65 + indice);
        botao.appendChild(letra);
      }
      texto.className = 'texto-alternativa-ingles';
      ingles.lang = 'en-US';
      ingles.textContent = alternativa.texto;
      texto.appendChild(ingles);
      if (alternativa.traducao) {
        traducao.textContent = alternativa.traducao;
        texto.appendChild(traducao);
      }
      botao.appendChild(texto);
      botao.addEventListener('click', function () {
        selecionarAlternativaAtividade(alternativa.id);
      });
      grade.appendChild(botao);
    });
  }

  function renderizarRevisaoPosResposta(questao) {
    if (apoioAntesDaQuestao) apoioAntesDaQuestao.controle.parar();
    var atividades = todasAsAtividades(unidadeAtual);
    var dados = questao.revisaoPosResposta;
    var concluida = revisaoDaQuestaoConcluida(questao);
    var reproduzindo = revisaoPosRespostaEmReproducao === questao.id;
    var imagem = elemento('ingles-imagem-revisao-pos-resposta');
    var imagemElemento = elemento('ingles-imagem-revisao-pos-resposta-img');
    var botaoAnterior = elemento('ingles-atividade-anterior');
    var botaoConferir = elemento('ingles-conferir-atividade');
    var botaoProxima = elemento('ingles-atividade-proxima');
    var tentativaIncorreta = estado.conferenciasAtividades[questao.id] === 'incorreta';
    var deveTentarNovamente = tentativaIncorreta && manterTelaDaRevisaoAposErro(unidadeAtual);

    elemento('ingles-conteudo-questao').hidden = true;
    elemento('ingles-revisao-pos-resposta').hidden = false;
    elemento('ingles-cartao-questao').classList.remove('com-apoio-visual');
    elemento('ingles-progresso-revisao-pos-resposta').textContent =
      'Question ' + (estado.questaoAtual + 1) + ' of ' + atividades.length;
    elemento('ingles-pergunta-revisao-pos-resposta').textContent = questao.perguntaIngles;
    elemento('ingles-resposta-revisao-pos-resposta').textContent = dados.respostaIngles;
    elemento('ingles-feedback-revisao').textContent = interacaoAtiva(questao)
      ? tentativaIncorreta
        ? questao.feedbackErro
        : questao.explicacao
      : '';

    imagem.hidden = !dados.imagemResposta;
    imagemElemento.src = dados.imagemResposta ? imagemIngles(dados.imagemResposta) : '';
    imagemElemento.alt = dados.imagemResposta ? dados.imagemRespostaAltIngles || '' : '';
    var imagemMobile = elemento('ingles-imagem-revisao-mobile');
    imagemMobile.removeAttribute('srcset');
    if (dados.imagemResposta && dados.imagemRespostaMobile) {
      imagemMobile.srcset = imagemIngles(dados.imagemRespostaMobile);
    }

    elemento('ingles-ouvir-revisao').disabled = reproduzindo;
    elemento('ingles-status-revisao-pos-resposta').textContent = reproduzindo
      ? 'Playing the full review. Please listen until the end.'
      : concluida
        ? deveTentarNovamente
          ? '✓ Review complete. Try the question again.'
          : '✓ Review complete. You can continue.'
        : 'Listen to the full review to continue.';

    botaoAnterior.hidden = !interacaoAtiva(questao);
    botaoAnterior.disabled = estado.questaoAtual === 0;
    elemento('ingles-editar-respostas').hidden = !interacaoAtiva(questao);
    elemento('ingles-editar-respostas').disabled = reproduzindo;
    botaoConferir.hidden = true;
    botaoProxima.hidden = false;
    botaoProxima.disabled =
      reproduzindo || !concluida || (tentativaIncorreta && !deveTentarNovamente);
    botaoProxima.textContent = deveTentarNovamente
      ? 'Tentar novamente'
      : estado.questaoAtual === atividades.length - 1
        ? 'Concluir revisão ✓'
        : 'Próxima →';
  }

  function renderizarQuestaoAtividade() {
    var atividades = todasAsAtividades(unidadeAtual);
    var questao = questaoAtual();
    if (!questao) return;
    atualizarPronuncia(false);
    elemento('ingles-story-time').hidden = true;
    elemento('ingles-cartao-questao').hidden = false;
    elemento('ingles-revisao-atividades').hidden = true;
    if (deveMostrarRevisaoPosResposta(questao)) {
      renderizarRevisaoPosResposta(questao);
      atualizarModoResponsavel();
      return;
    }
    elemento('ingles-conteudo-questao').hidden = false;
    renderizarApoioAntesDaQuestao(questao);
    elemento('ingles-revisao-pos-resposta').hidden = true;
    elemento('ingles-editar-respostas').hidden = true;
    elemento('ingles-progresso-atividade').textContent =
      'Atividade ' + (estado.questaoAtual + 1) + ' de ' + atividades.length;
    elemento('ingles-pergunta-atividade').textContent =
      questao.textoPerguntaVisivel || questao.perguntaIngles;
    elemento('ingles-instrucao-atividade').textContent = questao.instrucaoPortugues;
    renderizarImagensDoEnunciado(questao);
    renderizarAlternativasAtividade(questao);
    var resposta = estado.respostasAtividades[questao.id];
    var conferencia = estado.conferenciasAtividades[questao.id];
    var imediata = correcaoPorQuestao();
    var bloqueadaPorAudio = perguntaAtualBloqueadaPorAudio();
    var botaoConferir = elemento('ingles-conferir-atividade');
    elemento('ingles-rever-historia').hidden = !questaoAtualPermiteReverHistoria();
    elemento('ingles-atividade-anterior').hidden = false;
    elemento('ingles-atividade-anterior').disabled = estado.questaoAtual === 0;
    botaoConferir.hidden = !imediata;
    botaoConferir.disabled =
      bloqueadaPorAudio ||
      !respostaCompleta(questao, resposta) ||
      !estimulosCompletos(questao) ||
      conferencia === 'correta';
    elemento('ingles-atividade-proxima').hidden = false;
    elemento('ingles-atividade-proxima').disabled =
      bloqueadaPorAudio || (imediata ? conferencia !== 'correta' : !resposta);
    elemento('ingles-atividade-proxima').textContent =
      estado.questaoAtual === atividades.length - 1
        ? imediata
          ? 'Concluir revisão ✓'
          : 'Conferir respostas ✓'
        : 'Próxima →';
    if (bloqueadaPorAudio) {
      elemento('ingles-status-atividade').textContent = mensagemDeBloqueioDaPergunta();
    } else if (imediata && conferencia === 'correta') {
      elemento('ingles-status-atividade').textContent = '✓ ' + questao.explicacao;
    } else if (imediata && conferencia === 'incorreta') {
      elemento('ingles-status-atividade').textContent =
        '↻ ' + (questao.feedbackErro || 'Revise as opções e tente novamente.');
    } else if (resposta) {
      elemento('ingles-status-atividade').textContent = imediata
        ? 'Resposta marcada. Agora clique em “Conferir resposta”.'
        : 'Resposta marcada. A correção aparecerá somente ao final das atividades.';
    } else {
      elemento('ingles-status-atividade').textContent = imediata
        ? 'Escolha uma alternativa e confira antes de avançar.'
        : 'Escolha uma alternativa. A correção aparecerá somente ao final.';
    }
    atualizarModoResponsavel();
  }

  function conferirRespostaAtividade() {
    if (!correcaoPorQuestao()) return;
    if (perguntaAtualBloqueadaPorAudio()) {
      elemento('ingles-status-atividade').textContent = mensagemDeBloqueioDaPergunta();
      return;
    }
    var questao = questaoAtual();
    var resposta = questao && estado.respostasAtividades[questao.id];
    if (!questao || !respostaCompleta(questao, resposta) || !estimulosCompletos(questao)) {
      elemento('ingles-status-atividade').textContent =
        'Complete todas as partes e ouça os itens de escuta até o fim antes de conferir.';
      var primeiro = elemento('ingles-alternativas-atividade').querySelector(
        'input:not(:disabled), button:not(:disabled)'
      );
      if (primeiro) primeiro.focus();
      return;
    }
    estado.conferenciasAtividades[questao.id] = respostaCorreta(questao, resposta)
      ? 'correta'
      : 'incorreta';
    delete estado.revisoesPosRespostaConcluidas[questao.id];
    estado.tentativasAtividade += 1;
    salvarEstado();
    renderizarQuestaoAtividade();
    atualizarContinuidade();
  }

  function alternativaDaQuestao(questao, id) {
    return questao.alternativas.find(function (alternativa) {
      return alternativa.id === id;
    });
  }

  function quantidadeDeAcertos() {
    return todasAsAtividades(unidadeAtual).filter(function (questao) {
      return (
        respostaCorreta(questao, estado.respostasAtividades[questao.id]) &&
        (!interacaoAtiva(questao) ||
          (estado.conferenciasAtividades[questao.id] === 'correta' &&
            revisaoDaQuestaoConcluida(questao)))
      );
    }).length;
  }

  function renderizarRevisaoAtividades() {
    var atividades = todasAsAtividades(unidadeAtual);
    var acertos = quantidadeDeAcertos();
    var lista = elemento('ingles-lista-revisao');
    renderizarApoioAntesDaQuestao(null);
    elemento('ingles-cartao-questao').hidden = true;
    elemento('ingles-revisao-atividades').hidden = false;
    elemento('ingles-resumo-resultado').textContent =
      nomeSessaoEmExibicao() +
      ', você acertou ' +
      acertos +
      ' de ' +
      atividades.length +
      ' atividades.';
    elemento('ingles-destinataria-surpresa').textContent =
      unidadeAtual.destinatariaMensagemFinal || (perfilAtual === 'alice' ? 'Alice' : 'Mariana');
    elemento('ingles-texto-surpresa').textContent =
      unidadeAtual.mensagemFinal || MENSAGENS_SURPRESA[perfilAtual];
    elemento('ingles-refazer-atividades').textContent =
      'Refazer as ' + atividades.length + ' atividades';
    lista.innerHTML = '';
    atividades.forEach(function (questao, indice) {
      var respostaId = estado.respostasAtividades[questao.id];
      var correta = respostaCorreta(questao, respostaId);
      var resposta = interacaoAtiva(questao)
        ? { texto: window.InglesInteracoes.resumo(questao, respostaId) }
        : alternativaDaQuestao(questao, respostaId);
      var respostaCerta = interacaoAtiva(questao)
        ? { texto: questao.revisaoPosResposta.respostaIngles }
        : alternativaDaQuestao(questao, questao.respostaCorreta);
      var cartao = document.createElement('article');
      var titulo = document.createElement('h3');
      var selo = document.createElement('p');
      var respondida = document.createElement('p');
      cartao.className = 'item-revisao-ingles ' + (correta ? 'acertou' : 'errou');
      titulo.textContent = indice + 1 + '. ' + questao.perguntaIngles;
      selo.className = 'selo-resultado-ingles';
      selo.textContent = correta ? '✓ Você acertou' : '✗ Vamos revisar';
      respondida.textContent = 'Sua resposta: ' + textoDaAlternativa(resposta);
      cartao.append(titulo, selo, respondida);
      if (!correta) {
        var certa = document.createElement('p');
        var explicacao = document.createElement('p');
        certa.innerHTML = '<strong>Resposta certa:</strong> ';
        certa.append(document.createTextNode(textoDaAlternativa(respostaCerta)));
        explicacao.innerHTML = '<strong>Por quê?</strong> ';
        explicacao.append(document.createTextNode(questao.explicacao));
        cartao.append(certa, explicacao);
      }
      lista.appendChild(cartao);
    });
    window.InglesInteracoes.enriquecimentos(lista, unidadeAtual, ouvirApoio);
    atualizarPronuncia(true);
  }

  function abrirAtividades() {
    if (!atividadesLiberadas()) return;
    window.AudioRevisoes.parar({ silencioso: true, origem: 'ingles' });
    elemento('ingles-painel-atividades').hidden = false;
    if (estado.atividadeFinalizada) {
      renderizarRevisaoAtividades();
    } else if (historiaDaUnidade(unidadeAtual) && !estado.historiaConcluida) {
      elemento('ingles-painel-atividades').hidden = true;
      abrirHistoria('estudo');
      return;
    } else {
      estado.atividadeIniciada = true;
      estado.iniciado = true;
      salvarEstado();
      renderizarQuestaoAtividade();
    }
    elemento('ingles-painel-atividades').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function irParaQuestaoAnterior() {
    if (estado.questaoAtual <= 0) return;
    pararAudioDaAtividade();
    estado.questaoAtual -= 1;
    salvarEstado();
    renderizarQuestaoAtividade();
  }

  function finalizarAtividades() {
    var atividades = todasAsAtividades(unidadeAtual);
    if (Object.keys(estado.respostasAtividades).length !== atividades.length) return;
    if (
      correcaoPorQuestao() &&
      !atividades.every(function (atividade) {
        return (
          estado.conferenciasAtividades[atividade.id] === 'correta' &&
          (!interacaoAtiva(atividade) || revisaoDaQuestaoConcluida(atividade))
        );
      })
    ) {
      return;
    }
    estado.atividadeFinalizada = true;
    if (!correcaoPorQuestao()) estado.tentativasAtividade += 1;
    salvarEstado();
    atualizarContinuidade();
    renderizarRevisaoAtividades();
  }

  function irParaProximaQuestao() {
    var atividades = todasAsAtividades(unidadeAtual);
    var questao = questaoAtual();
    if (!questao || !estado.respostasAtividades[questao.id]) return;
    if (correcaoPorQuestao() && estado.conferenciasAtividades[questao.id] !== 'correta') return;
    if (revisaoPosRespostaAtiva(unidadeAtual, questao) && !revisaoDaQuestaoConcluida(questao)) {
      return;
    }
    if (estado.questaoAtual === atividades.length - 1) {
      pararAudioDaAtividade();
      finalizarAtividades();
      return;
    }
    pararAudioDaAtividade();
    estado.questaoAtual += 1;
    salvarEstado();
    renderizarQuestaoAtividade();
  }

  function continuarDepoisDaRevisaoPosResposta() {
    var questao = questaoAtual();
    if (
      questao &&
      manterTelaDaRevisaoAposErro(unidadeAtual) &&
      estado.conferenciasAtividades[questao.id] === 'incorreta' &&
      revisaoDaQuestaoConcluida(questao)
    ) {
      delete estado.conferenciasAtividades[questao.id];
      delete estado.revisoesPosRespostaConcluidas[questao.id];
      salvarEstado();
      renderizarQuestaoAtividade();
      var alternativaMarcada = elemento('ingles-alternativas-atividade').querySelector(
        '[aria-pressed="true"]'
      );
      if (alternativaMarcada) alternativaMarcada.focus();
      return;
    }
    irParaProximaQuestao();
  }

  function refazerAtividades() {
    pararAudioDaAtividade();
    estado.questaoAtual = 0;
    if (unidadeAtual.interacoes && unidadeAtual.interacoes.habilitadas)
      estado.estimulosOuvidos = [];
    estado.perguntasOuvidasAtividades = [];
    estado.respostasAtividades = {};
    estado.conferenciasAtividades = {};
    estado.revisoesPosRespostaConcluidas = {};
    estado.atividadeIniciada = true;
    estado.atividadeFinalizada = false;
    salvarEstado();
    atualizarContinuidade();
    renderizarQuestaoAtividade();
  }

  function voltarAoVocabulario() {
    pararAudioDaAtividade();
    pararAudioDaHistoria(true);
    estado.historiaEmExibicao = false;
    salvarEstado();
    elemento('ingles-story-time').hidden = true;
    elemento('ingles-painel-atividades').hidden = true;
    elemento('titulo-controles-audio-ingles').scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }

  function ouvirPerguntaAtual() {
    var questao = questaoAtual();
    if (!questao) return;
    var revisaoId = configuracaoAtual.revisaoId;
    var unidadeId = unidadeAtual.id;
    var questaoId = questao.id;
    var sessaoId = identificadorSessaoAtiva();
    window.AudioRevisoes.falar({
      texto: questao.perguntaIngles,
      idioma: 'en-US',
      velocidade: 0.62,
      origem: 'ingles-atividade',
      unidadeAudio: 'frase',
      aoEstado: function (detalhe) {
        if (
          !configuracaoAtual ||
          configuracaoAtual.revisaoId !== revisaoId ||
          !unidadeAtual ||
          unidadeAtual.id !== unidadeId ||
          identificadorSessaoAtiva() !== sessaoId ||
          !questaoAtual() ||
          questaoAtual().id !== questaoId
        ) {
          return;
        }
        if (detalhe.fase === 'concluido' && exigeAudioDaPergunta(unidadeAtual)) {
          if (estado.perguntasOuvidasAtividades.indexOf(questaoId) < 0) {
            estado.perguntasOuvidasAtividades.push(questaoId);
            salvarEstado();
          }
          renderizarQuestaoAtividade();
          elemento('ingles-status-atividade').textContent =
            '✓ Pergunta ouvida. Agora escolha uma resposta.';
          return;
        }
        elemento('ingles-status-atividade').textContent = detalhe.mensagem;
      },
    });
  }

  function ouvirRevisaoPosResposta() {
    var questao = questaoAtual();
    if (!revisaoPosRespostaAtiva(unidadeAtual, questao)) return;
    if (revisaoPosRespostaEmReproducao) return;

    var dados = questao.revisaoPosResposta;
    var revisaoId = configuracaoAtual.revisaoId;
    var unidadeId = unidadeAtual.id;
    var questaoId = questao.id;
    var respostaId = assinaturaResposta(questao, estado.respostasAtividades[questao.id]);
    var sessaoId = identificadorSessaoAtiva();
    revisaoPosRespostaEmReproducao = questao.id;
    renderizarRevisaoPosResposta(questao);

    window.AudioRevisoes.falarSequencia({
      origem: 'ingles-revisao-pos-resposta',
      pausaMs: unidadeAtual.revisaoPosResposta.pausaMs,
      etapas: [
        {
          texto: questao.perguntaIngles,
          idioma: 'en-US',
          velocidade: 0.62,
          unidadeAudio: 'frase',
        },
        {
          texto: dados.perguntaPortugues,
          idioma: 'pt-BR',
          velocidade: 0.82,
          unidadeAudio: 'frase',
        },
        {
          texto: dados.respostaIngles,
          idioma: 'en-US',
          velocidade: 0.62,
          unidadeAudio: dados.unidadeRespostaIngles,
        },
        {
          texto: dados.significadoPortugues,
          idioma: 'pt-BR',
          velocidade: 0.82,
          unidadeAudio: dados.unidadeSignificadoPortugues,
        },
      ],
      aoEstado: function (detalhe) {
        if (
          !configuracaoAtual ||
          configuracaoAtual.revisaoId !== revisaoId ||
          !unidadeAtual ||
          unidadeAtual.id !== unidadeId ||
          identificadorSessaoAtiva() !== sessaoId ||
          !questaoAtual() ||
          questaoAtual().id !== questaoId ||
          revisaoPosRespostaEmReproducao !== questaoId
        ) {
          return;
        }
        if (detalhe.fase === 'erro' || detalhe.fase === 'cancelado') {
          revisaoPosRespostaEmReproducao = null;
          renderizarRevisaoPosResposta(questaoAtual());
          elemento('ingles-status-revisao-pos-resposta').textContent =
            detalhe.fase === 'erro'
              ? 'The review could not be completed. Please listen again.'
              : 'Review interrupted. Listen to the full review to continue.';
          return;
        }
        if (detalhe.fase === 'concluido') {
          revisaoPosRespostaEmReproducao = null;
          estado.revisoesPosRespostaConcluidas[questaoId] = respostaId;
          salvarEstado();
          renderizarQuestaoAtividade();
          if (
            estado.conferenciasAtividades[questaoId] === 'correta' ||
            manterTelaDaRevisaoAposErro(unidadeAtual)
          ) {
            elemento('ingles-atividade-proxima').focus();
          } else {
            elemento('ingles-status-atividade').textContent =
              '↻ ' + (questao.feedbackErro || 'Review the options and try again.');
          }
          return;
        }
        elemento('ingles-status-revisao-pos-resposta').textContent =
          'Playing part ' + (detalhe.indiceEtapa + 1) + ' of ' + detalhe.totalEtapas + '.';
      },
    });
  }

  function aoEstadoGlobalDoAudio(evento) {
    var detalhe = evento.detail || {};
    if (
      historiaEmReproducao &&
      detalhe.origem !== 'ingles-story-time' &&
      ['aguardando', 'reproduzindo', 'parado'].indexOf(detalhe.fase) >= 0
    ) {
      historiaEmReproducao = null;
      if (estado && estado.historiaEmExibicao && !elemento('ingles-story-time').hidden) {
        renderizarHistoria();
        elemento('ingles-story-time-status').textContent =
          'Áudio interrompido. Você pode ouvir a cena novamente.';
      }
    }
    if (
      !revisaoPosRespostaEmReproducao ||
      detalhe.origem === 'ingles-revisao-pos-resposta' ||
      ['aguardando', 'reproduzindo', 'parado'].indexOf(detalhe.fase) < 0
    ) {
      return;
    }
    var questao = questaoAtual();
    revisaoPosRespostaEmReproducao = null;
    if (!questao || elemento('ingles-revisao-pos-resposta').hidden) return;
    renderizarRevisaoPosResposta(questao);
    elemento('ingles-status-revisao-pos-resposta').textContent =
      'Review interrupted. Listen to the full review to continue.';
  }

  function atualizarModoResponsavel() {
    var configuracao = configuracaoModoResponsavel(unidadeAtual);
    var painel = elemento('ingles-modo-responsavel');
    var faixa = elemento('ingles-faixa-modo-responsavel');
    if (!configuracao) {
      painel.hidden = true;
      faixa.hidden = true;
      elemento('ingles-modo-responsavel-sessao').innerHTML = '';
      modoResponsavelAtivo = false;
      sessaoResponsavelAtual = null;
      return;
    }

    var principal = sessaoPrincipalModoResponsavel();
    var sessao =
      modoResponsavelAtivo && sessaoResponsavelAtual ? sessaoResponsavelAtual : principal;
    var atividades = todasAsAtividades(unidadeAtual);
    var seletor = elemento('ingles-modo-responsavel-sessao');
    var assinatura = configuracao.sessoes
      .map(function (item) {
        return item.id + '|' + item.nome;
      })
      .join(';');
    if (seletor.dataset.sessoes !== assinatura) {
      seletor.innerHTML = '';
      configuracao.sessoes.forEach(function (item) {
        var opcao = document.createElement('option');
        opcao.value = item.id;
        opcao.textContent = item.nome;
        seletor.appendChild(opcao);
      });
      seletor.dataset.sessoes = assinatura;
    }
    seletor.value = sessao.id;
    elemento('ingles-modo-responsavel-sessao-atual').textContent = sessao.nome;
    elemento('ingles-modo-responsavel-questao-atual').textContent =
      estado.questaoAtual + 1 + ' de ' + atividades.length;
    var campo = elemento('ingles-modo-responsavel-questao');
    campo.min = '1';
    campo.max = String(atividades.length);
    if (document.activeElement !== campo) campo.value = String(estado.questaoAtual + 1);
    elemento('ingles-modo-responsavel-anterior').disabled = estado.questaoAtual === 0;
    elemento('ingles-modo-responsavel-proxima').disabled =
      estado.questaoAtual === atividades.length - 1;

    faixa.hidden = !sessaoAuxiliarAtiva();
    faixa.textContent =
      '🔐 Modo Responsável · sessão de ' +
      sessao.nome +
      ' · questão ' +
      (estado.questaoAtual + 1) +
      ' de ' +
      atividades.length;
  }

  function fecharPainelModoResponsavel() {
    var painel = elemento('ingles-modo-responsavel');
    if (painel.hidden) return;
    painel.hidden = true;
    if (
      focoAntesDoPainelResponsavel &&
      focoAntesDoPainelResponsavel.isConnected &&
      typeof focoAntesDoPainelResponsavel.focus === 'function'
    ) {
      focoAntesDoPainelResponsavel.focus();
    }
    focoAntesDoPainelResponsavel = null;
  }

  function abrirPainelModoResponsavel() {
    if (!configuracaoModoResponsavel(unidadeAtual)) return;
    if (!modoResponsavelAtivo) {
      modoResponsavelAtivo = true;
      sessaoResponsavelAtual = sessaoPrincipalModoResponsavel();
    }
    focoAntesDoPainelResponsavel = document.activeElement;
    elemento('ingles-modo-responsavel').hidden = false;
    atualizarModoResponsavel();
    elemento('ingles-modo-responsavel-titulo').focus();
  }

  function alternarPainelModoResponsavel() {
    if (elemento('ingles-modo-responsavel').hidden) abrirPainelModoResponsavel();
    else fecharPainelModoResponsavel();
  }

  function restaurarTelaDaSessao() {
    if (estado.atividadeFinalizada) {
      elemento('ingles-painel-atividades').hidden = false;
      renderizarRevisaoAtividades();
      return;
    }
    if (estado.historiaEmExibicao && historiaDaUnidade(unidadeAtual) && atividadesLiberadas()) {
      renderizarHistoria();
      return;
    }
    if (
      estado.atividadeIniciada ||
      estado.questaoAtual > 0 ||
      Object.keys(estado.respostasAtividades).length > 0
    ) {
      elemento('ingles-painel-atividades').hidden = false;
      renderizarQuestaoAtividade();
    }
  }

  function trocarSessaoModoResponsavel(id) {
    var configuracao = configuracaoModoResponsavel(unidadeAtual);
    if (!modoResponsavelAtivo || !configuracao) return;
    var novaSessao = configuracao.sessoes.find(function (sessao) {
      return sessao.id === id;
    });
    if (!novaSessao || (sessaoResponsavelAtual && novaSessao.id === sessaoResponsavelAtual.id)) {
      atualizarModoResponsavel();
      return;
    }

    salvarEstado();
    pararAudioDaAtividade();
    pararAudioDaHistoria(true);
    armazenamento = criarArmazenamento(unidadeAtual, novaSessao.chaveArmazenamento);
    if (window.PronunciaRevisoes) window.PronunciaRevisoes.desativar();
    estado = armazenamento.carregar();
    sessaoResponsavelAtual = novaSessao;
    renderizar();
    restaurarTelaDaSessao();
    elemento('ingles-modo-responsavel').hidden = false;
    atualizarModoResponsavel();
    elemento('ingles-status-modo-responsavel').textContent =
      'Sessão de ' + novaSessao.nome + ' carregada sem copiar dados de outra sessão.';
  }

  function irParaQuestaoModoResponsavel(indice) {
    if (!modoResponsavelAtivo || !sessaoResponsavelAtual) return;
    var atividades = todasAsAtividades(unidadeAtual);
    var destino = Math.trunc(Number(indice));
    if (!Number.isFinite(destino) || destino < 0 || destino >= atividades.length) {
      elemento('ingles-status-modo-responsavel').textContent =
        'Informe uma questão entre 1 e ' + atividades.length + '.';
      return;
    }
    pararAudioDaAtividade();
    pararAudioDaHistoria(true);
    estado.questaoAtual = destino;
    salvarEstado();
    elemento('ingles-story-time').hidden = true;
    elemento('ingles-painel-atividades').hidden = false;
    renderizarQuestaoAtividade();
    atualizarModoResponsavel();
    elemento('ingles-status-modo-responsavel').textContent =
      'Questão ' + (destino + 1) + ' aberta na sessão de ' + sessaoResponsavelAtual.nome + '.';
    elemento('ingles-ouvir-pergunta').focus();
  }

  function encerrarModoResponsavel() {
    if (!modoResponsavelAtivo) return;
    salvarEstado();
    pararAudioDaAtividade();
    pararAudioDaHistoria(true);
    if (window.PronunciaRevisoes) window.PronunciaRevisoes.desativar();
    var dadosPrincipais = dadosDoPerfil(perfilAtual, configuracaoAtual.revisaoId);
    armazenamento = dadosPrincipais.armazenamento;
    estado = armazenamento.carregar();
    modoResponsavelAtivo = false;
    sessaoResponsavelAtual = null;
    focoAntesDoPainelResponsavel = null;
    elemento('ingles-modo-responsavel').hidden = true;
    elemento('ingles-faixa-modo-responsavel').hidden = true;
    renderizar();
    restaurarTelaDaSessao();
    elemento('ingles-titulo-unidade').focus({ preventScroll: true });
  }

  function aoAtalhoModoResponsavel(evento) {
    if (
      !unidadeAtual ||
      elemento('tela-ingles').hidden ||
      !configuracaoModoResponsavel(unidadeAtual)
    ) {
      return;
    }
    var painel = elemento('ingles-modo-responsavel');
    var alvo = evento.target;
    var campoEditavel =
      alvo &&
      (alvo.matches('input, textarea, select') || alvo.isContentEditable) &&
      !painel.contains(alvo);
    if (
      evento.ctrlKey &&
      evento.altKey &&
      !evento.shiftKey &&
      String(evento.key).toLocaleLowerCase('pt-BR') === 'r'
    ) {
      if (campoEditavel) return;
      evento.preventDefault();
      alternarPainelModoResponsavel();
      return;
    }
    if (evento.key === 'Escape' && !painel.hidden) {
      evento.preventDefault();
      fecharPainelModoResponsavel();
    }
  }

  function renderizar() {
    var grupo = grupoAtual();
    elemento('tela-ingles').dataset.unidade = unidadeAtual.id;
    elemento('tela-ingles').classList.toggle(
      'layout-desktop-amplo',
      Boolean(unidadeAtual.layout && unidadeAtual.layout.desktopAmplo)
    );
    elemento('ingles-nome-perfil').textContent = nomeSessaoEmExibicao();
    elemento('ingles-titulo-unidade').textContent = unidadeAtual.subtitulo;
    elemento('ingles-subtitulo-unidade').textContent = unidadeAtual.titulo;
    elemento('ingles-descricao-unidade').textContent =
      unidadeAtual.descricao ||
      'Clique ou pressione Enter em uma palavra ou frase para ouvir em inglês. O ambiente também pode ler as instruções em português.';
    elemento('ingles-imagem-cabecalho').src = imagemIngles(
      unidadeAtual.imagemCabecalho || 'school.svg'
    );
    elemento('ingles-titulo-grupo').textContent = grupo.titulo;
    elemento('ingles-traducao-grupo').textContent = grupo.traducao;
    elemento('ingles-instrucao-grupo').textContent =
      ditadoOculto(unidadeAtual) && estado.ditadoEmExibicao
        ? 'Escolha um item, ouça até o fim, escreva e confira. Rever o estudo é permitido.'
        : grupo.instrucao;
    elemento('ingles-modos-estudo').hidden = !ditadoOculto(unidadeAtual);
    elemento('ingles-estudar').setAttribute('aria-pressed', String(!estado.ditadoEmExibicao));
    elemento('ingles-ditar').setAttribute('aria-pressed', String(Boolean(estado.ditadoEmExibicao)));
    elemento('ingles-repetir').disabled = ditadoOculto(unidadeAtual);
    elemento('ingles-painel-atividades').hidden = true;
    elemento('ingles-story-time').hidden = true;
    renderizarApoioAntesDaQuestao(null);
    atualizarPronuncia(false);
    if (ditadoOculto(unidadeAtual) && estado.ditadoEmExibicao) {
      // Hidden panels from an earlier visit must not leak dictation models into the DOM.
      [
        'ingles-pergunta-atividade',
        'ingles-instrucao-atividade',
        'ingles-pergunta-revisao-pos-resposta',
        'ingles-resposta-revisao-pos-resposta',
        'ingles-feedback-revisao',
        'ingles-story-time-texto-ingles',
        'ingles-story-time-texto-portugues',
        'ingles-story-time-cena-titulo',
        'ingles-story-time-cena-subtitulo',
        'pronuncia-pergunta',
        'pronuncia-resposta',
        'pronuncia-alvo-atual',
      ].forEach(function (id) {
        elemento(id).textContent = '';
      });
      ['ingles-alternativas-atividade', 'ingles-imagens-enunciado', 'ingles-lista-revisao'].forEach(
        function (id) {
          elemento(id).replaceChildren();
        }
      );
      ['ingles-story-time-imagem', 'ingles-imagem-revisao-pos-resposta-img'].forEach(function (id) {
        elemento(id).removeAttribute('src');
        elemento(id).alt = '';
      });
      elemento('ingles-imagem-revisao-mobile').removeAttribute('srcset');
      elemento('ingles-revisao-pos-resposta').hidden = true;
    }
    renderizarGrupos();
    renderizarItens();
    atualizarItemSelecionado();
    atualizarPraticaEscrita();
    atualizarProgresso();
    atualizarVozesNaTela();
    elemento('ingles-status-audio').textContent =
      'Clique ou pressione Enter em uma palavra ou frase abaixo para ouvir em inglês.';
    atualizarModoResponsavel();
    if (estado.historiaEmExibicao && historiaDaUnidade(unidadeAtual) && atividadesLiberadas()) {
      renderizarHistoria();
    }
  }

  function abrir(perfil, revisaoId) {
    if (estado && armazenamento) salvarEstado();
    pararAudioDaAtividade();
    historiaEmReproducao = null;
    modoResponsavelAtivo = false;
    sessaoResponsavelAtual = null;
    focoAntesDoPainelResponsavel = null;
    elemento('ingles-modo-responsavel').hidden = true;
    elemento('ingles-faixa-modo-responsavel').hidden = true;
    carregarPerfil(perfil, revisaoId);
    renderizar();
    controladorApp.mostrarTela('ingles');
    if (unidadeAtual.interacoes && unidadeAtual.interacoes.habilitadas) restaurarTelaDaSessao();
    if (estado.historiaEmExibicao && !elemento('ingles-story-time').hidden) {
      window.requestAnimationFrame(function () {
        elemento('ingles-story-time').scrollIntoView({ block: 'start' });
      });
    }
  }

  function limparProgresso() {
    if (!armazenamento || !unidadeAtual) return false;
    if (!window.confirm('Limpar somente o progresso desta revisão de Inglês?')) return false;
    geracaoAudioLocal += 1;
    window.AudioRevisoes.parar({ silencioso: true, origem: 'ingles' });
    historiaEmReproducao = null;
    armazenamento.remover();
    estado = estadoInicial(unidadeAtual);
    renderizar();
    if (!sessaoAuxiliarAtiva()) {
      document.dispatchEvent(
        new CustomEvent('revisaoprogressoalterado', {
          detail: { revisaoId: configuracaoAtual.revisaoId },
        })
      );
    }
    return true;
  }

  function registrarEventos() {
    elemento('ingles-estudar').addEventListener('click', function () {
      mudarModoDitado(false);
    });
    elemento('ingles-ditar').addEventListener('click', function () {
      mudarModoDitado(true);
    });
    elemento('ingles-editar-respostas').addEventListener('click', function () {
      var questao = questaoAtual();
      if (!interacaoAtiva(questao)) return;
      pararAudioDaAtividade();
      delete estado.conferenciasAtividades[questao.id];
      delete estado.revisoesPosRespostaConcluidas[questao.id];
      estado.atividadeFinalizada = false;
      salvarEstado();
      renderizarQuestaoAtividade();
      elemento('ingles-pergunta-atividade').focus();
    });
    elemento('ingles-ouvir-instrucao').addEventListener('click', ouvirInstrucao);
    elemento('ingles-ouvir-normal').addEventListener('click', function () {
      ouvirIngles(false);
    });
    elemento('ingles-ouvir-devagar').addEventListener('click', function () {
      ouvirIngles(true);
    });
    elemento('ingles-repetir').addEventListener('click', function () {
      if (!window.AudioRevisoes.repetir()) return;
      elemento('ingles-status-audio').textContent = 'Repetindo o último áudio.';
    });
    elemento('ingles-parar').addEventListener('click', function () {
      geracaoAudioLocal += 1;
      window.AudioRevisoes.parar({ origem: 'ingles' });
      elemento('ingles-status-audio').textContent = 'Áudio interrompido.';
      if (!elemento('ingles-painel-atividades').hidden && perguntaAtualBloqueadaPorAudio()) {
        elemento('ingles-status-atividade').textContent = mensagemDeBloqueioDaPergunta();
      }
    });
    elemento('ingles-pratica-escrita').addEventListener('submit', conferirEscrita);
    elemento('ingles-campo-escrita').addEventListener('input', aoDigitarEscrita);
    elemento('ingles-iniciar-atividades').addEventListener('click', abrirAtividades);
    elemento('ingles-story-time-fechar').addEventListener('click', restaurarDepoisDaHistoria);
    elemento('ingles-story-time-ouvir').addEventListener('click', ouvirCenaDaHistoria);
    elemento('ingles-story-time-repetir').addEventListener('click', ouvirCenaDaHistoria);
    elemento('ingles-story-time-parar').addEventListener('click', pararCenaDaHistoria);
    elemento('ingles-story-time-anterior').addEventListener('click', function () {
      mudarCenaDaHistoria(-1);
    });
    elemento('ingles-story-time-proxima').addEventListener('click', avancarHistoria);
    elemento('ingles-rever-historia').addEventListener('click', function () {
      abrirHistoria('questao');
    });
    elemento('ingles-ouvir-pergunta').addEventListener('click', ouvirPerguntaAtual);
    elemento('ingles-ouvir-revisao').addEventListener('click', ouvirRevisaoPosResposta);
    elemento('ingles-conferir-atividade').addEventListener('click', conferirRespostaAtividade);
    elemento('ingles-atividade-anterior').addEventListener('click', irParaQuestaoAnterior);
    elemento('ingles-atividade-proxima').addEventListener(
      'click',
      continuarDepoisDaRevisaoPosResposta
    );
    elemento('ingles-refazer-atividades').addEventListener('click', refazerAtividades);
    elemento('ingles-voltar-vocabulario').addEventListener('click', voltarAoVocabulario);
    elemento('ingles-modo-responsavel-fechar').addEventListener(
      'click',
      fecharPainelModoResponsavel
    );
    elemento('ingles-modo-responsavel-sessao').addEventListener('change', function (evento) {
      trocarSessaoModoResponsavel(evento.target.value);
    });
    elemento('ingles-modo-responsavel-ir').addEventListener('submit', function (evento) {
      evento.preventDefault();
      irParaQuestaoModoResponsavel(Number(elemento('ingles-modo-responsavel-questao').value) - 1);
    });
    elemento('ingles-modo-responsavel-anterior').addEventListener('click', function () {
      irParaQuestaoModoResponsavel(estado.questaoAtual - 1);
    });
    elemento('ingles-modo-responsavel-proxima').addEventListener('click', function () {
      irParaQuestaoModoResponsavel(estado.questaoAtual + 1);
    });
    elemento('ingles-modo-responsavel-encerrar').addEventListener('click', encerrarModoResponsavel);
    document.addEventListener('keydown', aoAtalhoModoResponsavel);
    document.addEventListener('audioestadoalterado', aoEstadoGlobalDoAudio);
  }

  function inicializar(configuracao) {
    if (inicializado) return;
    controladorApp = configuracao;
    registrarEventos();
    inicializado = true;
  }

  function resumoDoEstado(estadoDoPerfil, unidade) {
    if (!estadoDoPerfil || !unidade) return null;
    var totalAudios = todosOsItens(unidade).length;
    var totalAtividades = todasAsAtividades(unidade).length;
    var resumo = estadoDoPerfil.itensOuvidos.length + '/' + totalAudios + ' áudios';
    if (praticaEscritaAtiva(unidade)) {
      resumo +=
        ' · ' + quantidadeEscritasCorretas(estadoDoPerfil) + '/' + totalAudios + ' escritas';
      if (
        praticaEscritaObrigatoria(unidade) &&
        estadoDoPerfil.itensOuvidos.length === totalAudios &&
        quantidadeEscritasCorretas(estadoDoPerfil) === totalAudios
      ) {
        if (historiaDaUnidade(unidade) && !estadoDoPerfil.historiaConcluida) {
          resumo += ' · Story Time pendente';
        } else {
          resumo +=
            ' · ' +
            Object.keys(estadoDoPerfil.respostasAtividades).length +
            '/' +
            totalAtividades +
            ' atividades';
        }
      }
      return resumo;
    }
    if (estadoDoPerfil.itensOuvidos.length === totalAudios) {
      resumo +=
        ' · ' +
        Object.keys(estadoDoPerfil.respostasAtividades).length +
        '/' +
        totalAtividades +
        ' atividades';
    }
    return resumo;
  }

  window.InglesRevisoes = {
    inicializar: inicializar,
    abrir: abrir,
    limparProgresso: limparProgresso,
    pararAudio: function () {
      geracaoAudioLocal += 1;
      revisaoPosRespostaEmReproducao = null;
      historiaEmReproducao = null;
      window.AudioRevisoes.parar({ silencioso: true, origem: 'ingles' });
      if (window.PronunciaRevisoes) window.PronunciaRevisoes.desativar();
    },
    obterEstado: function (perfil, revisaoId) {
      var usarSessaoAtiva = arguments.length === 0;
      var perfilDesejado = perfil || perfilAtual;
      var revisaoDesejada =
        revisaoId || (!perfil && configuracaoAtual && configuracaoAtual.revisaoId);
      var atual = obterEstadoDoPerfil(perfilDesejado, revisaoDesejada, usarSessaoAtiva);
      return atual ? JSON.parse(JSON.stringify(atual)) : null;
    },
    obterSituacao: function (perfil, revisaoId) {
      return situacaoDoEstado(
        obterEstadoDoPerfil(perfil || perfilAtual, revisaoId, arguments.length === 0)
      );
    },
    obterResumo: function (perfil, revisaoId) {
      var usarSessaoAtiva = arguments.length === 0;
      var perfilDesejado = perfil || perfilAtual;
      var revisaoDesejada =
        revisaoId || (!perfil && configuracaoAtual && configuracaoAtual.revisaoId);
      var dados = dadosDoPerfil(perfilDesejado, revisaoDesejada);
      var estadoDoPerfil = obterEstadoDoPerfil(perfilDesejado, revisaoDesejada, usarSessaoAtiva);
      return dados ? resumoDoEstado(estadoDoPerfil, dados.unidade) : null;
    },
    obterUnidade: function () {
      return unidadeAtual ? JSON.parse(JSON.stringify(unidadeAtual)) : null;
    },
  };
})();
