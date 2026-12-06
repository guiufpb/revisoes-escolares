(function () {
  'use strict';

  const pasta = '../assets/gramatica-noticias-dezembro/';
  const blocos = [
    [9, 'Notícia'],
    [13, 'Substantivo comum'],
    [17, 'Substantivo próprio'],
    [21, 'Masculino e feminino'],
    [25, 'Singular e plural'],
    [27, 'Ditado'],
  ];
  const p1 =
    'No dia 23 de novembro de 2026, os alunos da Escola Girassol arrecadaram 40 livros infantis no Recife, em Pernambuco, para ajudar a biblioteca da escola.';
  const p2 =
    'Com a ajuda da professora Clara, as crianças organizaram os livros em caixas. Os livros serão utilizados nas atividades de leitura das turmas.';
  const p3 =
    'O projeto pretende incentivar a leitura e permitir que mais crianças tenham acesso aos livros.';
  const mancheteA = 'Turma arrecada livros para a biblioteca';

  function apoio(leituraTitulo, leitura, imagem, descricaoIlustracao) {
    return {
      leituraTitulo,
      leitura,
      ...(imagem && { ilustracaoLeitura: pasta + imagem + '.svg', descricaoIlustracao }),
    };
  }

  const noticiaA = apoio(
    'Jornal infantil',
    [
      mancheteA,
      p1,
      p2,
      p3,
      'Fonte: Jornal Mirim.\nPublicado em 24 de novembro de 2026.\nNotícia fictícia para estudo.',
    ].join('\n\n'),
    'livros',
    'Duas crianças e uma professora guardam livros em caixas na biblioteca.'
  );
  const noticiaB = apoio(
    'Uma nova notícia',
    [
      'Filhote é resgatado em uma praça',
      'No dia 28 de novembro de 2026, uma equipe de bombeiros resgatou um filhote de cachorro que estava preso entre duas pedras em uma praça de Olinda.',
      'Os bombeiros retiraram o animal com cuidado e o levaram para uma clínica veterinária. O filhote recebeu água, alimento e atendimento.',
      'Depois do resgate, uma família decidiu adotar o cachorro.',
      'Fonte: Jornal dos Bairros.\nPublicado em 30 de novembro de 2026.\nNotícia fictícia para estudo.',
    ].join('\n\n'),
    'resgate',
    'Um bombeiro sorridente segura o filhote em segurança em uma praça arborizada.'
  );

  function opcao(pergunta, resposta, opcoes, figura) {
    return { pergunta, respostas: [resposta], opcoes, ...figura };
  }
  function campo(pergunta, resposta, extras) {
    return { pergunta, respostas: [resposta], ...extras };
  }
  function figura(nome, imagemAlt) {
    return { imagem: pasta + nome + '.svg', imagemAlt };
  }
  function questao(n, titulo, instrucao, itens, dica, extras) {
    return {
      id: 'noticias-q' + n,
      bloco: blocos.find(([fim]) => n <= fim)[1],
      titulo: n + '. ' + titulo,
      instrucao,
      tipo: itens[0].opcoes ? 'opcoes' : 'campos',
      itens,
      dica,
      sucesso: 'Muito bem! Você concluiu esta questão.',
      opcoesReversiveis: true,
      ...extras,
    };
  }
  const classe = ['Comum', 'Próprio'];
  const genero = ['Masculino', 'Feminino'];
  const numero = ['Plural', 'Singular'];
  const maiuscula = { maiusculasObrigatorias: true, acentuacaoObrigatoria: true };

  function letras(pergunta, correta, banco) {
    return {
      tipo: 'ordenacao',
      pergunta,
      rotuloOrdem: 'Letras em ordem',
      cartoes: Array.from(banco),
      respostas: Array.from(correta),
    };
  }

  const partes = [
    'Parte que apresenta mais detalhes.',
    'Dia em que o texto foi publicado.',
    'Título do texto.',
    'Indicação da origem ou publicação das informações.',
    'Parte inicial com as principais informações.',
  ];

  const questoes = [
    questao(
      1,
      'Para que serve uma notícia?',
      'Leia o quadro e a notícia. Depois escolha a finalidade de uma notícia.',
      [
        opcao('Para que serve?', 'Informar sobre acontecimentos.', [
          'Ensinar a preparar uma receita.',
          'Informar sobre acontecimentos.',
          'Contar sempre uma história inventada.',
          'Ensinar as regras de uma brincadeira.',
        ]),
      ],
      'Pense no que aprendemos quando lemos um jornal.',
      {
        ...noticiaA,
        leituraTitulo: 'Antes de responder · Conheça a notícia',
        leitura: [
          'A notícia informa sobre acontecimentos reais, geralmente recentes ou importantes. Ela conta os fatos de forma clara e direta.',
          'Manchete: título que anuncia o acontecimento.\nLide: começo com as informações principais.\nCorpo da notícia: mais detalhes.\nFonte: de onde vieram as informações ou onde o texto saiu.\nData de publicação: dia em que o texto saiu.',
          'Procure pistas: o que aconteceu? Quem participou? Onde, quando, por quê e como aconteceu? Nem toda notícia responde a todas essas perguntas.',
          'As notícias desta revisão são exemplos fictícios. Os acontecimentos foram inventados para praticar.',
          'Exemplo ilustrado abaixo: Praça ganha jardim. O lide diz que moradores plantaram flores na Praça das Pedras. O corpo conta que as flores atraíram borboletas. A fonte é o Jornal da Praça e a publicação foi em 6 de novembro.',
          noticiaA.leitura,
        ].join('\n\n'),
        ilustracaoLeitura: pasta + 'partes-jornal.svg',
        descricaoIlustracao:
          'Mini jornal do exemplo Praça ganha jardim, com setas que apontam para a manchete, o lide, o corpo, a fonte e a data de publicação. O exemplo também está descrito no texto.',
        icone: pasta + 'livros.svg',
      }
    ),
    questao(
      2,
      'As partes da notícia',
      'Escolha para que serve cada parte.',
      [
        opcao('A. Manchete', partes[2], partes),
        opcao('B. Lide', partes[4], partes),
        opcao('C. Corpo da notícia', partes[0], partes),
        opcao('D. Fonte', partes[3], partes),
        opcao('E. Data de publicação', partes[1], partes),
      ],
      'Pense no que cada parte ajuda o leitor a descobrir.',
      noticiaA
    ),
    questao(
      3,
      'Encontre a manchete',
      'Escolha o título e o parágrafo que apresenta o fato principal.',
      [
        opcao('A. Qual trecho é a manchete?', mancheteA, [
          'Jornal Mirim.',
          p3,
          mancheteA,
          'Publicado em 24 de novembro de 2026.',
        ]),
        opcao('B. Qual é o lide?', p1, [p2, p1, p3]),
      ],
      'Procure o título e o começo do texto.',
      noticiaA
    ),
    questao(
      4,
      'O que aconteceu e quem participou?',
      'Encontre o acontecimento, os participantes e a quantidade.',
      [
        opcao('A. O que aconteceu?', 'Os alunos arrecadaram livros.', [
          'Os alunos construíram uma escola.',
          'Os alunos arrecadaram livros.',
          'Os alunos fizeram uma competição esportiva.',
        ]),
        opcao('B. Quem participou?', 'Os alunos da Escola Girassol.', [
          'Os alunos da Escola Girassol.',
          'Os jogadores de futebol.',
          'Os funcionários de um supermercado.',
        ]),
        opcao('C. Quantos livros foram arrecadados?', '40', ['14', '24', '44', '40']),
      ],
      'Volte ao primeiro parágrafo e procure as três informações.',
      noticiaA
    ),
    questao(
      5,
      'Onde e quando aconteceu?',
      'Encontre o lugar e a data do acontecimento.',
      [
        opcao('A. Em qual cidade?', 'Recife', ['Salvador', 'Fortaleza', 'Recife']),
        opcao('B. Em qual estado?', 'Pernambuco', ['Pernambuco', 'Paraíba', 'Bahia']),
        opcao('C. Em que dia os alunos arrecadaram os livros?', '23 de novembro', [
          '24 de novembro',
          '23 de novembro',
          '25 de novembro',
        ]),
      ],
      'Procure a data junto da ação dos alunos, no início do texto.',
      noticiaA
    ),
    questao(
      6,
      'Por que e como aconteceu?',
      'Volte ao texto para descobrir os detalhes.',
      [
        opcao('A. Qual era o objetivo do projeto?', 'Incentivar a leitura.', [
          'Ensinar as crianças a nadar.',
          'Organizar uma corrida.',
          'Incentivar a leitura.',
        ]),
        opcao('B. Como as crianças organizaram os livros?', 'Colocaram os livros em caixas.', [
          'Colocaram os livros em caixas.',
          'Esconderam os livros no jardim.',
          'Jogaram os livros fora.',
        ]),
        opcao('C. Quem ajudou as crianças?', 'Professora Clara', [
          'Professora Sofia',
          'Professora Clara',
          'Professora Laura',
        ]),
      ],
      'Leia também o segundo e o terceiro parágrafos.',
      noticiaA
    ),
    questao(
      7,
      'Fonte e data',
      'Compare o começo e o final da notícia.',
      [
        opcao('A. Qual é a fonte?', 'Jornal Mirim', [
          'Jornal da Cidade',
          'Revista dos Animais',
          'Jornal Mirim',
        ]),
        opcao('B. Quando a notícia foi publicada?', '24 de novembro de 2026', [
          '24 de novembro de 2026',
          '23 de novembro de 2026',
          '25 de novembro de 2026',
        ]),
        opcao('C. O acontecimento e a publicação foram no mesmo dia?', 'Não', ['Sim', 'Não']),
      ],
      'Procure “Fonte” e “Publicado”. Depois compare com a data do acontecimento.',
      {
        ...noticiaA,
        sucesso: 'O fato aconteceu no dia 23. O Jornal Mirim publicou a notícia no dia 24.',
      }
    ),
    questao(
      8,
      'Seja uma pequena jornalista',
      'Leia a nova notícia e encontre as informações.',
      [
        opcao(
          'A. Qual outra manchete combina com a notícia?',
          'Bombeiros salvam cachorro em Olinda.',
          [
            'Crianças ganham livros na escola.',
            'Cientistas descobrem um planeta.',
            'Bombeiros salvam cachorro em Olinda.',
          ]
        ),
        opcao('B. Onde o cachorro foi encontrado?', 'Em uma praça.', [
          'Em uma escola.',
          'Em uma praça.',
          'Em uma praia.',
        ]),
        opcao('C. Para onde o cachorro foi levado?', 'Para uma clínica veterinária.', [
          'Para uma clínica veterinária.',
          'Para um restaurante.',
          'Para um cinema.',
        ]),
      ],
      'A manchete combina com o fato principal. O texto informa dois lugares diferentes.',
      noticiaB
    ),
    questao(
      9,
      'Verdadeiro ou falso?',
      'Confira cada frase no texto.',
      [
        opcao('A. O resgate aconteceu em Olinda.', 'Verdadeiro', ['Falso', 'Verdadeiro']),
        opcao('B. O cachorro estava preso entre duas pedras.', 'Verdadeiro', [
          'Verdadeiro',
          'Falso',
        ]),
        opcao('C. A notícia foi publicada antes do resgate.', 'Falso', ['Verdadeiro', 'Falso']),
        opcao('D. O cachorro recebeu atendimento.', 'Verdadeiro', ['Falso', 'Verdadeiro']),
        opcao('E. O texto diz que o cachorro ganhou o nome Rex.', 'Falso', ['Falso', 'Verdadeiro']),
      ],
      'Compare as datas e procure no texto uma pista para cada frase.',
      {
        ...noticiaB,
        sucesso:
          'Uma notícia se apoia em fatos. Use as informações do texto e deixe de fora os detalhes que ele não traz.',
      }
    ),
    questao(
      10,
      'Descubra o nome dos objetos',
      'Escolha o nome que combina com cada imagem.',
      [
        opcao(
          'A. Figura 1',
          'Tesoura',
          ['Livro', 'Régua', 'Tesoura', 'Estojo'],
          figura('tesoura', 'Duas argolas ligadas a lâminas cruzadas.')
        ),
        opcao(
          'B. Figura 2',
          'Régua',
          ['Régua', 'Tesoura', 'Estojo', 'Livro'],
          figura('regua', 'Peça reta e comprida com marcas de medida.')
        ),
        opcao(
          'C. Figura 3',
          'Estojo',
          ['Tesoura', 'Livro', 'Régua', 'Estojo'],
          figura('estojo', 'Bolsa pequena e comprida com zíper.')
        ),
        opcao(
          'D. Figura 4',
          'Livro',
          ['Estojo', 'Livro', 'Tesoura', 'Régua'],
          figura('livro', 'Duas páginas abertas com linhas de texto.')
        ),
        opcao('E. Que tipo de substantivo são essas palavras?', 'Comum', classe),
      ],
      'Essas palavras dão nomes gerais a objetos que podemos encontrar na escola.',
      apoio(
        'Antes de responder · Nomes comuns',
        'Substantivo comum dá um nome geral a seres, objetos, lugares e outras coisas. Árvore, cachorro, mochila, bicicleta e escola são exemplos. Mesmo com cores diferentes, as bicicletas continuam sendo chamadas de bicicleta.',
        'nomes-comuns',
        'Árvore, cachorro, mochila, escola e duas bicicletas de cores diferentes.'
      )
    ),
    questao(
      11,
      'Qual figura não combina?',
      'Observe as cinco figuras e escreva as respostas.',
      [
        campo('A. Qual é a letra da figura que não é uma fruta?', 'D'),
        campo('B. Escreva o nome dessa figura.', 'sapato'),
        campo('C1. Primeira sílaba', 'sa'),
        campo('C2. Segunda sílaba', 'pa'),
        campo('C3. Terceira sílaba', 'to'),
        campo('D. Escolha e escreva: comum ou próprio.', 'comum'),
      ],
      'Pense para que serve cada coisa. Depois fale devagar o nome da figura escolhida.',
      apoio(
        'Observe as figuras',
        'Veja as figuras A, B, C, D e E.',
        'frutas',
        'A: fruta verde em forma de gota. B: fatia vermelha de casca verde. C: fruta redonda de casca alaranjada com uma folha. D: objeto com cadarço e sola. E: fruta vermelha de folhas verdes e sementes por fora.'
      )
    ),
    questao(
      12,
      'Código secreto dos substantivos',
      'Troque cada número pela letra da tabela.',
      [
        campo('A. 1 — 2 — 3 — 4', 'pato'),
        campo('B. 5 — 2 — 6 — 4', 'lago'),
        campo('C1. O ____ nadou no ____ do parque. Escreva a primeira palavra.', 'pato'),
        campo('C2. Escreva a segunda palavra.', 'lago'),
        campo('D. Qual é o outro nome comum da frase? Escolha: nadou, parque ou no.', 'parque'),
      ],
      'Confira um número por vez. Na frase, procure uma palavra que dá nome a um lugar.',
      {
        ...apoio(
          'Tabela do código',
          '1 = P\n2 = A\n3 = T\n4 = O\n5 = L\n6 = G',
          'codigo',
          'Tabela: 1 corresponde a P, 2 a A, 3 a T, 4 a O, 5 a L e 6 a G.'
        ),
        sucesso: 'O pato nadou no lago do parque. Pato, lago e parque são nomes comuns.',
      }
    ),
    questao(
      13,
      'Complete com a vogal A',
      'Escreva a palavra inteira. Em cada traço, falta um A.',
      [
        campo('A. C_S_', 'casa', figura('casa', 'Construção com telhado, porta e janela.')),
        campo('B. M_L_', 'mala', figura('mala', 'Bagagem retangular com alça e fechos.')),
        campo('C. G_T_', 'gata', figura('gata', 'Animal com bigodes e orelhas pontudas.')),
        campo('D. S_P_TO', 'sapato', figura('sapato', 'Calçado de cadarço com sola.')),
        campo('E. Todas são substantivos comuns? Escreva sim ou não.', 'sim'),
      ],
      'Confira se colocou um A em cada espaço em branco.',
      apoio(
        'Do código secreto para a escrita',
        'Veja o desenho da frase que você montou na questão anterior.',
        'pato-lago',
        'Um pato nada no lago de um parque.'
      )
    ),
    questao(
      14,
      'Comum ou próprio?',
      'Classifique cada palavra.',
      [
        opcao('A. menina', 'Comum', classe),
        opcao('B. Júlia', 'Próprio', classe),
        opcao('C. cachorro', 'Comum', ['Próprio', 'Comum']),
        opcao('D. Pipoca, nome de um cachorro', 'Próprio', ['Próprio', 'Comum']),
        opcao('E. cidade', 'Comum', ['Próprio', 'Comum']),
        opcao('F. Recife', 'Próprio', classe),
        opcao('G. país', 'Comum', classe),
        opcao('H. Brasil', 'Próprio', ['Próprio', 'Comum']),
      ],
      'Veja se é um nome geral ou se identifica alguém ou um lugar em particular.',
      apoio(
        'Antes de responder · Nomes próprios',
        'Um substantivo comum é um nome geral. Um substantivo próprio identifica alguém ou algum lugar em particular e começa com letra maiúscula.\n\nmenina → Júlia\ncachorro → Pipoca\ncidade → Recife\nestado → Pernambuco\npaís → Brasil'
      )
    ),
    questao(
      15,
      'Descubra o nome de cada criança',
      'Use as pistas para escrever os nomes. Comece com letra maiúscula.',
      [
        campo('A. Criança da esquerda', 'Sofia', maiuscula),
        campo('B. Criança do centro', 'Pedro', maiuscula),
        campo('C. Criança da direita', 'Laura', maiuscula),
        campo('D. Esses nomes são comuns ou próprios? Escreva comum ou próprio.', 'próprio'),
      ],
      'Compare o que cada criança segura ou carrega com as pistas.',
      apoio(
        'Pistas das três crianças',
        'Sofia segura um guarda-chuva.\nPedro carrega uma bola.\nLaura está com uma mochila amarela.',
        'pistas',
        'Da esquerda para a direita: criança com guarda-chuva, criança com bola e criança com mochila amarela.'
      )
    ),
    questao(
      16,
      'Corrija os nomes dos lugares',
      'Reescreva os nomes corretamente. Depois use o banco cidade, estado e país.',
      [
        campo('A. recife', 'Recife', maiuscula),
        campo('B. pernambuco', 'Pernambuco', maiuscula),
        campo('C. brasil', 'Brasil', maiuscula),
        campo('D1. Recife é uma...', 'cidade'),
        campo('D2. Pernambuco é um...', 'estado'),
        campo('D3. Brasil é um...', 'país'),
      ],
      'Nomes de lugares específicos começam com letra maiúscula. Lembre o que cada nome indica.'
    ),
    questao(
      17,
      'Investigando a capa de um livro',
      'Leia o título e o nome da autora. Escreva as respostas.',
      [
        campo('A. Substantivo comum no título', 'bicicleta'),
        campo('B. Substantivo próprio no título', 'Sofia', maiuscula),
        campo('C. Nome e sobrenome da autora', 'Helena Martins', maiuscula),
        campo('D. O nome da autora é comum ou próprio? Escreva comum ou próprio.', 'próprio'),
      ],
      'O título tem um nome de objeto e o nome de uma criança. Veja também a linha da autora.',
      apoio(
        'Capa de um livro fictício',
        'A bicicleta de Sofia\nAutora: Helena Martins',
        'capa-bicicleta',
        'Uma menina está ao lado de uma bicicleta em um jardim.'
      )
    ),
    questao(
      18,
      'Escolha O ou A',
      'Complete com O ou A. Depois classifique cada palavra.',
      [
        ...['telefone', 'janela', 'relógio', 'tesoura', 'sapato', 'mochila'].map((palavra, i) =>
          opcao(
            String.fromCharCode(65 + i) + '. ___ ' + palavra,
            i % 2 ? 'A' : 'O',
            i < 3 ? ['A', 'O'] : ['O', 'A']
          )
        ),
        ...['telefone', 'janela', 'relógio', 'tesoura', 'sapato', 'mochila'].map((palavra, i) =>
          opcao(
            String.fromCharCode(71 + i) + '. Qual é o gênero de ' + palavra + '?',
            i % 2 ? 'Feminino' : 'Masculino',
            i < 3 ? genero : ['Feminino', 'Masculino']
          )
        ),
      ],
      'Fale cada palavra com o artigo e veja qual soa certo.',
      apoio(
        'Antes de responder · Gênero dos substantivos',
        'O artigo O acompanha muitos substantivos masculinos, como o lápis e o menino. O artigo A acompanha muitos femininos, como a régua e a menina. Alguns nomes têm duas formas, como menino e menina. Os nomes de objetos também têm gênero.'
      )
    ),
    questao(
      19,
      'Palavras ao contrário',
      'Monte três palavras tocando nas letras. Toque numa letra colocada para retirá-la. Escolha a escrita da quarta palavra. Depois classifique todas.',
      [
        letras('A. Vire OTAP do fim para o começo.', 'PATO', 'ATOP'),
        opcao('B. Como fica ASAC do fim para o começo?', 'CASA', ['SACA', 'CASA', 'ASAC']),
        letras('C. Vire ORVIL do fim para o começo.', 'LIVRO', 'VORIL'),
        letras('D. Vire ALOM do fim para o começo.', 'MOLA', 'LAOM'),
        opcao('E. PATO', 'Masculino', ['Feminino', 'Masculino']),
        opcao('F. CASA', 'Feminino', ['Feminino', 'Masculino']),
        opcao('G. LIVRO', 'Masculino', genero),
        opcao('H. MOLA', 'Feminino', genero),
      ],
      'Comece pela última letra da palavra ao contrário. Para classificar, diga a palavra com O ou A.',
      { tipo: 'misto' }
    ),
    questao(
      20,
      'Forme os pares',
      'Use o banco para escrever o feminino. Nos dois últimos itens, troque o artigo também.',
      [
        campo('A. irmão →', 'irmã', { acentuacaoObrigatoria: true }),
        campo('B. avô →', 'avó', { acentuacaoObrigatoria: true }),
        campo('C. coelho →', 'coelha'),
        campo('D. vizinho →', 'vizinha'),
        campo('E. cantor →', 'cantora'),
        campo('F. O amigo →', 'a amiga'),
        campo('G. O gato →', 'a gata'),
      ],
      'Nos itens F e G, confira as duas palavras: o artigo e o substantivo.',
      apoio('Banco de palavras', 'vizinha · avó · cantora · coelha · irmã')
    ),
    questao(
      21,
      'Nomes próprios e gênero',
      'Classifique os nomes da cena. Depois leia o título do livro e responda.',
      [
        opcao('A1. Miguel', 'Masculino', ['Feminino', 'Masculino']),
        opcao('A2. Beatriz', 'Feminino', ['Feminino', 'Masculino']),
        opcao('A3. Rafael', 'Masculino', genero),
        opcao('A4. Luísa', 'Feminino', genero),
        opcao('B1. Qual é o substantivo comum masculino do título?', 'cachorro', [
          'Helena',
          'cachorro',
          'de',
        ]),
        opcao('B2. Qual é o substantivo próprio feminino do título?', 'Helena', [
          'Helena',
          'O',
          'cachorro',
        ]),
        opcao('C. Como separamos “mochila” em sílabas?', 'MO — CHI — LA', [
          'MOC — HI — LA',
          'MO — CHIL — A',
          'MO — CHI — LA',
        ]),
        opcao('D. Qual é o gênero de “mochila”?', 'Feminino', genero),
      ],
      'Use as descrições da cena. Para separar em sílabas, fale “mochila” devagar.',
      apoio(
        'Quatro amigos e um livro',
        'Na cena estão Miguel (menino), Beatriz (menina), Rafael (menino) e Luísa (menina).\n\nTítulo do livro fictício: O cachorro de Helena',
        'amigos',
        'Quatro crianças no pátio, identificadas da esquerda para a direita como Miguel, Beatriz, Rafael e Luísa.'
      )
    ),
    questao(
      22,
      'Observe e conte',
      'Associe cada conjunto à expressão. Depois classifique as expressões.',
      [
        ...[
          ['A', 'A estrela', 'estrela-1', 'Uma figura com cinco pontas.'],
          ['B', 'As estrelas', 'estrela-3', 'Três figuras com cinco pontas.'],
          ['C', 'As bolas', 'bola-2', 'Duas figuras redondas com faixas.'],
          ['D', 'O peixe', 'peixe-1', 'Um animal aquático com cauda e nadadeira.'],
        ].map(([letra, resposta, nome, alt]) =>
          opcao(
            letra + '. Qual expressão combina?',
            resposta,
            ['O peixe', 'As bolas', 'A estrela', 'As estrelas'],
            figura(nome, alt)
          )
        ),
        opcao('E. A estrela', 'Singular', numero),
        opcao('F. As estrelas', 'Plural', numero),
        opcao('G. As bolas', 'Plural', ['Singular', 'Plural']),
        opcao('H. O peixe', 'Singular', ['Singular', 'Plural']),
      ],
      'Conte as figuras. Um só fica no singular. Mais de um fica no plural.',
      apoio(
        'Antes de responder · Um ou mais de um',
        'Singular indica um elemento. Plural indica mais de um. Veja: uma bicicleta e três bicicletas.\n\nO vira OS: o cachorro → os cachorros. A vira AS: a boneca → as bonecas. Muitas palavras ganham S. Outras mudam de outro jeito.',
        'bicicletas',
        'De um lado, uma bicicleta. Do outro, três bicicletas.'
      )
    ),
    questao(
      23,
      'Transforme para o plural',
      'Nos itens A a D, escreva no plural. Nos itens E e F, volte ao singular. Escreva o artigo e o substantivo.',
      [
        campo('A. O copo →', 'os copos', figura('copos', 'Um copo de um lado e três do outro.')),
        campo(
          'B. A janela →',
          'as janelas',
          figura('janelas', 'Uma janela de um lado e três do outro.')
        ),
        campo(
          'C. O brinquedo →',
          'os brinquedos',
          figura('brinquedos', 'Um pião de um lado e três do outro.')
        ),
        campo(
          'D. A mochila →',
          'as mochilas',
          figura('mochilas', 'Uma mochila de um lado e três do outro.')
        ),
        campo('E. As bananas →', 'a banana'),
        campo('F. Os cadernos →', 'o caderno'),
      ],
      'Veja se as duas palavras indicam a mesma quantidade: o artigo e o substantivo.'
    ),
    questao(
      24,
      'Plurais diferentes',
      'Escreva o plural de cada palavra.',
      [
        campo('A. Flor', 'flores'),
        campo('B. Animal', 'animais'),
        campo('C. Pão', 'pães', { acentuacaoObrigatoria: true }),
        campo('D. Coração', 'corações', { acentuacaoObrigatoria: true }),
      ],
      'Primeiro veja como termina cada palavra. Compare flor com cor e animal com jornal. Nas palavras com ÃO, fale o plural em voz alta e confira o til.',
      apoio(
        'Observe o final das palavras',
        'Nem sempre basta colocar S. Veja: cor → cores, jornal → jornais e leão → leões. As palavras com ÃO podem mudar de mais de um jeito.'
      )
    ),
    questao(
      25,
      'Investigando outro livro',
      'Leia a capa. Escolha as palavras do título e classifique cada uma.',
      [
        opcao('A. Qual substantivo está no singular?', 'tartaruga', [
          'coelhos',
          'três',
          'tartaruga',
        ]),
        opcao('B. Qual substantivo está no plural?', 'coelhos', ['coelhos', 'tartaruga', 'uma']),
        opcao('C. Qual é o plural de tartaruga com artigo definido?', 'as tartarugas', [
          'a tartarugas',
          'as tartarugas',
          'as tartaruga',
        ]),
        opcao('D. Qual é o singular de coelhos com artigo definido?', 'o coelho', [
          'os coelho',
          'o coelhos',
          'o coelho',
        ]),
        opcao('E1. tartaruga', 'Comum, feminino e singular', [
          'Comum, feminino e singular',
          'Próprio, feminino e singular',
          'Comum, masculino e plural',
        ]),
        opcao('E2. coelhos', 'Comum, masculino e plural', [
          'Próprio, masculino e plural',
          'Comum, masculino e plural',
          'Comum, feminino e singular',
        ]),
      ],
      'Conte os animais. Depois confira se o artigo e a palavra combinam.',
      apoio(
        'Capa de um livro fictício',
        'Uma tartaruga e três coelhos',
        'capa-animais',
        'No jardim, uma tartaruga verde e três coelhos separados, de cores diferentes.'
      )
    ),
    questao(
      26,
      'Ditado de palavra',
      'Toque em Ouvir palavra e escreva o que você escutou.',
      [campo('Palavra ouvida', 'borboleta')],
      'Ouça novamente e confira se escreveu todas as partes da palavra.',
      {
        ditado: true,
        unidadeDitado: 'palavra',
        cancelarAoTrocarCampo: true,
        sucesso: 'Borboleta é um substantivo comum, feminino e singular.',
      }
    ),
    questao(
      27,
      'Ditado de frase',
      'Toque em Ouvir frase. Escreva a frase completa, com inicial maiúscula e ponto final.',
      [campo('Frase ouvida', 'A menina levou os livros.', { ...maiuscula, fraseCompleta: true })],
      'Ouça outra vez. Confira as palavras, a primeira letra e o sinal do fim.',
      {
        ditado: true,
        unidadeDitado: 'frase',
        cancelarAoTrocarCampo: true,
        sucesso:
          'Menina é um substantivo comum, feminino e singular. Livros é um substantivo comum, masculino e plural.',
      }
    ),
  ];

  window.QuestionariosRevisoes.registrar({
    id: 'alice-gramatica-noticias-substantivos-dezembro-2026',
    aluno: 'alice',
    nome: 'Alice',
    materia: 'Gramática',
    titulo: 'Notícias e desafios de Gramática',
    subtitulo: 'Revisão da prova — dezembro de 2026',
    chave: 'revisoesEscolares.alice.gramatica.noticiasSubstantivosDezembro2026.v1',
    validacaoEstritaEstado: true,
    layout: { desktopAmplo: true },
    modoResponsavel: {
      habilitado: true,
      sessoes: [
        {
          id: 'alice',
          nome: 'Alice',
          principal: true,
          chaveArmazenamento:
            'revisoesEscolares.alice.gramatica.noticiasSubstantivosDezembro2026.v1',
        },
        {
          id: 'responsavel',
          nome: 'Responsável',
          principal: false,
          chaveArmazenamento:
            'revisoesEscolares.alice.gramatica.noticiasSubstantivosDezembro2026.responsavel.v1',
        },
      ],
    },
    resumoFinal:
      'Você leu notícias, estudou nomes, gênero e número e escreveu duas formas de ditado.',
    questoes,
  });
})();
