(function () {
  'use strict';

  const pasta = '../assets/gramatica-aventuras-dezembro/';
  const blocos = [
    [5, 'Interpretação e Gramática'],
    [8, 'Sinônimos'],
    [11, 'Antônimos'],
    [14, 'Substantivo comum'],
    [16, 'Substantivo próprio'],
    [19, 'Masculino e feminino'],
    [22, 'Singular e plural'],
    [25, 'Substantivos coletivos'],
    [28, 'Adjetivos'],
    [30, 'Ditado'],
  ];
  function apoio(leituraTitulo, leitura, imagem, descricaoIlustracao) {
    return {
      leituraTitulo,
      leitura,
      ...(imagem && { ilustracaoLeitura: pasta + imagem + '.svg', descricaoIlustracao }),
    };
  }
  function figura(nome, imagemAlt) {
    return { imagem: pasta + nome + '.svg', imagemAlt };
  }
  function opcao(pergunta, respostas, opcoes, extras) {
    return { pergunta, respostas: [respostas], opcoes, ...extras };
  }
  function escolher(pergunta, resposta, ...distratores) {
    // O mesmo banco fica em posição estável. Entre bancos, varie a posição da resposta.
    const deslocamento = Array.from(pergunta).reduce(
      (soma, letra) => soma + letra.codePointAt(0),
      0
    );
    const opcoes = [...distratores];
    opcoes.splice(deslocamento % (distratores.length + 1), 0, resposta);
    return opcao(pergunta, resposta, opcoes);
  }
  function campo(pergunta, resposta, extras) {
    return { pergunta, respostas: [resposta], ...extras };
  }
  function selecao(pergunta, respostas, opcoes) {
    return { tipo: 'selecao', pergunta, opcoes, respostas };
  }
  function ordem(pergunta, respostas, cartoes) {
    return { tipo: 'ordenacao', pergunta, respostas, cartoes, rotuloOrdem: 'Sua sequência' };
  }
  function questao(n, titulo, instrucao, itens, dica, extras) {
    return {
      id: 'aventuras-q' + n,
      bloco: blocos.find(([fim]) => n <= fim)[1],
      titulo: n + '. ' + titulo,
      instrucao,
      tipo: itens.some((item) => item.tipo) ? 'misto' : itens[0].opcoes ? 'opcoes' : 'campos',
      itens,
      dica,
      sucesso: 'Muito bem! Você concluiu esta questão.',
      opcoesReversiveis: true,
      ...extras,
    };
  }
  const grafia = { acentuacaoObrigatoria: true };
  const nomeProprio = { ...grafia, maiusculasObrigatorias: true };
  const classe = ['Comum', 'Próprio'];
  const genero = ['Feminino', 'Masculino'];
  const numero = ['Plural', 'Singular'];
  const tipos = [
    'Adjetivo',
    'Substantivo próprio',
    'Substantivo coletivo',
    'Substantivo comum não coletivo',
  ];

  const tituloA = 'A surpresa no jardim';
  const tituloB = 'Sementes viajantes';
  const jardim = [
    'Na manhã de sábado, Clara foi ao jardim da avó Teresa para ajudá-la a cuidar das plantas. Levou uma pequena cesta, um regador e um par de luvas.',
    'Enquanto regava as flores, Clara encontrou um passarinho perto de um vaso. Ele ainda não conseguia voar bem. A menina chamou a avó, que pediu que ela mantivesse distância e observasse o animal com cuidado.',
    'Pouco depois, a mãe do passarinho apareceu. Clara ficou contente ao perceber que o filhote não estava sozinho. As duas continuaram cuidando do jardim, deixando os pássaros tranquilos.',
  ].join('\n\n');
  const sementes = [
    'Você sabia que algumas sementes conseguem viajar com a ajuda do vento? Certas plantas produzem sementes leves, que podem ser carregadas pelo ar para lugares distantes.',
    'Outras sementes são transportadas por animais. Um bando de pássaros, por exemplo, pode comer frutos e espalhar sementes pelo caminho.',
    'Quando encontram condições adequadas, como água e temperatura favorável, muitas delas podem germinar e dar origem a novas plantas.',
  ].join('\n\n');
  const apoioA = apoio(
    tituloA,
    jardim,
    'jardim',
    'Uma menina com um regador e uma mulher mais velha veem dois pássaros perto de um vaso. Há uma cesta no jardim.'
  );
  const apoioB = apoio(
    tituloB,
    sementes,
    'sementes',
    'O vento leva sementes. Pássaros voam perto de uma árvore com frutos. Um broto sai da terra.'
  );
  const trechoDistantes = 'As sementes podem ser carregadas pelo ar para lugares distantes.';
  const sinonimos = ['saltar', 'terminar', 'bonito', 'alegre', 'encontrar', 'barulho'];
  const contrarios = ['raso', 'medroso', 'escuro', 'barato', 'fraco', 'curto'];

  const questoes = [
    questao(
      1,
      'Investigando a história e os substantivos',
      'Interpretar é entender o que o texto conta e usar pistas quando a resposta não está escrita diretamente. Observe o título, as pessoas, os lugares, a ordem dos fatos e o sentido das palavras.',
      [
        escolher('Quem acompanhava Clara no jardim?', 'sua avó', 'sua professora', 'sua irmã'),
        escolher('Como se chamava a avó?', 'Teresa', 'Helena', 'Laura'),
        escolher(
          'Quando aconteceu a história?',
          'na manhã de sábado',
          'na noite de domingo',
          'na tarde de segunda-feira'
        ),
        escolher(
          'Por que Clara foi ao jardim?',
          'ajudar a cuidar das plantas',
          'procurar um brinquedo',
          'colher frutas para vender'
        ),
        selecao(
          'Marque os dois substantivos próprios do texto.',
          ['Clara', 'Teresa'],
          ['Clara', 'jardim', 'Teresa', 'avó', 'cesta']
        ),
        selecao(
          'Marque todos os substantivos comuns da lista.',
          ['regador', 'vaso', 'jardim'],
          ['regador', 'Clara', 'vaso', 'Teresa', 'jardim']
        ),
        opcao('Em “a avó Teresa”, avó é um substantivo…', 'Comum', classe),
        opcao('Na mesma expressão, Teresa é um substantivo…', 'Próprio', classe),
      ],
      'Releia o começo da história. Compare nomes gerais e nomes de alguém em particular.',
      {
        ...apoioA,
        sucesso:
          'Substantivos comuns dão nomes gerais. Substantivos próprios identificam alguém ou um lugar em particular.',
      }
    ),
    questao(
      2,
      'Organizando os acontecimentos e descobrindo características',
      'Acompanhe a ordem da história. Depois, observe as palavras que descrevem a cesta.',
      [
        ordem(
          'Organize os acontecimentos.',
          [
            'Clara chegou ao jardim.',
            'A menina encontrou um passarinho.',
            'Clara chamou a avó.',
            'A mãe do passarinho apareceu.',
          ],
          [
            'A mãe do passarinho apareceu.',
            'Clara chegou ao jardim.',
            'A menina encontrou um passarinho.',
            'Clara chamou a avó.',
          ]
        ),
        escolher(
          'Quantos parágrafos há na história? O título fica fora da contagem.',
          '3',
          '2',
          '4',
          '5'
        ),
        escolher(
          '“Levou uma pequena cesta, um regador e um par de luvas.” Qual palavra indica uma característica da cesta?',
          'pequena',
          'levou',
          'regador',
          'luvas'
        ),
        escolher('A palavra pequena é…', 'adjetivo', 'substantivo comum', 'substantivo próprio'),
        escolher('Qual substantivo esse adjetivo caracteriza?', 'cesta', 'regador', 'luvas'),
        escolher('Qual é o antônimo de pequena nesse trecho?', 'grande', 'bonita', 'leve', 'nova'),
        escolher(
          'Como fica “uma pequena cesta” no plural?',
          'umas pequenas cestas',
          'uma pequenas cestas',
          'umas pequena cestas',
          'umas pequenas cesta'
        ),
      ],
      'Releia um parágrafo de cada vez. Na última resposta, confira o artigo, o adjetivo e o substantivo.',
      apoioA
    ),
    questao(
      3,
      'Compreendendo sentimentos, sinônimos e coletivos',
      'Use as pistas do texto. Nos dois últimos itens, aplique o que sabe a grupos de animais e de flores.',
      [
        escolher(
          'Por que Clara ficou contente no final?',
          'Porque percebeu que o filhote não estava sozinho.',
          'Porque encontrou um brinquedo.',
          'Porque levou o passarinho para casa.'
        ),
        escolher(
          'Qual atitude demonstra cuidado com o animal?',
          'Manter distância e observá-lo com cuidado.',
          'Colocá-lo dentro da cesta.',
          'Tentar fazê-lo voar.'
        ),
        escolher(
          'Em “Ele ainda não conseguia voar bem”, Ele se refere a quem?',
          'ao passarinho',
          'ao regador',
          'ao vaso'
        ),
        escolher(
          'Qual ensinamento podemos retirar da história?',
          'Devemos respeitar e cuidar dos animais.',
          'Devemos guardar todos os pássaros em gaiolas.',
          'Os jardins não precisam de cuidados.'
        ),
        escolher(
          '“Clara ficou contente ao perceber que o filhote não estava sozinho.” Qual é o sinônimo de contente?',
          'alegre',
          'cansada',
          'preocupada',
          'assustada'
        ),
        escolher('Qual é o antônimo de contente?', 'triste', 'feliz', 'satisfeita', 'animada'),
        escolher(
          'Que palavra do trecho diz como Clara estava se sentindo?',
          'contente',
          'filhote',
          'perceber'
        ),
        escolher(
          'Como classificamos a palavra que expressa esse sentimento no trecho?',
          'adjetivo',
          'substantivo comum',
          'substantivo próprio'
        ),
        escolher(
          'Como podemos chamar um grupo de pássaros voando juntos?',
          'bando',
          'cardume',
          'matilha',
          'rebanho'
        ),
        escolher(
          'Qual coletivo nomeia flores reunidas em um buquê?',
          'ramalhete',
          'alcateia',
          'enxame',
          'ninhada'
        ),
      ],
      'Procure no terceiro parágrafo como Clara se sentiu. Nos últimos itens, pense no tipo de grupo.',
      {
        ...apoioA,
        sucesso:
          'Pássaros e flores são plurais. Bando e ramalhete são coletivos. Os exemplos de grupos ampliam a leitura.',
      }
    ),
    questao(
      4,
      'Compreendendo a natureza e a Gramática',
      'Descubra como as sementes viajam. Depois observe as palavras usadas para explicar a viagem.',
      [
        escolher(
          'Qual é o assunto principal do texto?',
          'Como algumas sementes chegam a outros lugares.',
          'Como os pássaros constroem seus ninhos.',
          'Como fazer brinquedos de madeira.'
        ),
        escolher('O que pode transportar as sementes leves?', 'vento', 'pedras', 'areia parada'),
        escolher(
          'Além do vento, quem também pode transportar sementes?',
          'animais',
          'livros',
          'nuvens desenhadas'
        ),
        escolher(
          'O que pode acontecer em condições adequadas?',
          'Germinar e dar origem a uma nova planta.',
          'Transformar-se em uma pedra.',
          'Começar a voar sozinha.'
        ),
        escolher(
          '“Certas plantas produzem sementes leves.” Qual palavra caracteriza as sementes?',
          'leves',
          'certas',
          'produzem',
          'sementes'
        ),
        escolher('Qual é o antônimo de leves?', 'pesadas', 'pequenas', 'bonitas', 'coloridas'),
        selecao(
          'Marque todos os substantivos comuns da lista.',
          ['sementes', 'vento', 'animais'],
          ['sementes', 'vento', 'leves', 'animais', 'distantes']
        ),
        escolher('Em “Um bando de pássaros”, qual é o coletivo?', 'bando', 'um', 'de', 'pássaros'),
        opcao('Bando está em que número?', 'Singular', numero),
        opcao('Pássaros está em que número?', 'Plural', numero),
      ],
      'Localize o trecho em que o texto explica cada viagem. Observe também se a palavra indica um ou mais elementos.',
      {
        ...apoioB,
        sucesso:
          'Bando está no singular. Um coletivo pode nomear um grupo mesmo quando aparece no singular.',
      }
    ),
    questao(
      5,
      'Comparando textos e investigando as palavras',
      'Consulte os dois textos e compare suas finalidades. O último item traz uma situação nova.',
      [
        opcao('Qual texto conta uma história com personagens?', tituloA, [tituloB, tituloA]),
        opcao('Qual texto explica algo sobre a natureza?', tituloB, [tituloB, tituloA]),
        escolher(
          'Qual é a finalidade principal do texto B?',
          'informar e explicar',
          'ensinar uma receita',
          'convidar para uma festa'
        ),
        escolher(
          'No texto B, o que significa germinar?',
          'Começar a se desenvolver a partir de uma semente.',
          'Secar completamente.',
          'Voar com o vento.'
        ),
        escolher(
          trechoDistantes + ' Qual palavra pode substituir distantes?',
          'afastados',
          'próximos',
          'pequenos',
          'estreitos'
        ),
        escolher('Qual é o antônimo de distantes?', 'próximos', 'afastados', 'longínquos'),
        escolher(
          'Clara e Teresa são substantivos de qual tipo?',
          'substantivos próprios',
          'substantivos comuns',
          'adjetivos'
        ),
        opcao('Em “pássaros tranquilos”, qual é o substantivo?', 'pássaros', [
          'tranquilos',
          'pássaros',
        ]),
        opcao('Em “pássaros tranquilos”, qual é o adjetivo?', 'tranquilos', [
          'tranquilos',
          'pássaros',
        ]),
        ...[
          ['Clara', tipos[1]],
          ['Teresa', tipos[1]],
          ['jardim', tipos[3]],
          ['sementes', tipos[3]],
          ['contente', tipos[0]],
          ['leves', tipos[0]],
          ['bando', tipos[2]],
        ].map(([palavra, tipo]) => opcao('Classifique “' + palavra + '”.', tipo, tipos)),
        escolher(
          'Em outra situação, você vê vários peixes em um lago. Que coletivo indica o grupo?',
          'cardume',
          'enxame',
          'matilha',
          'ramalhete'
        ),
      ],
      'Veja se cada texto narra ou explica. Para classificar, pergunte se a palavra nomeia ou caracteriza.',
      {
        ...apoio(
          'Textos A e B para consulta',
          'Texto A · ' + tituloA + '\n\n' + jardim + '\n\nTexto B · ' + tituloB + '\n\n' + sementes
        ),
        sucesso:
          'Coletivos também são substantivos comuns. Aqui foram separados em uma categoria para você reconhecer os nomes de grupos.',
      }
    ),
    questao(
      6,
      'Encontre os sinônimos',
      'Sinônimos têm sentidos iguais ou parecidos em determinado contexto. Uma palavra pode ter outro sinônimo em outra frase.',
      [
        ...[
          ['Belo', 'bonito'],
          ['Ruído', 'barulho'],
          ['Acabar', 'terminar'],
          ['Achar', 'encontrar'],
          ['Pular', 'saltar'],
          ['Contente', 'alegre'],
        ].map(([palavra, resposta]) => opcao(palavra, resposta, sinonimos)),
        escolher(
          'Em “Clara ficou contente”, qual palavra mantém o sentido?',
          'alegre',
          'cansada',
          'assustada'
        ),
      ],
      'Leia cada par em voz baixa e pense se as palavras dão uma ideia parecida.',
      apoioA
    ),
    questao(
      7,
      'Troque a palavra sem mudar o sentido',
      'Escreva uma palavra do banco para substituir o trecho entre aspas.',
      [
        campo('O bolo estava “gostoso”.', 'delicioso'),
        campo('A tartaruga caminhava “lentamente”.', 'devagar'),
        campo('O caminho era “comprido”.', 'longo'),
        campo('O cavalo era “rápido”.', 'veloz'),
        campo('O menino estava “calmo”.', 'tranquilo'),
      ],
      'Releia a frase com a palavra escolhida e veja se o sentido se mantém.',
      apoio('Banco de palavras', 'veloz · tranquilo · longo · delicioso · devagar')
    ),
    questao(
      8,
      'Investigando o dicionário',
      'Use o verbete para escolher o sentido que cabe em cada frase.',
      [
        escolher('O time conseguiu ganhar o campeonato.', 'vencer', 'receber', 'sair'),
        escolher('Júlia vai ganhar um presente.', 'receber', 'vencer', 'cortar'),
        escolher('O ônibus vai partir às oito horas.', 'sair', 'cortar', 'receber'),
        escolher('Vou partir o pão em dois pedaços.', 'cortar', 'sair', 'vencer'),
      ],
      'Leia a frase inteira. Veja o que a pessoa ou o veículo faz nela.',
      {
        ...apoio(
          'Minidicionário',
          'Ganhar: receber algo ou vencer uma competição.\nPartir: sair de um lugar ou dividir algo.'
        ),
        sucesso: 'O sentido da frase inteira ajuda a escolher o sinônimo.',
      }
    ),
    questao(
      9,
      'O mundo dos contrários',
      'Antônimos dão ideias contrárias. Associe as palavras e use as últimas opções para completar as frases.',
      [
        ...[
          ['Forte', 'fraco'],
          ['Fundo', 'raso'],
          ['Comprido', 'curto'],
          ['Claro', 'escuro'],
          ['Caro', 'barato'],
          ['Corajoso', 'medroso'],
        ].map(([palavra, resposta]) => opcao(palavra, resposta, contrarios)),
        escolher('O copo não está cheio. Está…', 'vazio', 'fria', 'desorganizado'),
        escolher('A água não está quente. Está…', 'fria', 'vazio', 'desorganizado'),
        escolher('O quarto não está organizado. Está…', 'desorganizado', 'vazio', 'fria'),
      ],
      'Compare as duas ideias antes de marcar. Leia as frases completas.',
      apoio(
        'Observe os contrastes',
        'As três cenas representam os contrastes das frases finais.',
        'contrarios',
        'Dois copos com quantidades diferentes de água. Água com vapor e água com gelo. Dois quartos com os objetos em posições diferentes.'
      )
    ),
    questao(
      10,
      'Sinônimos ou antônimos?',
      'Classifique os pares de acordo com o sentido.',
      [
        ...[
          ['Bonito — belo', 'Sinônimos'],
          ['Entrar — sair', 'Antônimos'],
          ['Começar — iniciar', 'Sinônimos'],
          ['Limpo — sujo', 'Antônimos'],
          ['Rápido — veloz', 'Sinônimos'],
          ['Calmo — nervoso', 'Antônimos'],
          ['Contente — alegre', 'Sinônimos'],
          ['Alto — baixo', 'Antônimos'],
        ].map(([par, resposta]) =>
          escolher(par, resposta, resposta === 'Sinônimos' ? 'Antônimos' : 'Sinônimos')
        ),
      ],
      'Decida se uma palavra repete uma ideia parecida ou dá uma ideia contrária.'
    ),
    questao(
      11,
      'Antônimos com IM e IN',
      'Forme os antônimos. Depois complete as frases com a forma que combina.',
      [
        campo('Justo', 'injusto'),
        campo('Correto', 'incorreto'),
        campo('Completo', 'incompleto'),
        campo('Puro', 'impuro'),
        campo('Paciente', 'impaciente'),
        campo('Batível', 'imbatível', grafia),
        campo('Faltam peças no quebra-cabeça. Ele está…', 'incompleto'),
        campo('A resposta não está correta. Está…', 'incorreta'),
        campo('O ar contém muita poluição. Está…', 'impuro'),
      ],
      'Observe a primeira letra de cada palavra e releia as três frases para conferir a concordância.',
      {
        ...apoio(
          'Um começo que muda o sentido',
          'Algumas palavras formam antônimos com IM ou IN. Nessa formação, usamos IM antes de P ou B. Observe: possível → impossível, feliz → infeliz. Batível é quem ou o que pode ser vencido.'
        ),
        sucesso: 'Resposta é uma palavra feminina. Por isso dizemos “a resposta está incorreta”.',
      }
    ),
    questao(
      12,
      'Descubra os substantivos da cena',
      'Um substantivo comum dá um nome geral a pessoas, animais, objetos, lugares ou sentimentos. Use o banco para nomear as figuras do parque.',
      [
        campo('1. Qual é a figura?', 'árvore'),
        campo('2. Qual é a figura?', 'bicicleta'),
        campo('3. Qual é a figura?', 'banco'),
        campo('4. Qual é a figura?', 'fonte de água'),
        campo('5. Qual é a figura?', 'mochila'),
        campo('6. Qual é a figura?', 'bola'),
        campo(
          'As palavras do banco são substantivos comuns ou próprios? Escreva comuns ou próprios.',
          'comuns'
        ),
      ],
      'Siga a linha de cada número até a figura e confira a palavra no banco.',
      apoio(
        'Parque numerado',
        'Banco: bola · fonte de água · árvore · mochila · banco · bicicleta.',
        'parque',
        '1: copa e tronco. 2: duas rodas com pedais. 3: assento comprido. 4: jatos de água numa bacia. 5: bolsa de costas. 6: objeto redondo de jogo.'
      )
    ),
    questao(
      13,
      'Substantivos escondidos',
      'Encontre uma palavra dentro de cada palavra maior. As letras ficam na mesma ordem e juntas.',
      [
        campo('Girassol', 'sol'),
        campo('Carrapato', 'pato'),
        campo('Soldado', 'dado'),
        campo('Repolho', 'olho'),
      ],
      'Leia devagar e procure uma palavra completa, sem pular letras.',
      {
        ...apoio('Banco de palavras', 'pato · olho · sol · dado'),
        sucesso:
          'Você encontrou sol, pato, dado e olho. Veja as quatro figuras na próxima questão.',
      }
    ),
    questao(
      14,
      'O código das letras',
      'As figuras mostram as descobertas da questão anterior e as palavras do novo código. Retire uma letra de cada palavra na posição pedida.',
      [
        campo('3ª letra de SAPO', 'P'),
        campo('2ª letra de BOLO', 'O'),
        campo('3ª letra de JANELA', 'N'),
        campo('1ª letra de TATU', 'T'),
        campo('2ª letra de PENTE', 'E'),
        campo('A. Qual palavra as letras formam?', 'ponte'),
        campo('B. A menina atravessou a ______ para chegar ao parque.', 'ponte'),
        campo(
          'C. Qual outro substantivo comum? Escolha entre parque, atravessou e chegar.',
          'parque'
        ),
      ],
      'Conte as letras da esquerda para a direita, começando pelo número um.',
      apoio(
        'Pistas para o código',
        'Leia as cinco palavras na ordem dos campos. A figura da palavra final é uma descoberta sua.',
        'codigo',
        'No alto, sol, pato, dado e olho. Abaixo, sapo, bolo, janela, tatu e pente, nessa ordem.'
      )
    ),
    questao(
      15,
      'Comum ou próprio?',
      'Classifique pelo sentido. Uma palavra comum também começa com maiúscula quando abre uma frase.',
      [
        ...[
          ['Clara', 'Próprio'],
          ['cachorro', 'Comum'],
          ['Pipoca', 'Próprio'],
          ['Recife', 'Próprio'],
        ].map(([palavra, resposta]) => opcao(palavra, resposta, classe)),
        escolher(
          '“Cachorro é um animal doméstico.” Cachorro é próprio por começar com maiúscula?',
          'Não. É comum e inicia a frase.',
          'Sim. Toda maiúscula indica um nome próprio.'
        ),
        opcao('“Rosa ganhou uma flor.” Classifique Rosa.', 'Próprio', classe),
        opcao('“Clara encontrou uma rosa no jardim.” Classifique rosa.', 'Comum', classe),
      ],
      'Veja se a palavra identifica alguém ou nomeia qualquer ser ou coisa de um mesmo tipo.',
      apoio('Leia a frase', 'Clara levou o cachorro Pipoca para passear no Recife.')
    ),
  ];
  const catalogoDeColetivos = {
    titulo: 'Estude os 17 coletivos antes de avançar',
    texto:
      'Peixes indica mais de um peixe. Cardume nomeia um grupo de peixes, mesmo quando a palavra cardume está no singular.',
    cartoes: [
      ['Banda', 'Músicos', 'banda'],
      ['Criançada', 'Crianças', 'criancada-estudo'],
      ['Pessoal', 'Pessoas', 'pessoal-estudo'],
      ['Batalhão', 'Soldados', 'batalhao-estudo'],
      ['Bando', 'Pássaros, entre outros grupos', 'bando-estudo'],
      ['Ramalhete', 'Flores', 'ramalhete'],
      ['Matilha', 'Cães', 'caes'],
      ['Alcateia', 'Lobos', 'lobos'],
      ['Boiada', 'Bois', 'bois'],
      ['Manada', 'Cavalos, entre outros animais', 'cavalos'],
      ['Cardume', 'Peixes', 'peixes'],
      ['Rebanho', 'Ovelhas, entre outros animais', 'ovelhas'],
      ['Ninhada', 'Filhotes nascidos de uma só vez', 'ninhada'],
      ['Enxame', 'Abelhas', 'abelhas'],
      ['Cacho', 'Uvas, entre outros frutos', 'cacho'],
      ['Álbum', 'Fotografias ou figurinhas reunidas', 'album'],
      ['Time', 'Jogadores', 'time'],
    ].map(([titulo, descricao, arquivo]) => ({ titulo, descricao, ...figura(arquivo, '') })),
  };
  questoes.push(
    questao(
      16,
      'Nomes de pessoas e lugares',
      'Reescreva os nomes específicos com maiúsculas. Depois, escreva os nomes gerais que combinam.',
      [
        campo('sofia martins', 'Sofia Martins', nomeProprio),
        campo('escola horizonte', 'Escola Horizonte', nomeProprio),
        campo('recife', 'Recife', nomeProprio),
        campo('pernambuco', 'Pernambuco', nomeProprio),
        campo('brasil', 'Brasil', nomeProprio),
        campo('Recife →', 'cidade'),
        campo('Pernambuco →', 'estado'),
        campo('Brasil →', 'país', grafia),
        campo('Escola Horizonte →', 'escola'),
        campo('Digite a letra escolhida: A, B ou C.', 'A'),
      ],
      'Confira as iniciais e veja se cada nome é geral ou identifica alguém ou algum lugar.'
    ),
    questao(
      17,
      'Transformações de gênero',
      'Nas quatro primeiras expressões, passe para o feminino. Nas outras, passe para o masculino. Escreva o artigo e o substantivo.',
      [
        campo('O noivo →', 'a noiva'),
        campo('O primo →', 'a prima'),
        campo('Um cantor →', 'uma cantora'),
        campo('O diretor →', 'a diretora'),
        campo('A aluna →', 'o aluno'),
        campo('Uma vizinha →', 'um vizinho'),
        campo('A jogadora →', 'o jogador'),
        campo('Uma pintora →', 'um pintor'),
      ],
      'Mude o artigo e ajuste o final da palavra quando for preciso.',
      apoio(
        'Artigos e gênero',
        'O e um acompanham nomes masculinos. A e uma acompanham nomes femininos. Menino vira menina; professor vira professora. Objetos também têm gênero gramatical, como em o lápis e a régua.',
        'genero',
        'Uma pessoa ensinando, duas crianças e material escolar.'
      )
    ),
    questao(
      18,
      'Pares que mudam bastante',
      'Associe os pares escrevendo uma palavra do banco. No final, faça três transformações.',
      [
        campo('Cavalo →', 'égua', grafia),
        campo('Bode →', 'cabra'),
        campo('Cão →', 'cadela'),
        campo('Rei →', 'rainha'),
        campo('Príncipe →', 'princesa'),
        campo('Boi →', 'vaca'),
        campo('Homem →', 'mulher'),
        campo('Pai →', 'mãe', grafia),
        campo('Feminino de príncipe', 'princesa'),
        campo('Masculino de vaca', 'boi'),
        campo('Feminino de rei', 'rainha'),
      ],
      'Alguns pares mudam mais do que a última letra. Confira no banco.'
    ),
    questao(
      19,
      'O gênero das palavras e o dicionário',
      'Classifique, escolha os artigos e procure a forma de entrada usada neste minidicionário.',
      [
        ...[
          ['Relógio', 'Masculino'],
          ['Vento', 'Masculino'],
          ['Caderno', 'Masculino'],
          ['Árvore', 'Feminino'],
          ['Mochila', 'Feminino'],
          ['Chuva', 'Feminino'],
        ].map(([palavra, resposta]) => opcao(palavra, resposta, genero)),
        escolher('___ relógio · artigo definido', 'o', 'um', 'a'),
        escolher('___ árvore · artigo indefinido', 'uma', 'a', 'um'),
        escolher('___ chuva · artigo definido', 'a', 'uma', 'o'),
        escolher('___ caderno · artigo indefinido', 'um', 'o', 'uma'),
        escolher(
          'Para encontrar o significado de professora, qual palavra você deve procurar?',
          'professor',
          'professoras',
          'professora'
        ),
        escolher(
          'Para encontrar o significado de faxineira, qual palavra você deve procurar?',
          'faxineiro',
          'faxineira',
          'faxineiros'
        ),
        escolher(
          'Para encontrar o significado de jogadora, qual palavra você deve procurar?',
          'jogador',
          'jogadores',
          'jogadora'
        ),
      ],
      'Use o artigo que combina com o substantivo. No minidicionário, procure a forma indicada.'
    ),
    questao(
      20,
      'Observe as quantidades e escolha os artigos',
      'Observe A, B, C e D. Complete cada expressão e classifique os substantivos.',
      [
        escolher(
          'A. Qual expressão com artigo definido combina com o quadro?',
          'o cachorro',
          'os cachorros',
          'os cachorro'
        ),
        escolher(
          'B. Qual expressão com artigo definido combina com o quadro?',
          'os cachorros',
          'o cachorro',
          'as cachorros'
        ),
        escolher(
          'C. Qual expressão com artigo definido combina com o quadro?',
          'a flor',
          'as flores',
          'o flor'
        ),
        escolher(
          'D. Qual expressão com artigo definido combina com o quadro?',
          'as flores',
          'a flor',
          'os flores'
        ),
        escolher(
          'A. Qual expressão com artigo indefinido combina com o quadro?',
          'um cachorro',
          'uns cachorros',
          'uns cachorro'
        ),
        escolher(
          'B. Qual expressão com artigo indefinido combina com o quadro?',
          'uns cachorros',
          'um cachorro',
          'umas cachorros'
        ),
        escolher(
          'C. Qual expressão com artigo indefinido combina com o quadro?',
          'uma flor',
          'umas flores',
          'umas flor'
        ),
        escolher(
          'D. Qual expressão com artigo indefinido combina com o quadro?',
          'umas flores',
          'uma flor',
          'uns flores'
        ),
        opcao('A. Cachorro', 'Singular', numero),
        opcao('B. Cachorros', 'Plural', numero),
        opcao('C. Flor', 'Singular', numero),
        opcao('D. Flores', 'Plural', numero),
      ],
      'Confira a quantidade de cada quadro. Veja se o artigo e a palavra combinam.',
      {
        ...apoio(
          'De um para mais de um',
          'Singular indica um elemento. Plural indica mais de um. Definidos: o, a, os, as. Indefinidos: um, uma, uns, umas. Alguns plurais mudam bastante: papel → papéis.',
          'quantidades',
          'A: um cachorro. B: três cachorros. C: uma flor. D: quatro flores.'
        ),
        sucesso:
          'Uns e umas indicam mais de um. Mesmo quando a figura mostra quantos há, “uns cachorros” e “umas flores” não dizem a quantidade exata.',
      }
    ),
    questao(
      21,
      'Plurais com diferentes terminações',
      'Passe cada expressão para o plural. Escreva o artigo e a nova forma do substantivo.',
      [
        ...[
          ['O avião', 'os aviões'],
          ['A mulher', 'as mulheres'],
          ['A nuvem', 'as nuvens'],
          ['O professor', 'os professores'],
          ['O pão', 'os pães'],
          ['A mão', 'as mãos'],
          ['O jornal', 'os jornais'],
          ['O coração', 'os corações'],
        ].map(([texto, resposta]) => campo(texto, resposta, grafia)),
      ],
      'Compare a terminação com as dos exemplos. As palavras que terminam em ÃO podem mudar de mais de uma forma.',
      apoio(
        'Exemplos de plurais',
        'balão → balões\ncolher → colheres\nhomem → homens\nanimal → animais'
      )
    ),
    questao(
      22,
      'Voltando ao singular e consultando o dicionário',
      'Escreva os singulares com artigo. Depois encontre as formas do minidicionário e analise a frase. Ao terminar, consulte o catálogo no quadro ao lado.',
      [
        campo('As aves →', 'a ave'),
        campo('Os dentes →', 'o dente'),
        campo('As flores →', 'a flor'),
        campo('Os homens →', 'o homem'),
        campo('Minidicionário · Cantoras', 'cantor'),
        campo('Minidicionário · Jogadoras', 'jogador'),
        campo('Minidicionário · Professores', 'professor'),
        campo('Minidicionário · Amigas', 'amigo'),
        campo('A. Qual é o primeiro substantivo no plural da frase?', 'meninos'),
        campo('B. Qual é o segundo substantivo no plural da mesma frase?', 'mochilas'),
        campo('C. Qual desses dois substantivos é feminino?', 'mochilas'),
      ],
      'Deixe apenas um em cada expressão. No minidicionário, confira também o gênero.',
      { estudoAposAcerto: catalogoDeColetivos }
    ),
    questao(
      23,
      'Coletivos dos animais',
      'Associe cada grupo ao seu coletivo no banco de palavras.',
      [
        ...[
          ['Cães', 'matilha', 'caes', 'Três cães juntos.'],
          ['Lobos', 'alcateia', 'lobos', 'Três lobos com focinho comprido.'],
          ['Bois', 'boiada', 'bois', 'Três bois com chifres.'],
          ['Cavalos', 'manada', 'cavalos', 'Três cavalos com crina.'],
          ['Peixes', 'cardume', 'peixes', 'Quatro peixes nadando juntos.'],
          ['Ovelhas', 'rebanho', 'ovelhas', 'Três ovelhas com lã branca.'],
          ['Abelhas', 'enxame', 'abelhas', 'Quatro abelhas listradas voando.'],
        ].map(([animal, resposta, imagem, alt]) =>
          opcao(
            animal,
            resposta,
            ['enxame', 'rebanho', 'boiada', 'matilha', 'manada', 'alcateia', 'cardume'],
            figura(imagem, alt)
          )
        ),
      ],
      'Observe o animal de cada grupo e lembre o nome que pode representar todos juntos.'
    ),
    questao(
      24,
      'Coletivos ilustrados',
      'Observe cada ilustração e escolha a palavra que dá nome ao grupo.',
      [
        ...[
          ['1. Músicos tocando juntos', 'banda', 'banda', 'Três músicos tocam instrumentos.'],
          [
            '2. Jogadores que vestem o mesmo uniforme',
            'time',
            'time',
            'Três jogadores do mesmo lado, com uniforme igual, e uma bola.',
          ],
          [
            '3. Flores reunidas e amarradas',
            'ramalhete',
            'ramalhete',
            'Flores com os caules unidos por uma fita.',
          ],
          ['4. Uvas juntas no mesmo talo', 'cacho', 'cacho', 'Uvas juntas em um talo.'],
          [
            '5. Filhotes da mesma mãe, nascidos de uma só vez',
            'ninhada',
            'ninhada',
            'Três filhotes perto da mãe.',
          ],
          [
            '6. Fotografias reunidas num livro',
            'álbum',
            'album',
            'Livro aberto com quatro fotografias.',
          ],
        ].map(([enunciado, resposta, imagem, alt]) =>
          opcao(
            enunciado,
            resposta,
            ['ninhada', 'time', 'cacho', 'banda', 'álbum', 'ramalhete'],
            figura(imagem, alt)
          )
        ),
        opcao('Em “um time”, a palavra time está no…', 'Singular', numero),
      ],
      'Pense no que as figuras têm em comum. No último item, observe o artigo “um”.'
    ),
    questao(
      25,
      'Coletivos dentro de uma história',
      'Compare os nomes de grupos do texto. Ao final, monte uma frase com os cartões.',
      [
        escolher('Quantos parágrafos?', 'dois', 'um', 'três'),
        selecao(
          'Marque os três coletivos.',
          ['criançada', 'bando', 'banda'],
          ['parque', 'criançada', 'bando', 'árvores', 'banda', 'músicas']
        ),
        opcao('Parque · número', 'Singular', numero),
        opcao('Pássaros · número', 'Plural', numero),
        opcao('Banda · gênero', 'Feminino', genero),
        opcao('Bando · gênero', 'Masculino', genero),
        ordem(
          'Monte uma frase com os cartões.',
          ['O', 'cardume', 'nadava', 'no', 'rio'],
          ['rio', 'O', 'no', 'cardume', 'nadava']
        ),
        escolher('Qual é o coletivo da frase que você montou?', 'cardume', 'rio', 'nadava'),
      ],
      'Releia os dois parágrafos. Na frase dos cartões, comece pelo artigo e procure o nome de um grupo.',
      apoio(
        'Uma manhã movimentada',
        'No parque, a criançada observava um bando de pássaros voando perto das árvores.\n\nMais adiante, uma banda tocava músicas alegres. As crianças se aproximaram para ouvir a apresentação.',
        'manha',
        'Crianças observam pássaros no parque. Mais adiante, músicos tocam perto das árvores.'
      )
    ),
    questao(
      26,
      'Descobrindo as características',
      'Leia os três quadros. Adjetivos indicam características ou estados e podem vir antes ou depois do substantivo.',
      [
        escolher('Qual adjetivo caracteriza o dia?', 'ensolarado', 'dia', 'pesada'),
        escolher('Qual adjetivo caracteriza a mochila?', 'pesada', 'mochila', 'ensolarado'),
        escolher('Qual adjetivo indica como a menina se sente?', 'feliz', 'muito', 'amiga'),
        escolher('Qual é o antônimo de pesada?', 'leve', 'forte', 'grande'),
        escolher('Qual é o antônimo de feliz?', 'triste', 'alegre', 'contente'),
      ],
      'Leia cada fala e pergunte que palavra mostra como algo é ou como alguém se sente.',
      apoio(
        'Tirinha em três quadros',
        '1. Pela janela, a menina observa o céu: “Que dia ensolarado!”\n2. Ela pega a mochila: “Minha mochila está pesada!”\n3. Ela encontra uma amiga: “Estou muito feliz!”\n\nVeja outros adjetivos: gato pequeno, mochila pesada, menina alegre e jardim bonito.',
        'tirinha',
        'A mesma menina olha pela janela, pega uma mochila e encontra uma amiga. As três falas estão no texto.'
      )
    ),
    questao(
      27,
      'Investigando a capa de um livro',
      'Observe o título e a autoria. Para a transformação, mude as três palavras que precisam concordar.',
      [
        escolher('Qual é o substantivo comum do título?', 'coelho', 'Sofia', 'curioso'),
        escolher('Qual é o substantivo próprio do título?', 'Sofia', 'coelho', 'curioso'),
        escolher('Qual é o adjetivo do título?', 'curioso', 'coelho', 'Sofia'),
        escolher(
          'Qual substantivo é caracterizado pelo adjetivo?',
          'coelho',
          'Sofia',
          'Helena Duarte'
        ),
        escolher(
          'Como se classifica coelho?',
          'Comum, masculino e singular',
          'Próprio, masculino e singular',
          'Comum, feminino e plural'
        ),
        escolher(
          'Que tipo de nome é Helena Duarte?',
          'Substantivo próprio',
          'Substantivo comum',
          'Adjetivo'
        ),
        escolher(
          'Como fica “O coelho curioso” no feminino?',
          'A coelha curiosa',
          'O coelha curiosa',
          'A coelha curioso'
        ),
      ],
      'Compare o título com a linha de autoria. No fim, confira o artigo, o substantivo e o adjetivo.',
      apoio(
        'Capa de um livro fictício',
        'O coelho curioso de Sofia\nAutora: Helena Duarte.',
        'capa',
        'Um coelho observa uma borboleta em um jardim.'
      )
    ),
    questao(
      28,
      'Formando adjetivos',
      'Complete usando o banco, classifique as palavras e passe as duas expressões para o plural.',
      [
        campo('Pedro tem muito cuidado com os materiais. Ele é…', 'cuidadoso'),
        campo('O personagem sente muito medo. Ele é…', 'medroso'),
        campo('João demonstra muito carinho pelos animais. Ele é…', 'carinhoso'),
        campo('Rafael gosta de estudar e se dedica aos estudos. Ele é…', 'estudioso'),
        ...[
          ['Laura', 'próprio'],
          ['Recife', 'próprio'],
          ['Mochila', 'comum'],
          ['Cachorro', 'comum'],
          ['Pesada', 'adjetivo'],
          ['Brincalhão', 'adjetivo'],
        ].map(([palavra, resposta]) => campo('Classifique “' + palavra + '”.', resposta)),
        campo('A menina estudiosa →', 'As meninas estudiosas', grafia),
        campo('O cachorro brincalhão →', 'Os cachorros brincalhões', grafia),
      ],
      'Veja se a palavra nomeia ou descreve. No plural, confira as terminações do artigo, do substantivo e do adjetivo.'
    ),
    questao(
      29,
      'Ditado de palavra',
      'Toque em Ouvir palavra e escreva o que escutou. Depois do acerto, confira o gênero e o número do substantivo.',
      [campo('Palavra ouvida', 'tempestade', grafia)],
      'Se precisar, ouça de novo e confira as letras.',
      {
        ditado: true,
        unidadeDitado: 'palavra',
        cancelarAoTrocarCampo: true,
        sucesso:
          'Tempestade é substantivo comum, feminino e singular. Com artigo definido, o plural é “as tempestades”.',
      }
    ),
    questao(
      30,
      'Ditado de frase',
      'Toque em Ouvir frase e escreva com inicial maiúscula, acentos e ponto-final. Depois do acerto, confira como o substantivo e o adjetivo concordam.',
      [
        campo('Frase ouvida', 'As meninas curiosas observaram os pássaros.', {
          ...nomeProprio,
          fraseCompleta: true,
        }),
      ],
      'Ouça outra vez. Confira a primeira letra, a acentuação, a concordância e o ponto-final.',
      {
        ditado: true,
        unidadeDitado: 'frase',
        cancelarAoTrocarCampo: true,
        sucesso:
          'Meninas é substantivo comum, feminino e plural. Curiosas é o adjetivo de meninas, também feminino e plural. Pássaros é substantivo comum, masculino e plural.',
      }
    )
  );

  const partesPorQuestao = {
    1: [
      [
        4,
        'Interpretação: entenda a história',
        'Leia o texto e responda sobre as pessoas, o lugar e os acontecimentos.',
        'Interpretar é entender o que o texto conta e usar pistas quando a resposta não está escrita diretamente.',
      ],
      [
        4,
        'Gramática: nomes gerais e nomes próprios',
        'Volte ao texto para reconhecer e classificar os substantivos.',
      ],
    ],
    2: [
      [
        2,
        'Interpretação: sequência e parágrafos',
        'Organize os fatos na ordem em que aconteceram e conte os parágrafos do texto.',
      ],
      [
        4,
        'Gramática: uma característica da cesta',
        'Leia a frase abaixo para identificar e explicar a palavra que descreve.',
        '“Levou uma pequena cesta, um regador e um par de luvas.”',
      ],
      [
        1,
        'Passe a expressão para o plural',
        'Escolha a opção em que artigo, adjetivo e substantivo mudam juntos.',
        'Exemplo: um longo caminho → uns longos caminhos.',
      ],
    ],
    3: [
      [
        4,
        'Interpretação: sentimentos e atitudes',
        'Use as pistas do texto para entender o que Clara sentiu e como as personagens agiram.',
      ],
      [
        4,
        'Gramática: sentido e função das palavras',
        'Releia o trecho e compare os sentidos. Depois encontre e classifique a palavra do sentimento.',
        '“Clara ficou contente ao perceber que o filhote não estava sozinho.”',
      ],
      [
        2,
        'Aplicação: nomes de grupos',
        'Pense nos novos exemplos de grupos. As perguntas não afirmam que os grupos estavam no jardim.',
      ],
    ],
    4: [
      [
        4,
        'Interpretação: como as sementes viajam',
        'Leia o texto e encontre as informações sobre a viagem e o crescimento das sementes.',
      ],
      [
        2,
        'Gramática: características e contrários',
        'Encontre uma palavra que descreve e outra de sentido contrário.',
        '“Certas plantas produzem sementes leves.”',
      ],
      [
        4,
        'Gramática: substantivos e número',
        'Identifique os nomes comuns e o coletivo. Depois indique o número das duas palavras do trecho.',
        '“Um bando de pássaros”',
      ],
    ],
    5: [
      [
        4,
        'Interpretação: compare os textos',
        'Leia os textos A e B para descobrir o que cada um faz e o que uma palavra significa.',
      ],
      [
        2,
        'Gramática: sinônimo e antônimo',
        'Considere o sentido da palavra na frase antes de escolher.',
        '“As sementes podem ser carregadas pelo ar para lugares distantes.”',
      ],
      [
        3,
        'Gramática: nomes e características',
        'Volte ao texto A e identifique nomes e uma característica.',
        'Expresse a diferença em “pássaros tranquilos”: uma palavra nomeia e a outra descreve.',
      ],
      [
        7,
        'Gramática: classifique as palavras',
        'Para cada palavra, escolha uma categoria. No exercício, os coletivos têm uma categoria própria.',
      ],
      [
        1,
        'Aplicação: um grupo em outro lugar',
        'Use o que aprendeu sobre coletivos em uma situação nova.',
      ],
    ],
    6: [
      [
        6,
        'Associe palavras parecidas',
        'Escolha o sinônimo que combina com cada palavra.',
        'Sinônimos têm sentidos iguais ou parecidos num contexto. A mesma palavra pode ter outro sinônimo em outra frase.',
      ],
      [1, 'Experimente na frase', 'Use o sentido da palavra na história para fazer a troca.'],
    ],
    9: [
      [
        6,
        'Associe os contrários',
        'Escolha o antônimo de cada palavra.',
        'Antônimos dão ideias contrárias, como abrir e fechar.',
      ],
      [3, 'Complete as frases', 'Escolha a palavra de sentido contrário que completa cada frase.'],
    ],
    11: [
      [6, 'Forme novos antônimos', 'Acrescente IM ou IN quando a palavra admitir essa formação.'],
      [
        3,
        'Use o contrário na frase',
        'Escreva a forma que completa cada frase. Veja se o gênero e o número combinam.',
      ],
    ],
    12: [
      [
        6,
        'Encontre os nomes na cena',
        'Siga as linhas numeradas e use o banco para nomear os elementos.',
      ],
      [
        1,
        'Classifique os nomes',
        'Decida se as palavras são nomes gerais ou se identificam algo em particular.',
      ],
    ],
    14: [
      [
        5,
        'Decifre as letras',
        'Em cada palavra, conte da esquerda para a direita e escreva a letra da posição indicada.',
      ],
      [
        2,
        'Forme a palavra e complete a frase',
        'Junte as letras na mesma ordem. Use a palavra que descobriu para completar a frase.',
      ],
      [1, 'Encontre outro nome comum', 'Escolha a palavra que dá nome a um lugar.'],
    ],
    15: [
      [
        4,
        'Classifique os nomes na frase',
        'Decida quais palavras dão nomes gerais e quais identificam alguém ou um lugar específico.',
      ],
      [
        3,
        'Observe o sentido e a letra inicial',
        'Leia as novas frases. Um nome comum também começa com maiúscula quando abre a frase.',
      ],
    ],
    16: [
      [
        5,
        'Escrevendo nomes próprios',
        'Reescreva os nomes abaixo usando letras iniciais maiúsculas.',
        'Nomes próprios identificam pessoas, animais ou lugares específicos e são escritos com inicial maiúscula.\nExemplo: ana silva → Ana Silva.',
      ],
      [
        4,
        'Descobrindo os nomes gerais',
        'Escreva o substantivo comum que corresponde a cada nome próprio.',
        'Portugal → país. Portugal identifica um país específico. País é um nome geral.\nBanco de palavras: país · escola · estado · cidade.',
      ],
      [
        1,
        'Testando o que aprendeu',
        'Qual par começa com um substantivo comum e termina com um substantivo próprio?',
        'A. cidade — Recife\nB. Brasil — Pernambuco\nC. escola — professora',
      ],
    ],
    17: [
      [4, 'Passe para o feminino', 'Escreva o artigo e o substantivo no feminino.'],
      [4, 'Passe para o masculino', 'Agora escreva o artigo e o substantivo no masculino.'],
    ],
    18: [
      [
        8,
        'Associe os pares',
        'Escreva uma palavra do banco para cada item.',
        'Banco: cadela · vaca · rainha · mãe · égua · mulher · cabra · princesa.',
        'pares',
        'Dois cavalos, dois cachorros e duas pessoas com coroas.',
      ],
      [
        3,
        'Faça a transformação',
        'Leia o gênero solicitado em cada item e escreva apenas o substantivo.',
      ],
    ],
    19: [
      [
        6,
        'Masculino ou feminino?',
        'Classifique cada substantivo em masculino ou feminino.',
        'Podemos descobrir o gênero de muitos substantivos pelo artigo que os acompanha.\nO lápis é masculino. A bicicleta é feminina.',
        'genero-exemplos',
        'Um lápis e uma bicicleta ilustram os exemplos.',
      ],
      [
        4,
        'Artigos definidos e indefinidos',
        'Leia o tipo de artigo pedido em cada item e escolha a forma que combina com o substantivo.',
        'O e A são artigos definidos. Indicam algo específico: o livro, a bicicleta.\nUM e UMA são artigos indefinidos. Indicam algo não específico: um livro, uma bicicleta.',
        'artigos-estudo',
        'Um livro e uma bicicleta indicados entre outros objetos e em destaque.',
      ],
      [
        3,
        'Aprendendo a consultar o dicionário',
        'Neste minidicionário, algumas profissões são registradas na forma masculina e singular. Descubra qual palavra você deve procurar para encontrar o significado de cada profissão apresentada.',
        'Pintor: pessoa que realiza pinturas.\nPara encontrar o significado de pintora neste minidicionário, procure pintor. Outros dicionários podem organizar suas entradas de outro jeito.',
        'minidicionario-estudo',
        'Livro aberto com um verbete e uma pessoa pintando.',
      ],
    ],
    20: [
      [
        4,
        'Escolha os artigos definidos',
        'Veja cada quadro e escolha a expressão com o, a, os ou as.',
      ],
      [
        4,
        'Escolha os artigos indefinidos',
        'Use os mesmos quadros para escolher a expressão com um, uma, uns ou umas.',
      ],
      [
        4,
        'Classifique o número',
        'Decida se o substantivo de cada quadro está no singular ou no plural.',
      ],
    ],
    22: [
      [
        4,
        'Transformando para o singular',
        'Passe cada expressão para o singular. Escreva também o artigo.',
        'Exemplo: as estrelas → a estrela.',
      ],
      [
        4,
        'Consultando o minidicionário',
        'Escreva a forma masculina e singular que você procuraria neste minidicionário.',
        'Exemplo: diretoras → diretor. Essa é a forma de entrada usada neste minidicionário para essas profissões e palavras.',
        'minidicionario-estudo',
        'Livro aberto com um exemplo de entrada.',
      ],
      [
        3,
        'Investigando uma frase',
        'Leia a frase de apoio e responda às três perguntas sobre ela.',
        null,
        'meninos-mochilas',
        'Dois meninos caminham com mochilas nas costas.',
        '“Os meninos carregaram as mochilas.”',
      ],
    ],
    24: [
      [6, 'Reconheça os coletivos', 'Observe cada imagem e escolha o nome do conjunto.'],
      [1, 'Observe o número', 'Decida se a expressão indica um grupo ou mais de um grupo.'],
    ],
    25: [
      [
        2,
        'Leia a história e encontre os grupos',
        'Observe a divisão do texto e encontre as palavras que dão nome a grupos.',
      ],
      [
        4,
        'Classifique palavras da história',
        'Em cada item, confira se a pergunta pede gênero ou número.',
      ],
      [
        2,
        'Monte a frase e encontre o coletivo',
        'Organize os cartões. Depois identifique a palavra que nomeia o grupo na frase montada.',
      ],
    ],
    26: [
      [
        3,
        'Encontre as características na tirinha',
        'Leia as falas e encontre os adjetivos. Um adjetivo pode indicar uma característica ou um sentimento.',
      ],
      [2, 'Diga o contrário', 'Escolha o antônimo que mudaria o sentido da fala.'],
    ],
    27: [
      [
        4,
        'Encontre nomes e características',
        'Use o título da capa para localizar substantivos e o adjetivo.',
      ],
      [2, 'Classifique os substantivos', 'Observe o título e a autoria da capa para responder.'],
      [
        1,
        'Passe a expressão para o feminino',
        'Escolha a expressão em que artigo, substantivo e adjetivo concordam.',
        'Exemplo: o gato pequeno → a gata pequena.',
      ],
    ],
    28: [
      [
        4,
        'Forme adjetivos',
        'Use o banco para completar cada frase com um adjetivo.',
        'Coragem → corajoso.\nBanco: estudioso · carinhoso · cuidadoso · medroso.',
        'adjetivo-estudo',
        'Um gato pequeno e um gato grande ilustram a diferença entre nome e característica.',
      ],
      [
        6,
        'Classifique as palavras',
        'Escreva próprio, comum ou adjetivo.',
        'Pense se a palavra dá um nome específico, um nome geral ou uma característica.',
      ],
      [
        2,
        'Passe as expressões para o plural',
        'Escreva a expressão inteira. Faça o artigo, o substantivo e o adjetivo concordarem.',
        'Exemplo: a flor bonita → as flores bonitas.',
      ],
    ],
  };
  for (const [numero, partes] of Object.entries(partesPorQuestao)) {
    const etapa = questoes[Number(numero) - 1];
    etapa.instrucao = 'Faça uma parte de cada vez.';
    etapa.partes = partes.map(([quantidade, titulo, instrucao, apoio, imagem, alt, contexto]) => ({
      quantidade,
      titulo,
      instrucao,
      apoio,
      contexto,
      ...(imagem && figura(imagem, alt)),
    }));
  }

  window.QuestionariosRevisoes.registrar({
    id: 'mariana-gramatica-portugues-revisao-dezembro-2026',
    aluno: 'mariana',
    nome: 'Mariana',
    materia: 'Gramática',
    titulo: 'Aventuras com as palavras — Revisão de Português e Gramática',
    subtitulo: 'Revisão da prova — dezembro de 2026',
    chave: 'revisoesEscolares.mariana.gramatica.portuguesRevisaoDezembro2026.v1',
    validacaoEstritaEstado: true,
    layout: { desktopAmplo: true },
    modoResponsavel: {
      habilitado: true,
      sessoes: [
        {
          id: 'mariana',
          nome: 'Mariana',
          principal: true,
          chaveArmazenamento: 'revisoesEscolares.mariana.gramatica.portuguesRevisaoDezembro2026.v1',
        },
        {
          id: 'responsavel',
          nome: 'Responsável',
          principal: false,
          chaveArmazenamento:
            'revisoesEscolares.mariana.gramatica.portuguesRevisaoDezembro2026.responsavel.v1',
        },
      ],
    },
    resumoFinal:
      'Você interpretou textos, descobriu o que as palavras significam, praticou Gramática e escreveu dois ditados.',
    questoes,
  });
})();
