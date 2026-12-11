(function () {
  'use strict';

  // O motor compara texto e já descarta os espaços externos. Estas são variantes declaradas.
  function variantes(numero) {
    return Array.from({ length: 9 }, (_, zeros) => '0'.repeat(zeros) + numero);
  }

  window.QuestionariosRevisoes.registrar({
    id: 'mariana-matematica-multiplicacao-desafios-dezembro-2026',
    aluno: 'mariana',
    nome: 'Mariana',
    materia: 'Matemática',
    titulo: 'Multiplicação e desafios matemáticos',
    subtitulo: '2º ano · Prova de 11/12/2026 · 30 questões · 82 subitens · 30 pontos',
    chave: 'revisoesEscolares.mariana.matematica.multiplicacaoDesafiosDezembro2026.v1',
    layout: {
      desktopAmplo: true,
    },
    validacaoEstritaEstado: true,
    registrarTentativas: true,
    modoResponsavel: {
      habilitado: true,
      sessoes: [
        {
          id: 'mariana',
          nome: 'Mariana',
          principal: true,
          chaveArmazenamento:
            'revisoesEscolares.mariana.matematica.multiplicacaoDesafiosDezembro2026.v1',
        },
        {
          id: 'responsavel',
          nome: 'Responsável',
          chaveArmazenamento:
            'revisoesEscolares.mariana.matematica.multiplicacaoDesafiosDezembro2026.responsavel.v1',
        },
      ],
    },
    resumoFinal:
      'Você explorou o mundo da multiplicação, resolveu desafios, descobriu padrões e praticou suas continhas. Cada vez que você tenta, pensa, corrige e aprende, fica melhor em Matemática. Continue sendo uma pequena investigadora dos números!',
    questoes: [
      {
        id: 'q01',
        bloco: 'Matemática · Bloco 1 de 6 — Compreendendo a multiplicação',
        titulo: '1. Organizando os brinquedos',
        instrucao: 'Escreva só os números e confira suas respostas.',
        tipo: 'campos',
        leituraTitulo: 'As quatro ideias da multiplicação',
        leitura:
          'Mariana, a multiplicação ajuda a contar objetos, organizar fileiras, descobrir combinações e calcular preços!\n\nGrupos iguais. Três cestas com duas maçãs em cada uma: 2 + 2 + 2 = 6. Podemos escrever 3 × 2 = 6.\n\nLinhas e colunas. Na malha, conte por linhas ou colunas: 2 × 5 = 10 e 5 × 2 = 10.\n\nCombinações. Duas camisetas e dois chapéus diferentes formam quatro combinações: 2 × 2 = 4.\n\nPreços iguais. Se cada caderno custa dois reais, três cadernos custam seis reais: 3 × 2 = 6.\n\nOs fatores são os números que multiplicamos. O produto é o resultado. Em 3 × 5 = 15, os fatores são 3 e 5 e o produto é 15.',
        ilustracaoLeitura:
          '../assets/matematica-multiplicacao-desafios-dezembro-2026/ensino-multiplicacao.svg',
        descricaoIlustracao:
          'Três cestas com duas maçãs em cada. Malha de duas linhas e cinco colunas. Quatro pares diferentes entre duas camisetas e dois chapéus. Três cadernos de R$ 2 cada. No exemplo 3 × 5 = 15, 3 e 5 estão rotulados como fatores e 15 como produto.',
        partes: [
          {
            titulo: 'Observe as caixas de carrinhos',
            quantidade: 3,
            imagem: '../assets/matematica-multiplicacao-desafios-dezembro-2026/q01.svg',
            imagemAlt:
              'Caixas separadas. De cima para baixo e da esquerda para a direita, há três caixas na primeira fileira e duas na segunda. Cada caixa tem uma fileira de três carrinhos.',
            apoio:
              'As crianças estão organizando os carrinhos da brinquedoteca. Cada criança recebeu uma caixa com a mesma quantidade de carrinhos. Observe as caixas.',
          },
        ],
        itens: [
          {
            id: 'q01a',
            pergunta: 'a) Quantas caixas de carrinhos existem? (caixas)',
            feedbackErros: {
              palavras: 'Conte apenas as caixas.',
            },
            respostas: variantes(5),
          },
          {
            id: 'q01b',
            pergunta: 'b) Quantos carrinhos há em cada caixa? (carrinhos)',
            feedbackErros: {
              palavras: 'Observe uma única caixa.',
            },
            respostas: variantes(3),
          },
          {
            id: 'q01c',
            pergunta: 'c) Quantos carrinhos existem ao todo? (carrinhos)',
            feedbackErros: {
              palavras:
                'Some a quantidade de carrinhos de cada caixa ou utilize uma multiplicação.',
            },
            respostas: variantes(15),
          },
        ],
        dica: 'Conte apenas as caixas. Observe uma única caixa. Some a quantidade de carrinhos de cada caixa ou utilize uma multiplicação.',
        sucesso:
          'Você encontrou cinco grupos de três carrinhos. Podemos calcular o total fazendo 3 + 3 + 3 + 3 + 3 ou 5 × 3.',
      },
      {
        id: 'q02',
        bloco: 'Matemática · Bloco 1 de 6 — Compreendendo a multiplicação',
        titulo: '2. Da adição à multiplicação',
        instrucao: 'Resolva os itens e confira suas respostas.',
        tipo: 'opcoes',
        leituraTitulo: 'Leia para aprender',
        leitura:
          'Quando somamos várias parcelas iguais, podemos representar essa adição por uma multiplicação. Observe as adições e escolha as multiplicações que as representam.',
        itens: [
          {
            id: 'q02a',
            pergunta: 'a) Qual multiplicação representa 6 + 6 + 6?',
            feedbackErros: {
              palavras: 'Conte quantas vezes o número 6 aparece.',
            },
            opcoes: ['A) 6 × 6', 'B) 3 × 6', 'C) 3 × 3'],
            respostas: ['B) 3 × 6'],
          },
          {
            id: 'q02b',
            pergunta: 'b) Qual multiplicação representa 4 + 4 + 4 + 4 + 4?',
            feedbackErros: {
              palavras: 'Descubra quantos grupos de quatro existem.',
            },
            opcoes: ['A) 4 × 4', 'B) 5 × 5', 'C) 5 × 4'],
            respostas: ['C) 5 × 4'],
          },
          {
            id: 'q02c',
            pergunta: 'c) Observe 4 × 7 = 28. Quais são os fatores e o produto?',
            feedbackErros: {
              palavras:
                'Os fatores são os números multiplicados, e o produto aparece depois do sinal de igualdade.',
            },
            opcoes: [
              'A) Fatores: 4 e 7. Produto: 28.',
              'B) Fatores: 7 e 28. Produto: 4.',
              'C) Fatores: 4 e 28. Produto: 7.',
            ],
            respostas: ['A) Fatores: 4 e 7. Produto: 28.'],
          },
        ],
        opcoesReversiveis: true,
        dica: 'Conte quantas vezes o número 6 aparece. Descubra quantos grupos de quatro existem. Os fatores são os números multiplicados, e o produto aparece depois do sinal de igualdade.',
        sucesso:
          'A multiplicação é uma maneira mais rápida de representar uma adição de parcelas iguais. Os números multiplicados recebem o nome de fatores.',
      },
      {
        id: 'q03',
        bloco: 'Matemática · Bloco 1 de 6 — Compreendendo a multiplicação',
        titulo: '3. O cinema das crianças',
        instrucao: 'Escreva só os números e confira suas respostas.',
        tipo: 'campos',
        leituraTitulo: 'Leia para aprender',
        leitura:
          'Uma pequena sala de cinema foi preparada para receber as crianças. As poltronas estão organizadas em fileiras horizontais e colunas verticais. Observe.',
        ilustracaoLeitura: '../assets/matematica-multiplicacao-desafios-dezembro-2026/q03.svg',
        descricaoIlustracao:
          'A tela fica no alto. Abaixo dela, quatro fileiras horizontais com seis poltronas idênticas em cada uma, alinhadas em colunas.',
        itens: [
          {
            id: 'q03a',
            pergunta: 'a) Quantas fileiras horizontais existem? (fileiras)',
            feedbackErros: {
              palavras: 'Conte as fileiras horizontais, uma abaixo da outra.',
            },
            respostas: variantes(4),
          },
          {
            id: 'q03b',
            pergunta: 'b) Quantas colunas verticais existem? (colunas)',
            feedbackErros: {
              palavras: 'Conte as colunas que vão da frente para o fundo.',
            },
            respostas: variantes(6),
          },
          {
            id: 'q03c',
            pergunta: 'c) Quantas poltronas existem ao todo? (poltronas)',
            feedbackErros: {
              palavras:
                'Multiplique o número de fileiras pela quantidade de poltronas em cada fileira.',
            },
            respostas: variantes(24),
          },
        ],
        dica: 'Conte as fileiras horizontais, uma abaixo da outra. Conte as colunas que vão da frente para o fundo. Multiplique o número de fileiras pela quantidade de poltronas em cada fileira.',
        sucesso:
          'Quatro fileiras com seis poltronas formam a mesma quantidade que seis colunas com quatro poltronas. 4 × 6 = 6 × 4 = 24. Quando trocamos a ordem dos fatores, o produto continua igual.',
      },
      {
        id: 'q04',
        bloco: 'Matemática · Bloco 1 de 6 — Compreendendo a multiplicação',
        titulo: '4. Montando combinações de roupas',
        instrucao: 'Resolva os itens e confira suas respostas.',
        tipo: 'misto',
        leituraTitulo: 'Leia para aprender',
        leitura:
          'Clara vai passear e precisa escolher uma camiseta e um short. Ela possui duas camisetas (vermelha e azul) e três shorts (bege, verde e cinza). Observe as peças.',
        ilustracaoLeitura: '../assets/matematica-multiplicacao-desafios-dezembro-2026/q04.svg',
        descricaoIlustracao:
          'Camisetas vermelha e azul. Shorts bege, verde e cinza. Uma peça de cada tipo e cor indicada.',
        itens: [
          {
            id: 'q04a',
            pergunta:
              'a) Quantas combinações diferentes Clara pode formar usando uma camiseta e um short?',
            feedbackErros: {
              palavras: 'Cada camiseta pode ser combinada com todos os shorts.',
            },
            opcoes: ['5 combinações', '6 combinações', '8 combinações'],
            respostas: ['6 combinações'],
          },
          {
            id: 'q04b',
            pergunta:
              'b) Marque todas as combinações que Clara realmente pode usar, sem marcar nenhuma que tenha uma peça que ela não possui.',
            feedbackErros: {
              palavras:
                'Verifique se as duas peças de cada combinação realmente pertencem ao guarda-roupa.',
            },
            tipo: 'selecao',
            opcoes: [
              'Camiseta azul + short cinza.',
              'Camiseta vermelha + short preto.',
              'Camiseta vermelha + short verde.',
              'Camiseta azul + short bege.',
              'Camiseta amarela + short cinza.',
              'Camiseta vermelha + short bege.',
              'Camiseta azul + short verde.',
              'Camiseta vermelha + short cinza.',
            ],
            respostas: [
              'Camiseta azul + short cinza.',
              'Camiseta vermelha + short verde.',
              'Camiseta azul + short bege.',
              'Camiseta vermelha + short bege.',
              'Camiseta azul + short verde.',
              'Camiseta vermelha + short cinza.',
            ],
          },
        ],
        opcoesReversiveis: true,
        dica: 'Cada camiseta pode ser combinada com todos os shorts. Verifique se as duas peças de cada combinação realmente pertencem ao guarda-roupa.',
        sucesso:
          'Duas camisetas combinadas com três shorts formam seis maneiras diferentes de se vestir. Não precisamos repetir uma combinação para descobrir o total.',
      },
      {
        id: 'q05',
        bloco: 'Matemática · Bloco 1 de 6 — Compreendendo a multiplicação',
        titulo: '5. Compras na papelaria',
        instrucao: 'Escreva só os números e confira suas respostas.',
        tipo: 'campos',
        leituraTitulo: 'Leia para aprender',
        leitura:
          'Cada caixa de lápis de cor custa 4 reais. Na tabela, uma caixa custa R$ 4 e quatro caixas custam R$ 16. Complete as lacunas de duas, três e cinco caixas.',
        ilustracaoLeitura: '../assets/matematica-multiplicacao-desafios-dezembro-2026/q05.svg',
        descricaoIlustracao:
          'Tabela de preços. Uma caixa: R$ 4. Duas caixas: lacuna a. Três caixas: lacuna b. Quatro caixas: R$ 16. Cinco caixas: lacuna c.',
        itens: [
          {
            id: 'q05a',
            pergunta: 'a) Quanto custam duas caixas? (reais)',
            feedbackErros: {
              palavras: 'Some o preço de duas caixas.',
            },
            respostas: variantes(8),
          },
          {
            id: 'q05b',
            pergunta: 'b) Quanto custam três caixas? (reais)',
            feedbackErros: {
              palavras: 'Conte de quatro em quatro três vezes.',
            },
            respostas: variantes(12),
          },
          {
            id: 'q05c',
            pergunta: 'c) Quanto custam cinco caixas? (reais)',
            feedbackErros: {
              palavras: 'Acrescente o preço de mais uma caixa ao valor de quatro caixas.',
            },
            respostas: variantes(20),
          },
        ],
        dica: 'Some o preço de duas caixas. Conte de quatro em quatro três vezes. Acrescente o preço de mais uma caixa ao valor de quatro caixas.',
        sucesso:
          'Como cada caixa custa quatro reais, o preço total aumenta quatro reais sempre que compramos mais uma caixa.',
      },
      {
        id: 'q06',
        bloco: 'Matemática · Bloco 1 de 6 — Compreendendo a multiplicação',
        titulo: '6. Preparando refresco',
        instrucao: 'Escreva só os números e confira suas respostas.',
        tipo: 'campos',
        leituraTitulo: 'Leia para aprender',
        leitura:
          'Uma família vai preparar refresco para uma festa. Para preparar uma jarra, utiliza dois copos de suco concentrado e três copos de água. Todos os copos têm o mesmo tamanho. A família deseja preparar quatro jarras, mantendo a mesma receita. Considere que a mistura não perde líquido.',
        ilustracaoLeitura: '../assets/matematica-multiplicacao-desafios-dezembro-2026/q06.svg',
        descricaoIlustracao:
          'Dois copos de concentrado e três copos de água, com o mesmo tamanho e nível, apontam para uma jarra.',
        itens: [
          {
            id: 'q06a',
            pergunta: 'a) Quantos copos de água serão necessários? (copos)',
            feedbackErros: {
              palavras: 'Cada jarra precisa da mesma quantidade de água.',
            },
            respostas: variantes(12),
          },
          {
            id: 'q06b',
            pergunta: 'b) Quantos copos de refresco serão obtidos ao todo? (copos)',
            feedbackErros: {
              palavras:
                'Descubra quantos copos formam uma jarra completa e repita essa quantidade quatro vezes.',
            },
            respostas: variantes(20),
          },
        ],
        dica: 'Cada jarra precisa da mesma quantidade de água. Descubra quantos copos formam uma jarra completa e repita essa quantidade quatro vezes.',
        sucesso:
          'Para preparar quatro jarras, precisamos repetir a receita quatro vezes. A multiplicação ajuda a manter as proporções.',
      },
      {
        id: 'q07',
        bloco: 'Matemática · Bloco 2 de 6 — Tabuadas, dobro e triplo',
        titulo: '7. Saltos de 2 e de 3',
        instrucao: 'Escreva só os números e confira suas respostas.',
        tipo: 'campos',
        leituraTitulo: 'Encontre os padrões',
        leitura:
          'Mariana, conte de dois em dois, de três em três, de quatro em quatro e de cinco em cinco.\n\nNa tabuada do 2, acrescente dois a cada salto. Na do 3, acrescente três. Na do 4, você pode calcular o dobro do dobro. Os resultados da tabuada do 5 terminam em zero ou cinco.\n\nFaça uma pausa se precisar.\n\nDois coelhinhos estão brincando de pular sobre uma trilha de números. O primeiro avança de dois em dois. O segundo avança de três em três.',
        itens: [
          {
            id: 'q07a',
            pergunta: 'a) Complete a trilha do primeiro coelhinho: 2 — 4 — 6 — 8 — ____ — 12 — 14.',
            feedbackErros: {
              palavras: 'Acrescente dois ao número anterior.',
            },
            imagem: '../assets/matematica-multiplicacao-desafios-dezembro-2026/q07a.svg',
            imagemAlt: 'Sete casas: 2, 4, 6, 8, lacuna, 12, 14.',
            respostas: variantes(10),
          },
          {
            id: 'q07b',
            pergunta: 'b) Complete a trilha do segundo coelhinho: 3 — 6 — 9 — 12 — 15 — ____ — 21.',
            feedbackErros: {
              palavras: 'Acrescente três ao número anterior.',
            },
            imagem: '../assets/matematica-multiplicacao-desafios-dezembro-2026/q07b.svg',
            imagemAlt: 'Sete casas: 3, 6, 9, 12, 15, lacuna, 21.',
            respostas: variantes(18),
          },
          {
            id: 'q07c',
            pergunta: 'c) Agora calcule mentalmente: 2 × 8 = ?',
            feedbackErros: {
              palavras: 'Pense em duas quantidades iguais a oito.',
            },
            respostas: variantes(16),
          },
        ],
        dica: 'Acrescente dois ao número anterior. Acrescente três ao número anterior. Pense em duas quantidades iguais a oito.',
        sucesso:
          'As tabuadas seguem padrões. Descobrir esses padrões ajuda a calcular sem precisar decorar todos os resultados separadamente.',
      },
      {
        id: 'q08',
        bloco: 'Matemática · Bloco 2 de 6 — Tabuadas, dobro e triplo',
        titulo: '8. Descobrindo o dobro',
        instrucao: 'Resolva os itens e confira suas respostas.',
        tipo: 'opcoes',
        leituraTitulo: 'Leia para aprender',
        leitura:
          'Vamos lembrar: o dobro de uma quantidade é essa mesma quantidade repetida duas vezes. Por exemplo, o dobro de quatro é oito.',
        ilustracaoLeitura:
          '../assets/matematica-multiplicacao-desafios-dezembro-2026/q08-dobro.svg',
        descricaoIlustracao:
          'Quatro peças antes da seta. Depois dela, dois grupos de quatro peças, um abaixo do outro.',
        partes: [
          {
            titulo: 'O dobro de uma quantidade',
            quantidade: 2,
          },
          {
            titulo: 'O dobro na carteira',
            quantidade: 1,
            imagem: '../assets/matematica-multiplicacao-desafios-dezembro-2026/q08c.svg',
            imagemAlt:
              'Carteira inicial: cédulas de R$ 10 e R$ 2. Carteira A: R$ 10, R$ 10, R$ 2 e R$ 2. B: R$ 10, R$ 5 e R$ 5. C: R$ 20, R$ 5 e R$ 2.',
          },
        ],
        itens: [
          {
            id: 'q08a',
            pergunta:
              'a) Sofia tem nove adesivos. Sua irmã tem o dobro dessa quantidade. Quantos adesivos a irmã possui?',
            feedbackErros: {
              palavras: 'Pense em dois grupos de nove.',
            },
            opcoes: ['18 adesivos', '16 adesivos', '20 adesivos'],
            respostas: ['18 adesivos'],
          },
          {
            id: 'q08b',
            pergunta:
              'b) Miguel guardou sete reais em seu cofrinho. No dia seguinte, conseguiu guardar o dobro dessa quantia. Quantos reais ele guardou no segundo dia?',
            feedbackErros: {
              palavras: 'Some sete reais a mais sete reais.',
            },
            opcoes: ['9 reais', '21 reais', '14 reais'],
            respostas: ['14 reais'],
          },
          {
            id: 'q08c',
            pergunta:
              'c) Observe esta carteira, que contém 12 reais. Qual carteira possui o dobro desse valor?',
            feedbackErros: {
              palavras: 'Descubra o dobro de 12 e depois some as cédulas de cada carteira.',
            },
            opcoes: ['A) Carteira A.', 'B) Carteira B.', 'C) Carteira C.'],
            respostas: ['A) Carteira A.'],
          },
        ],
        opcoesReversiveis: true,
        dica: 'Pense em dois grupos de nove. Some sete reais a mais sete reais. Descubra o dobro de 12 e depois some as cédulas de cada carteira.',
        sucesso:
          'Para descobrir o dobro de uma quantidade, multiplicamos essa quantidade por dois. Essa estratégia funciona com objetos, números e dinheiro.',
      },
      {
        id: 'q09',
        bloco: 'Matemática · Bloco 2 de 6 — Tabuadas, dobro e triplo',
        titulo: '9. A tabuada do 3',
        instrucao: 'Escreva só os números e confira suas respostas.',
        tipo: 'campos',
        itens: [
          {
            id: 'q09a',
            pergunta:
              'a) Uma joaninha tem três caixas de brinquedos, com quatro bolinhas em cada uma. Quantas bolinhas ela possui ao todo? (bolinhas)',
            feedbackErros: {
              palavras: 'Some quatro três vezes.',
            },
            imagem: '../assets/matematica-multiplicacao-desafios-dezembro-2026/q09a.svg',
            imagemAlt:
              'Uma joaninha ao lado de três caixas, cada uma com uma fileira de quatro bolinhas.',
            respostas: variantes(12),
          },
          {
            id: 'q09b',
            pergunta:
              'b) Três crianças receberam sete figurinhas cada uma. Quantas figurinhas foram distribuídas? (figurinhas)',
            feedbackErros: {
              palavras: 'Faça três grupos de sete.',
            },
            respostas: variantes(21),
          },
          {
            id: 'q09c',
            pergunta: 'c) Calcule mentalmente: 3 × 9 = ?',
            feedbackErros: {
              palavras: 'Se precisar, conte de três em três até completar nove saltos.',
            },
            respostas: variantes(27),
          },
        ],
        dica: 'Some quatro três vezes. Faça três grupos de sete. Se precisar, conte de três em três até completar nove saltos.',
        sucesso:
          'Multiplicar por três significa trabalhar com três repetições de uma mesma quantidade ou contar em grupos de três.',
      },
      {
        id: 'q10',
        bloco: 'Matemática · Bloco 2 de 6 — Tabuadas, dobro e triplo',
        titulo: '10. Descobrindo o triplo',
        instrucao: 'Escreva só os números e confira suas respostas.',
        tipo: 'campos',
        leituraTitulo: 'Leia para aprender',
        leitura:
          'Vamos lembrar: o triplo de uma quantidade corresponde a três vezes essa quantidade. O triplo de dois é seis. 2 + 2 + 2 = 6.',
        ilustracaoLeitura: '../assets/matematica-multiplicacao-desafios-dezembro-2026/q10.svg',
        descricaoIlustracao: 'Dois blocos antes da seta. Depois dela, três grupos de dois blocos.',
        partes: [
          {
            titulo: 'Banco de números',
            quantidade: 2,
            apoio: 'Use os valores deste banco: 24, 18, 27, 21.',
          },
          {
            titulo: 'O triplo em reais',
            quantidade: 1,
          },
        ],
        itens: [
          {
            id: 'q10a',
            pergunta: 'a) Qual é o triplo de 7?',
            feedbackErros: {
              palavras: 'Repita o número sete três vezes.',
            },
            respostas: variantes(21),
          },
          {
            id: 'q10b',
            pergunta: 'b) Qual é o triplo de 8?',
            feedbackErros: {
              palavras: 'Calcule três grupos de oito.',
            },
            respostas: variantes(24),
          },
          {
            id: 'q10c',
            pergunta:
              'c) Uma menina possui seis reais. Sua avó possui o triplo dessa quantia. Quantos reais a avó possui? (reais)',
            feedbackErros: {
              palavras: 'A palavra triplo indica que devemos multiplicar por três.',
            },
            respostas: variantes(18),
          },
        ],
        dica: 'Repita o número sete três vezes. Calcule três grupos de oito. A palavra triplo indica que devemos multiplicar por três.',
        sucesso:
          'Dobro e triplo são diferentes. O dobro repete uma quantidade duas vezes; o triplo repete essa quantidade três vezes.',
      },
      {
        id: 'q11',
        bloco: 'Matemática · Bloco 2 de 6 — Tabuadas, dobro e triplo',
        titulo: '11. Construindo retângulos',
        instrucao: 'Resolva os itens e confira suas respostas.',
        tipo: 'opcoes',
        leituraTitulo: 'Leia para aprender',
        leitura:
          'Um robô está organizando quadradinhos coloridos em um painel. Ele precisa montar um retângulo com quatro fileiras horizontais e sete quadradinhos em cada fileira.',
        partes: [
          {
            titulo: 'O primeiro painel',
            quantidade: 1,
            imagem: '../assets/matematica-multiplicacao-desafios-dezembro-2026/q11a.svg',
            imagemAlt:
              'Painel A: quatro fileiras de seis quadradinhos. Painel B: sete fileiras de quatro. Painel C: quatro fileiras de sete. Todos os quadradinhos têm o mesmo tamanho.',
          },
          {
            titulo: 'Outro painel',
            quantidade: 1,
          },
          {
            titulo: 'Um terceiro painel',
            quantidade: 1,
            apoio: 'Use as quantidades deste enunciado para calcular.',
          },
        ],
        itens: [
          {
            id: 'q11a',
            pergunta: 'a) Qual painel o robô deve construir?',
            feedbackErros: {
              palavras:
                'Conte primeiro as fileiras horizontais e depois os quadradinhos de uma fileira.',
            },
            opcoes: ['A) Painel A.', 'B) Painel B.', 'C) Painel C.'],
            respostas: ['C) Painel C.'],
          },
          {
            id: 'q11b',
            pergunta:
              'b) Em outro painel, o robô montou quatro fileiras com nove quadradinhos em cada uma. Quantos quadradinhos ele utilizou?',
            feedbackErros: {
              palavras: 'Calcule quatro vezes nove.',
            },
            opcoes: ['32 quadradinhos', '36 quadradinhos', '40 quadradinhos'],
            respostas: ['36 quadradinhos'],
          },
          {
            id: 'q11c',
            pergunta:
              'c) Em um terceiro painel, existem quatro fileiras com seis quadradinhos cada uma. Quantos quadradinhos existem nesse painel?',
            feedbackErros: {
              palavras: 'Some seis quatro vezes.',
            },
            opcoes: ['24 quadradinhos', '20 quadradinhos', '28 quadradinhos'],
            respostas: ['24 quadradinhos'],
          },
        ],
        opcoesReversiveis: true,
        dica: 'Conte primeiro as fileiras horizontais e depois os quadradinhos de uma fileira. Calcule quatro vezes nove. Some seis quatro vezes.',
        sucesso:
          'Uma multiplicação pode ser representada por uma malha quadriculada. Trocar a ordem dos fatores conserva o total, mas pode mudar a disposição das fileiras e colunas.',
      },
      {
        id: 'q12',
        bloco: 'Matemática · Bloco 2 de 6 — Tabuadas, dobro e triplo',
        titulo: '12. Contando de 5 em 5',
        instrucao: 'Escreva só os números e confira suas respostas.',
        tipo: 'campos',
        leituraTitulo: 'Leia para aprender',
        leitura:
          'Os números da tabuada do cinco seguem um padrão muito interessante. Seus resultados terminam em cinco ou zero.',
        itens: [
          {
            id: 'q12a',
            pergunta: 'a) Complete a sequência: 5 — 10 — 15 — 20 — ____ — 30.',
            feedbackErros: {
              palavras: 'Acrescente cinco ao número anterior.',
            },
            imagem: '../assets/matematica-multiplicacao-desafios-dezembro-2026/q12a.svg',
            imagemAlt: 'Seis casas: 5, 10, 15, 20, lacuna, 30.',
            respostas: variantes(25),
          },
          {
            id: 'q12b',
            pergunta:
              'b) Cinco pacotes possuem oito biscoitos cada um. Quantos biscoitos existem ao todo? (biscoitos)',
            feedbackErros: {
              palavras: 'São cinco grupos de oito.',
            },
            respostas: variantes(40),
          },
          {
            id: 'q12c',
            pergunta: 'c) Calcule: 5 × 9 = ?',
            feedbackErros: {
              palavras: 'Conte de cinco em cinco até o nono salto.',
            },
            respostas: variantes(45),
          },
        ],
        dica: 'Acrescente cinco ao número anterior. São cinco grupos de oito. Conte de cinco em cinco até o nono salto.',
        sucesso:
          'Contar de cinco em cinco é uma estratégia para encontrar os resultados da tabuada do cinco.',
      },
      {
        id: 'q13',
        bloco: 'Matemática · Bloco 2 de 6 — Tabuadas, dobro e triplo',
        titulo: '13. O número misterioso',
        instrucao: 'Escreva só os números e confira suas respostas.',
        tipo: 'campos',
        leituraTitulo: 'Leia para aprender',
        leitura:
          'Leia para aprender: quando multiplicamos qualquer número por zero, o resultado é zero. Imagine três caixas vazias. Mesmo tendo três caixas, não existe nenhum brinquedo dentro delas. 3 × 0 = 0.\n\nTambém podemos encontrar um número que está faltando em uma multiplicação, usando a tabuada. Por exemplo: 2 × ____ = 8. Precisamos descobrir qual número multiplicado por dois resulta em oito. Agora é sua vez!',
        ilustracaoLeitura: '../assets/matematica-multiplicacao-desafios-dezembro-2026/q13.svg',
        descricaoIlustracao: 'Três caixas vazias ilustram o exemplo de multiplicar por zero.',
        itens: [
          {
            id: 'q13a',
            pergunta: 'a) 4 × 0 = ?',
            feedbackErros: {
              palavras: 'Imagine quatro caixas sem nenhum objeto.',
            },
            respostas: variantes(0),
          },
          {
            id: 'q13b',
            pergunta: 'b) 5 × ____ = 35.',
            feedbackErros: {
              palavras: 'Conte de cinco em cinco até chegar a 35.',
            },
            respostas: variantes(7),
          },
          {
            id: 'q13c',
            pergunta: 'c) 4 × ____ = 32.',
            feedbackErros: {
              palavras: 'Descubra quantos grupos de quatro formam 32.',
            },
            respostas: variantes(8),
          },
        ],
        dica: 'Imagine quatro caixas sem nenhum objeto. Conte de cinco em cinco até chegar a 35. Descubra quantos grupos de quatro formam 32.',
        sucesso:
          'Multiplicar por zero produz zero. Quando um fator está faltando, podemos utilizar a tabuada ou contar em grupos até encontrar o número desconhecido.',
      },
      {
        id: 'q14',
        bloco: 'Matemática · Bloco 2 de 6 — Tabuadas, dobro e triplo',
        titulo: '14. Desafio das quatro tabuadas',
        instrucao: 'Escreva só os números e confira suas respostas.',
        tipo: 'campos',
        leituraTitulo: 'Leia para aprender',
        leitura:
          'Agora vamos misturar as quatro tabuadas que você estudou. Resolva de memória ou faça as contas em uma folha.',
        itens: [
          {
            id: 'q14a',
            pergunta: 'a) 2 × 9 = ?',
            feedbackErros: {
              palavras: 'Descubra o dobro de nove.',
            },
            respostas: variantes(18),
          },
          {
            id: 'q14b',
            pergunta: 'b) 3 × 8 = ?',
            feedbackErros: {
              palavras: 'Pense em três grupos de oito.',
            },
            respostas: variantes(24),
          },
          {
            id: 'q14c',
            pergunta: 'c) 4 × 8 = ?',
            feedbackErros: {
              palavras: 'Pense no dobro do dobro de oito.',
            },
            respostas: variantes(32),
          },
          {
            id: 'q14d',
            pergunta: 'd) 5 × 10 = ?',
            feedbackErros: {
              palavras: 'Conte dez grupos de cinco.',
            },
            respostas: variantes(50),
          },
        ],
        dica: 'Descubra o dobro de nove. Pense em três grupos de oito. Pense no dobro do dobro de oito. Conte dez grupos de cinco.',
        sucesso:
          'As tabuadas ficam mais fáceis quando utilizamos estratégias como dobro, triplo, contagem em grupos e multiplicação por dez.',
      },
      {
        id: 'q15',
        bloco: 'Matemática · Bloco 3 de 6 — Raciocínio matemático e interpretação',
        titulo: '15. As caixas misteriosas',
        instrucao: 'Escreva só os números e confira suas respostas.',
        tipo: 'campos',
        leituraTitulo: 'Procure o fator que falta',
        leitura:
          'Use os grupos iguais para investigar. Faça uma pausa se precisar.\n\nNa fábrica de brinquedos, todos os produtos precisam ser distribuídos igualmente entre as embalagens.\n\nVamos lembrar: se temos dez lápis e queremos guardá-los em duas caixas iguais, precisamos descobrir qual número, multiplicado por dois, resulta em dez. Assim, podemos descobrir a quantidade que existe em cada caixa.',
        ilustracaoLeitura: '../assets/matematica-multiplicacao-desafios-dezembro-2026/q15.svg',
        descricaoIlustracao: 'Três caixas fechadas, cada uma marcada por um ponto de interrogação.',
        itens: [
          {
            id: 'q15a',
            pergunta:
              'a) Uma funcionária guardou 21 brinquedos em três caixas iguais. Todas receberam a mesma quantidade. Quantos brinquedos foram guardados em cada caixa? (brinquedos)',
            feedbackErros: {
              palavras: 'Descubra qual número multiplicado por três resulta em 21.',
            },
            respostas: variantes(7),
          },
          {
            id: 'q15b',
            pergunta:
              'b) Outro funcionário distribuiu 36 bolinhas igualmente entre quatro sacolas. Quantas bolinhas foram colocadas em cada sacola? (bolinhas)',
            feedbackErros: {
              palavras: 'Procure um número que, repetido quatro vezes, forme 36.',
            },
            respostas: variantes(9),
          },
        ],
        dica: 'Descubra qual número multiplicado por três resulta em 21. Procure um número que, repetido quatro vezes, forme 36.',
        sucesso:
          'Quando conhecemos o total e a quantidade de grupos iguais, podemos utilizar a multiplicação para descobrir quantos elementos existem em cada grupo.',
      },
      {
        id: 'q16',
        bloco: 'Matemática · Bloco 3 de 6 — Raciocínio matemático e interpretação',
        titulo: '16. A loja de brinquedos',
        instrucao: 'Resolva os itens e confira suas respostas.',
        tipo: 'opcoes',
        leituraTitulo: 'Leia para aprender',
        leitura:
          'Uma estratégia para calcular números maiores: separar dezenas e unidades. Para calcular duas vezes 13, pense assim: 13 = 10 + 3. Depois, 10 + 10 + 3 + 3 = 20 + 6 = 26.',
        ilustracaoLeitura:
          '../assets/matematica-multiplicacao-desafios-dezembro-2026/q16-exemplo.svg',
        descricaoIlustracao:
          'Duas áreas iguais, cada uma com uma barra de dez células e três cubinhos.',
        partes: [
          {
            titulo: 'A compra de Pedro',
            quantidade: 2,
            apoio: 'Pedro comprou três brinquedos iguais. Cada brinquedo custou 16 reais.',
            imagem: '../assets/matematica-multiplicacao-desafios-dezembro-2026/q16-compra.svg',
            imagemAlt: 'Carrinho de brinquedo com etiqueta R$ 16 por unidade.',
          },
        ],
        itens: [
          {
            id: 'q16a',
            pergunta:
              'a) Qual estratégia permite calcular corretamente o preço total dos três brinquedos?',
            feedbackErros: {
              palavras: 'Cada brinquedo custa uma dezena e seis unidades.',
            },
            opcoes: [
              'A) Multiplicar 10 por 3, multiplicar 6 por 3 e somar os resultados.',
              'B) Multiplicar 10 por 3 e acrescentar apenas 6.',
              'C) Somar 16 com 3.',
            ],
            respostas: ['A) Multiplicar 10 por 3, multiplicar 6 por 3 e somar os resultados.'],
          },
          {
            id: 'q16b',
            pergunta: 'b) Quanto Pedro pagou pelos três brinquedos?',
            feedbackErros: {
              palavras:
                'Calcule o valor de três dezenas e depois o valor de três grupos de seis unidades.',
            },
            opcoes: ['38 reais', '36 reais', '48 reais'],
            respostas: ['48 reais'],
          },
        ],
        opcoesReversiveis: true,
        dica: 'Cada brinquedo custa uma dezena e seis unidades. Calcule o valor de três dezenas e depois o valor de três grupos de seis unidades.',
        sucesso:
          'Podemos decompor 16 em 10 + 6. Dessa maneira, calculamos separadamente as dezenas e unidades: 3 × 16 = 30 + 18 = 48. Essa estratégia ajuda a resolver multiplicações maiores sem precisar aprender um algoritmo novo.',
      },
      {
        id: 'q17',
        bloco: 'Matemática · Bloco 3 de 6 — Raciocínio matemático e interpretação',
        titulo: '17. A calculadora com uma tecla quebrada',
        instrucao: 'Resolva os itens e confira suas respostas.',
        tipo: 'opcoes',
        leituraTitulo: 'Leia para aprender',
        leitura:
          'A tecla de multiplicação da calculadora de Laura parou de funcionar. Mesmo assim, ela precisa calcular quatro vezes sete.',
        ilustracaoLeitura: '../assets/matematica-multiplicacao-desafios-dezembro-2026/q17.svg',
        descricaoIlustracao: 'Calculadora com visor vazio e tecla × marcada como quebrada.',
        itens: [
          {
            id: 'q17a',
            pergunta: 'a) Qual adição Laura pode digitar para encontrar o resultado correto?',
            feedbackErros: {
              palavras: 'Quatro vezes sete significa repetir o sete quatro vezes.',
            },
            opcoes: ['A) 4 + 7', 'B) 7 + 7 + 7 + 7', 'C) 4 + 4 + 4 + 4'],
            respostas: ['B) 7 + 7 + 7 + 7'],
          },
          {
            id: 'q17b',
            pergunta: 'b) Seu amigo Pedro digitou 7 + 7 + 7. Por que a conta dele está incorreta?',
            feedbackErros: {
              palavras:
                'Compare o número de parcelas utilizadas por Pedro com a quantidade de repetições solicitada.',
            },
            opcoes: [
              'A) Porque o número 7 não poderia aparecer na adição.',
              'B) Porque ele colocou uma parcela a mais.',
              'C) Porque faltou acrescentar mais uma parcela de 7.',
            ],
            respostas: ['C) Porque faltou acrescentar mais uma parcela de 7.'],
          },
        ],
        opcoesReversiveis: true,
        dica: 'Quatro vezes sete significa repetir o sete quatro vezes. Compare o número de parcelas utilizadas por Pedro com a quantidade de repetições solicitada.',
        sucesso:
          'Mesmo sem a tecla de multiplicação, Laura pode encontrar o resultado usando uma adição de parcelas iguais. 7 + 7 + 7 + 7 = 28.',
      },
      {
        id: 'q18',
        bloco: 'Matemática · Bloco 3 de 6 — Raciocínio matemático e interpretação',
        titulo: '18. Investigando as quantidades',
        instrucao: 'Resolva os itens e confira suas respostas.',
        tipo: 'opcoes',
        leituraTitulo: 'Leia para aprender',
        leitura:
          'Uma loja organizou seus produtos em quatro prateleiras. Observe cuidadosamente as quantidades.',
        ilustracaoLeitura: '../assets/matematica-multiplicacao-desafios-dezembro-2026/q18.svg',
        descricaoIlustracao:
          'Prateleiras, de cima para baixo: uma fileira de quatro robôs, duas de quatro carrinhos, duas de seis bolas e duas de três ursinhos.',
        itens: [
          {
            id: 'q18a',
            pergunta:
              'a) Qual produto aparece em uma quantidade que corresponde ao dobro da quantidade de robôs?',
            feedbackErros: {
              palavras: 'Conte os robôs e procure o dobro dessa quantidade.',
            },
            opcoes: ['A) Ursinhos.', 'B) Bolas.', 'C) Carrinhos.'],
            respostas: ['C) Carrinhos.'],
          },
          {
            id: 'q18b',
            pergunta:
              'b) Qual produto aparece em uma quantidade que corresponde ao triplo da quantidade de robôs?',
            feedbackErros: {
              palavras: 'Procure uma quantidade três vezes maior que a quantidade de robôs.',
            },
            opcoes: ['A) Bolas.', 'B) Carrinhos.', 'C) Ursinhos.'],
            respostas: ['A) Bolas.'],
          },
          {
            id: 'q18c',
            pergunta: 'c) Qual afirmação está correta?',
            feedbackErros: {
              palavras: 'Compare os conjuntos utilizando as relações de dobro e triplo.',
            },
            opcoes: [
              'A) A quantidade de ursinhos é o dobro da quantidade de robôs.',
              'B) A quantidade de bolas é o dobro da quantidade de ursinhos.',
              'C) A quantidade de carrinhos é o triplo da quantidade de robôs.',
            ],
            respostas: ['B) A quantidade de bolas é o dobro da quantidade de ursinhos.'],
          },
        ],
        opcoesReversiveis: true,
        dica: 'Conte os robôs e procure o dobro dessa quantidade. Procure uma quantidade três vezes maior que a quantidade de robôs. Compare os conjuntos utilizando as relações de dobro e triplo.',
        sucesso:
          'Uma mesma quantidade pode representar relações diferentes quando comparada a outras. As 12 bolas representam o triplo de quatro robôs e também o dobro de seis ursinhos.',
      },
      {
        id: 'q19',
        bloco: 'Matemática · Bloco 4 de 6 — Metade, dúzia e meia dúzia',
        titulo: '19. Dividindo igualmente',
        instrucao: 'Resolva os itens e confira suas respostas.',
        tipo: 'opcoes',
        leituraTitulo: 'Encontre a metade',
        leitura:
          'Encontrar a metade significa dividir uma quantidade em duas partes iguais.\n\nImagine oito estrelas. Podemos separá-las em dois grupos de quatro, sem mudar o total de estrelas. A metade de oito é quatro: 8 ÷ 2 = 4. O sinal ÷ significa dividir.\n\nDuas amigas encontraram 14 estrelas de papel para decorar seus trabalhos escolares. Elas querem dividir todas as estrelas igualmente, sem deixar nenhuma sobrando.',
        ilustracaoLeitura:
          '../assets/matematica-multiplicacao-desafios-dezembro-2026/q19-ensino.svg',
        descricaoIlustracao:
          'Oito estrelas arrumadas em duas fileiras de quatro. Setas mostram as mesmas estrelas em dois recipientes com quatro em cada um.',
        partes: [
          {
            titulo: 'Como dividir as estrelas?',
            quantidade: 1,
            imagem: '../assets/matematica-multiplicacao-desafios-dezembro-2026/q19a.svg',
            imagemAlt:
              'Cada opção mostra dois recipientes. A: sete e sete estrelas. B: oito e seis estrelas. C: nove e cinco estrelas.',
          },
          {
            titulo: 'A quantidade de cada amiga',
            quantidade: 1,
          },
        ],
        itens: [
          {
            id: 'q19a',
            pergunta: 'a) Qual imagem representa uma divisão justa?',
            feedbackErros: {
              palavras: 'As duas amigas precisam receber a mesma quantidade.',
            },
            opcoes: ['A) Partilha A.', 'B) Partilha B.', 'C) Partilha C.'],
            respostas: ['A) Partilha A.'],
          },
          {
            id: 'q19b',
            pergunta: 'b) Quantas estrelas cada amiga deverá receber?',
            feedbackErros: {
              palavras: 'Conte as estrelas de apenas um dos grupos da divisão correta.',
            },
            opcoes: ['6 estrelas', '7 estrelas', '8 estrelas'],
            respostas: ['7 estrelas'],
          },
        ],
        opcoesReversiveis: true,
        dica: 'As duas amigas precisam receber a mesma quantidade. Conte as estrelas de apenas um dos grupos da divisão correta.',
        sucesso:
          'Dividir igualmente significa que nenhuma amiga recebe mais estrelas do que a outra. A metade de 14 é sete.',
      },
      {
        id: 'q20',
        bloco: 'Matemática · Bloco 4 de 6 — Metade, dúzia e meia dúzia',
        titulo: '20. Fazendo metade de uma receita',
        instrucao: 'Escreva só os números e confira suas respostas.',
        tipo: 'campos',
        leituraTitulo: 'Leia para aprender',
        leitura:
          'Helena encontrou uma receita de salada de frutas para quatro pessoas. Para servir duas pessoas, usará metade de cada ingrediente. Os ícones identificam os ingredientes.',
        ilustracaoLeitura: '../assets/matematica-multiplicacao-desafios-dezembro-2026/q20.svg',
        descricaoIlustracao:
          'Receita para quatro pessoas. Maçãs: 8. Bananas: 6. Laranjas: 10. Peras: 4. A coluna da metade está em branco. Desenhos apenas identificam os ingredientes.',
        itens: [
          {
            id: 'q20a',
            pergunta: 'a) Maçãs. A receita original leva 8. Quantas vão na metade?',
            feedbackErros: {
              palavras: 'Divida oito em dois grupos iguais.',
            },
            respostas: variantes(4),
          },
          {
            id: 'q20b',
            pergunta: 'b) Bananas. A receita original leva 6. Quantas vão na metade?',
            feedbackErros: {
              palavras: 'Pense na metade de seis.',
            },
            respostas: variantes(3),
          },
          {
            id: 'q20c',
            pergunta: 'c) Laranjas. A receita original leva 10. Quantas vão na metade?',
            feedbackErros: {
              palavras: 'Separe dez em duas partes iguais.',
            },
            respostas: variantes(5),
          },
          {
            id: 'q20d',
            pergunta: 'd) Peras. A receita original leva 4. Quantas vão na metade?',
            feedbackErros: {
              palavras: 'Descubra quantas peras ficam em cada metade.',
            },
            respostas: variantes(2),
          },
        ],
        dica: 'Divida oito em dois grupos iguais. Pense na metade de seis. Separe dez em duas partes iguais. Descubra quantas peras ficam em cada metade.',
        sucesso:
          'Quando fazemos metade de uma receita, utilizamos metade da quantidade de cada ingrediente. Assim, preservamos a proporção original.',
      },
      {
        id: 'q21',
        bloco: 'Matemática · Bloco 4 de 6 — Metade, dúzia e meia dúzia',
        titulo: '21. Metade da metade',
        instrucao: 'Resolva os itens e confira suas respostas.',
        tipo: 'misto',
        leituraTitulo: 'Leia para aprender',
        leitura:
          'Podemos encontrar a metade de uma quantidade e depois encontrar novamente a metade do resultado. Com 16 peças, a primeira metade tem 8. A metade dessas 8 peças tem 4.',
        ilustracaoLeitura: '../assets/matematica-multiplicacao-desafios-dezembro-2026/q21.svg',
        descricaoIlustracao:
          'Três malhas de quatro linhas e quatro colunas. A primeira tem todas as 16 células preenchidas. Na segunda, as duas primeiras linhas, 8 células, estão preenchidas. Na terceira, apenas a primeira linha, 4 células, está preenchida.',
        partes: [
          {
            titulo: 'A metade da metade de 24',
            quantidade: 2,
            apoio:
              'Uma menina possui 24 adesivos e quer descobrir a metade da metade dessa quantidade.',
          },
          {
            titulo: 'Descobrindo a quantidade original',
            quantidade: 1,
          },
        ],
        itens: [
          {
            id: 'q21a',
            pergunta: 'a) Organize os cartões na ordem correta.',
            feedbackErros: {
              palavras: 'Antes de escolher uma parte, precisamos fazer a divisão.',
            },
            tipo: 'ordenacao',
            cartoes: [
              'Escolher uma das novas partes.',
              'Escolher uma das duas primeiras partes.',
              'Dividir os 24 adesivos em duas partes iguais.',
              'Dividir a parte escolhida novamente em duas partes iguais.',
            ],
            respostas: [
              'Dividir os 24 adesivos em duas partes iguais.',
              'Escolher uma das duas primeiras partes.',
              'Dividir a parte escolhida novamente em duas partes iguais.',
              'Escolher uma das novas partes.',
            ],
          },
          {
            id: 'q21b',
            pergunta: 'b) Qual é a metade da metade de 24?',
            feedbackErros: {
              palavras:
                'Encontre primeiro a metade de 24 e depois divida esse resultado novamente por dois.',
            },
            opcoes: ['6 adesivos', '8 adesivos', '12 adesivos'],
            respostas: ['6 adesivos'],
          },
          {
            id: 'q21c',
            pergunta: 'c) Nove é a metade de qual número?',
            feedbackErros: {
              palavras:
                'Se nove representa apenas uma metade, descubra quanto representam duas metades iguais.',
            },
            opcoes: ['9', '16', '18'],
            respostas: ['18'],
          },
        ],
        opcoesReversiveis: true,
        dica: 'Antes de escolher uma parte, precisamos fazer a divisão. Encontre primeiro a metade de 24 e depois divida esse resultado novamente por dois. Se nove representa apenas uma metade, descubra quanto representam duas metades iguais.',
        sucesso:
          'Podemos encontrar a metade mais de uma vez. Também podemos descobrir a quantidade original calculando o dobro de uma metade conhecida.',
      },
      {
        id: 'q22',
        bloco: 'Matemática · Bloco 4 de 6 — Metade, dúzia e meia dúzia',
        titulo: '22. Dúzia ou meia dúzia?',
        instrucao: 'Resolva os itens e confira suas respostas.',
        tipo: 'opcoes',
        leituraTitulo: 'Leia para aprender',
        leitura:
          'Vamos aprender: uma dúzia corresponde a 12 unidades. Meia dúzia corresponde a seis unidades. Duas meias dúzias formam uma dúzia. Uma dúzia e meia corresponde a uma dúzia mais meia dúzia, ou seja, 12 + 6.\n\nObserve as bandejas de biscoitos.',
        ilustracaoLeitura: '../assets/matematica-multiplicacao-desafios-dezembro-2026/q22-ovos.svg',
        descricaoIlustracao:
          'Caixa de uma dúzia: duas fileiras de seis ovos. Caixa de meia dúzia: uma fileira de seis.',
        partes: [
          {
            titulo: 'Observe as bandejas',
            quantidade: 2,
            imagem: '../assets/matematica-multiplicacao-desafios-dezembro-2026/q22-bandejas.svg',
            imagemAlt:
              'Bandeja A: duas fileiras de seis biscoitos. Bandeja B: uma fileira de seis. Bandeja C: duas fileiras de cinco.',
          },
          {
            titulo: 'Forme uma dúzia',
            quantidade: 1,
          },
        ],
        itens: [
          {
            id: 'q22a',
            pergunta: 'a) Qual bandeja possui exatamente uma dúzia de biscoitos?',
            feedbackErros: {
              palavras: 'Lembre-se da quantidade de unidades de uma dúzia.',
            },
            opcoes: ['A) Bandeja C.', 'B) Bandeja A.', 'C) Bandeja B.'],
            respostas: ['B) Bandeja A.'],
          },
          {
            id: 'q22b',
            pergunta: 'b) Qual bandeja possui exatamente meia dúzia?',
            feedbackErros: {
              palavras: 'Procure a metade de uma dúzia.',
            },
            opcoes: ['A) Bandeja A.', 'B) Bandeja C.', 'C) Bandeja B.'],
            respostas: ['C) Bandeja B.'],
          },
          {
            id: 'q22c',
            pergunta: 'c) Qual adição representa uma dúzia completa?',
            feedbackErros: {
              palavras:
                'Some as parcelas de cada alternativa e descubra qual delas forma uma dúzia.',
            },
            opcoes: ['A) 6 + 6', 'B) 6 + 5', 'C) 12 + 6'],
            respostas: ['A) 6 + 6'],
          },
        ],
        opcoesReversiveis: true,
        dica: 'Lembre-se da quantidade de unidades de uma dúzia. Procure a metade de uma dúzia. Some as parcelas de cada alternativa e descubra qual delas forma uma dúzia.',
        sucesso:
          'Uma dúzia corresponde a 12 unidades; meia dúzia corresponde a seis. Podemos formar uma dúzia juntando duas meias dúzias.',
      },
      {
        id: 'q23',
        bloco: 'Matemática · Bloco 4 de 6 — Metade, dúzia e meia dúzia',
        titulo: '23. Compras na feira',
        instrucao: 'Escreva só os números e confira suas respostas.',
        tipo: 'campos',
        leituraTitulo: 'Leia para aprender',
        leitura:
          'Dona Beatriz anotou suas compras: uma dúzia e meia de peras, meia dúzia de maçãs e três bananas. Cada desenho identifica um tipo de fruta.',
        ilustracaoLeitura: '../assets/matematica-multiplicacao-desafios-dezembro-2026/q23.svg',
        descricaoIlustracao:
          'Uma pera, uma maçã e uma banana ilustram os três tipos de fruta da lista.',
        itens: [
          {
            id: 'q23a',
            pergunta: 'a) Quantas peras Dona Beatriz comprou? (peras)',
            feedbackErros: {
              palavras: 'Junte uma dúzia com meia dúzia.',
            },
            respostas: variantes(18),
          },
          {
            id: 'q23b',
            pergunta: 'b) Quantas frutas ela comprou ao todo? (frutas)',
            feedbackErros: {
              palavras:
                'Transforme todas as quantidades em unidades e depois some os três valores.',
            },
            respostas: variantes(27),
          },
        ],
        dica: 'Junte uma dúzia com meia dúzia. Transforme todas as quantidades em unidades e depois some os três valores.',
        sucesso:
          'Uma dúzia e meia corresponde a 18 unidades. Para encontrar o total de frutas, precisamos juntar as quantidades de peras, maçãs e bananas.',
      },
      {
        id: 'q24',
        bloco: 'Matemática · Bloco 5 de 6 — Adição e subtração com reagrupamento',
        titulo: '24. Juntando dezenas e unidades',
        instrucao: 'Escreva só os números e confira suas respostas.',
        tipo: 'campos',
        leituraTitulo: 'Dezenas e unidades',
        leitura:
          'Dez unidades podem ser trocadas por uma dezena. Uma dezena também pode ser trocada por dez unidades.\n\nD significa dezenas e U significa unidades. As trocas ajudam a resolver adições e subtrações.\n\nExemplo: 27 + 19. Some as unidades: 7 + 9 = 16. Escreva 6 na coluna das unidades e leve uma dezena à coluna D. Some 2 + 1 + 1 = 4 dezenas. O resultado é 46.',
        ilustracaoLeitura:
          '../assets/matematica-multiplicacao-desafios-dezembro-2026/q24-ensino.svg',
        descricaoIlustracao:
          'Dez cubinhos se trocam por uma barra de dez células e vice-versa. Exemplo vertical: 27 mais 19, com reserva de uma dezena, total 46.',
        partes: [
          { titulo: 'Primeira conta', quantidade: 1 },
          { titulo: 'Segunda conta', quantidade: 1 },
        ],
        itens: [
          {
            id: 'q24a',
            fraseCompleta: true,
            pergunta: 'a) 28 + 17 = ?',
            feedbackErros: {
              palavras: 'Some oito e sete unidades antes de calcular as dezenas.',
            },
            imagem: '../assets/matematica-multiplicacao-desafios-dezembro-2026/q24a.svg',
            imagemAlt:
              '28 mais 17, com dezenas alinhadas às dezenas e unidades às unidades. A primeira parcela tem duas barras e oito cubinhos. A segunda tem uma barra e sete cubinhos.',
            respostas: variantes(45),
          },
          {
            id: 'q24b',
            fraseCompleta: true,
            pergunta: 'b) 46 + 29 = ?',
            feedbackErros: {
              palavras: 'Some seis e nove unidades e lembre-se de realizar a troca.',
            },
            imagem: '../assets/matematica-multiplicacao-desafios-dezembro-2026/q24b.svg',
            imagemAlt:
              '46 mais 29, com dezenas alinhadas às dezenas e unidades às unidades. A primeira parcela tem quatro barras e seis cubinhos. A segunda tem duas barras e nove cubinhos.',
            respostas: variantes(75),
          },
        ],
        dica: 'Some oito e sete unidades antes de calcular as dezenas. Some seis e nove unidades e lembre-se de realizar a troca.',
        sucesso:
          'Sempre que juntamos dez ou mais unidades, podemos trocar dez delas por uma nova dezena.',
      },
      {
        id: 'q25',
        bloco: 'Matemática · Bloco 5 de 6 — Adição e subtração com reagrupamento',
        titulo: '25. O desafio da adição',
        instrucao: 'Escreva só os números e confira suas respostas.',
        tipo: 'campos',
        leituraTitulo: 'Leia para aprender',
        leitura:
          'Agora resolva as continhas sozinho. Comece pelas unidades e depois calcule as dezenas.',
        itens: [
          {
            id: 'q25a',
            pergunta: 'a) 57 + 28 = ?',
            feedbackErros: {
              palavras: 'Depois de somar sete e oito unidades, não se esqueça da nova dezena.',
            },
            imagem: '../assets/matematica-multiplicacao-desafios-dezembro-2026/q25a.svg',
            imagemAlt: '57 mais 28, com dezenas alinhadas às dezenas e unidades às unidades.',
            respostas: variantes(85),
          },
          {
            id: 'q25b',
            pergunta: 'b) 38 + 46 = ?',
            feedbackErros: {
              palavras: 'Verifique se oito mais seis unidades permitem realizar uma troca.',
            },
            imagem: '../assets/matematica-multiplicacao-desafios-dezembro-2026/q25b.svg',
            imagemAlt: '38 mais 46, com dezenas alinhadas às dezenas e unidades às unidades.',
            respostas: variantes(84),
          },
        ],
        dica: 'Depois de somar sete e oito unidades, não se esqueça da nova dezena. Verifique se oito mais seis unidades permitem realizar uma troca.',
        sucesso:
          'Você conseguiu resolver adições com reagrupamento. A nova dezena formada pelas unidades também precisa participar da soma das dezenas.',
      },
      {
        id: 'q26',
        bloco: 'Matemática · Bloco 5 de 6 — Adição e subtração com reagrupamento',
        titulo: '26. Trocando uma dezena',
        instrucao: 'Escreva só os números e confira suas respostas.',
        tipo: 'campos',
        leituraTitulo: 'Leia para aprender',
        leitura:
          'Observe o exemplo: precisamos calcular 52 − 18. Temos apenas duas unidades na primeira quantidade, mas precisamos retirar oito unidades. O que podemos fazer? Trocar uma das cinco dezenas por dez unidades. O número continua sendo 52. Apenas modificamos sua representação. Agora podemos retirar oito das 12 unidades: 12 − 8 = 4. Das quatro dezenas que restaram, retiramos uma dezena: 4 − 1 = 3. Portanto, 52 − 18 = 34.\n\nVeja o mesmo número 52 antes e depois da troca. Em seguida, resolva as contas.',
        ilustracaoLeitura:
          '../assets/matematica-multiplicacao-desafios-dezembro-2026/q26-ensino.svg',
        descricaoIlustracao:
          'O 52 antes da troca: cinco barras e dois cubinhos. O mesmo 52 depois: quatro barras e doze cubinhos. Exemplo vertical: 52 menos 18, resultado 34.',
        partes: [
          { titulo: 'Primeira conta', quantidade: 1 },
          { titulo: 'Segunda conta', quantidade: 1 },
        ],
        itens: [
          {
            id: 'q26a',
            fraseCompleta: true,
            pergunta: 'a) 54 − 28 = ?',
            feedbackErros: {
              palavras:
                'Quatro unidades não são suficientes para retirar oito; troque uma dezena por dez unidades.',
            },
            imagem: '../assets/matematica-multiplicacao-desafios-dezembro-2026/q26a.svg',
            imagemAlt:
              '54 menos 28, com dezenas e unidades alinhadas. O número inicial tem cinco barras e quatro cubinhos.',
            respostas: variantes(26),
          },
          {
            id: 'q26b',
            fraseCompleta: true,
            pergunta: 'b) 73 − 46 = ?',
            feedbackErros: {
              palavras: 'Faça a mesma troca antes de retirar seis unidades.',
            },
            imagem: '../assets/matematica-multiplicacao-desafios-dezembro-2026/q26b.svg',
            imagemAlt:
              '73 menos 46, com dezenas e unidades alinhadas. O número inicial tem sete barras e três cubinhos.',
            respostas: variantes(27),
          },
        ],
        dica: 'Quatro unidades não são suficientes para retirar oito; troque uma dezena por dez unidades. Faça a mesma troca antes de retirar seis unidades.',
        sucesso:
          'Quando não temos unidades suficientes para realizar a subtração, podemos trocar uma dezena por dez unidades. O valor inicial não muda.',
      },
      {
        id: 'q27',
        bloco: 'Matemática · Bloco 5 de 6 — Adição e subtração com reagrupamento',
        titulo: '27. O desafio da subtração',
        instrucao: 'Escreva só os números e confira suas respostas.',
        tipo: 'campos',
        leituraTitulo: 'Leia para aprender',
        leitura:
          'Preste bastante atenção à quantidade de unidades disponível antes de começar cada continha.',
        itens: [
          {
            id: 'q27a',
            pergunta: 'a) 80 − 37 = ?',
            feedbackErros: {
              palavras:
                'Mesmo quando existem zero unidades, podemos trocar uma dezena por dez unidades.',
            },
            imagem: '../assets/matematica-multiplicacao-desafios-dezembro-2026/q27a.svg',
            imagemAlt:
              '80 menos 37, com zero nas unidades do primeiro número e operandos alinhados.',
            respostas: variantes(43),
          },
          {
            id: 'q27b',
            pergunta: 'b) 62 − 48 = ?',
            feedbackErros: {
              palavras:
                'Depois de realizar a troca, lembre-se de diminuir uma dezena da quantidade inicial.',
            },
            imagem: '../assets/matematica-multiplicacao-desafios-dezembro-2026/q27b.svg',
            imagemAlt: '62 menos 48, com dezenas alinhadas às dezenas e unidades às unidades.',
            respostas: variantes(14),
          },
        ],
        dica: 'Mesmo quando existem zero unidades, podemos trocar uma dezena por dez unidades. Depois de realizar a troca, lembre-se de diminuir uma dezena da quantidade inicial.',
        sucesso:
          'Terminar em zero não impede que um número seja utilizado em uma subtração com reagrupamento. Basta decompor uma de suas dezenas.',
      },
      {
        id: 'q28',
        bloco: 'Matemática · Bloco 6 de 6 — Mini simulado de consolidação',
        titulo: '28. O festival da escola',
        instrucao: 'Resolva os itens e confira suas respostas.',
        tipo: 'opcoes',
        leituraTitulo: 'Mini simulado',
        leitura:
          'Mariana, você chegou à última parte! Agora vai misturar o que já estudou. Leia com atenção e escolha uma estratégia. Pensar sobre o problema é tão importante quanto encontrar a resposta.\n\nA escola está organizando um festival. Cada criança poderá escolher um lanche e um suco para montar seu próprio lanche especial.',
        partes: [
          {
            titulo: 'Cardápio do festival',
            quantidade: 1,
            apoio: 'Lanches: sanduíche, bolo e pão de queijo. Sucos: laranja e uva.',
            imagem: '../assets/matematica-multiplicacao-desafios-dezembro-2026/q28-inicial.svg',
            imagemAlt:
              'Cardápio inicial. Lanches: sanduíche, bolo e pão de queijo. Sucos: laranja e uva.',
          },
          {
            titulo: 'Cardápio atualizado',
            quantidade: 2,
            apoio: 'A escola acrescentou suco de caju e manteve os mesmos três lanches.',
            imagem: '../assets/matematica-multiplicacao-desafios-dezembro-2026/q28-atualizado.svg',
            imagemAlt:
              'Cardápio atualizado. Lanches: sanduíche, bolo e pão de queijo. Sucos: laranja, uva e caju.',
          },
        ],
        itens: [
          {
            id: 'q28a',
            pergunta:
              'a) Quantas combinações diferentes de um lanche e um suco podem ser formadas com esse cardápio?',
            feedbackErros: {
              palavras: 'Cada lanche pode ser combinado com todos os sucos disponíveis.',
            },
            opcoes: ['5 combinações', '6 combinações', '8 combinações'],
            respostas: ['6 combinações'],
          },
          {
            id: 'q28b',
            pergunta:
              'b) A escola resolveu acrescentar o suco de caju ao cardápio, mantendo os mesmos três lanches. Quantas combinações diferentes poderão ser feitas agora?',
            feedbackErros: {
              palavras: 'Descubra como ficou a quantidade de tipos de sucos depois da inclusão.',
            },
            opcoes: ['9 combinações', '6 combinações', '8 combinações'],
            respostas: ['9 combinações'],
          },
          {
            id: 'q28c',
            pergunta: 'c) Considerando o cardápio atualizado, qual criança fez uma escolha válida?',
            feedbackErros: {
              palavras: 'Confira a regra de escolha apresentada no início do problema.',
            },
            opcoes: [
              'A) Pedro escolheu dois sucos e nenhum lanche.',
              'B) Sofia escolheu um sanduíche e um bolo, sem suco.',
              'C) Clara escolheu um bolo e um suco de caju.',
            ],
            respostas: ['C) Clara escolheu um bolo e um suco de caju.'],
          },
        ],
        opcoesReversiveis: true,
        dica: 'Cada lanche pode ser combinado com todos os sucos disponíveis. Descubra como ficou a quantidade de tipos de sucos depois da inclusão. Confira a regra de escolha apresentada no início do problema.',
        sucesso:
          'Acrescentar uma nova opção de suco aumenta o número de combinações possíveis. A multiplicação nos permite descobrir o total de possibilidades.',
      },
      {
        id: 'q29',
        bloco: 'Matemática · Bloco 6 de 6 — Mini simulado de consolidação',
        titulo: '29. O desafio das três amigas',
        instrucao: 'Resolva os itens e confira suas respostas.',
        tipo: 'opcoes',
        leituraTitulo: 'Leia para aprender',
        leitura:
          'Três amigas colecionam figurinhas. Observe o que cada uma contou sobre sua coleção.\n\nBia possui oito figurinhas. Lara possui o dobro da quantidade de Bia. Nina possui o triplo da quantidade de Bia.',
        ilustracaoLeitura: '../assets/matematica-multiplicacao-desafios-dezembro-2026/q29.svg',
        descricaoIlustracao:
          'Bia diz: eu tenho 8 figurinhas. Lara diz: tenho o dobro da quantidade de Bia. Nina diz: tenho o triplo da quantidade de Bia.',
        itens: [
          {
            id: 'q29a',
            pergunta: 'a) Quantas figurinhas Lara possui?',
            feedbackErros: {
              palavras: 'Identifique a quantidade que deve ser repetida duas vezes.',
            },
            opcoes: ['10 figurinhas', '16 figurinhas', '24 figurinhas'],
            respostas: ['16 figurinhas'],
          },
          {
            id: 'q29b',
            pergunta: 'b) Quantas figurinhas Nina possui?',
            feedbackErros: {
              palavras: 'O triplo também deve ser calculado a partir da quantidade de Bia.',
            },
            opcoes: ['16 figurinhas', '18 figurinhas', '24 figurinhas'],
            respostas: ['24 figurinhas'],
          },
          {
            id: 'q29c',
            pergunta: 'c) Qual afirmação está correta?',
            feedbackErros: {
              palavras: 'Depois de descobrir a quantidade de Nina, divida-a em duas partes iguais.',
            },
            opcoes: [
              'A) A metade da coleção de Nina corresponde a oito figurinhas.',
              'B) A metade da coleção de Nina corresponde a 12 figurinhas.',
              'C) A metade da coleção de Nina corresponde a 16 figurinhas.',
            ],
            respostas: ['B) A metade da coleção de Nina corresponde a 12 figurinhas.'],
          },
        ],
        opcoesReversiveis: true,
        dica: 'Identifique a quantidade que deve ser repetida duas vezes. O triplo também deve ser calculado a partir da quantidade de Bia. Depois de descobrir a quantidade de Nina, divida-a em duas partes iguais.',
        sucesso:
          'Podemos utilizar diferentes relações matemáticas em uma mesma situação. É importante prestar atenção à quantidade de referência de cada comparação.',
      },
      {
        id: 'q30',
        bloco: 'Matemática · Bloco 6 de 6 — Mini simulado de consolidação',
        titulo: '30. A grande missão da confeitaria',
        instrucao: 'Escreva só os números e confira suas respostas.',
        tipo: 'campos',
        leituraTitulo: 'Leia para aprender',
        leitura:
          'Uma confeitaria está preparando doces para atender aos pedidos dos clientes. Use os dados de cada parte e consulte os campos anteriores sempre que precisar.',
        partes: [
          {
            titulo: 'A primeira produção',
            quantidade: 1,
            apoio: 'A confeiteira preparou três caixas. Cada caixa contém meia dúzia de doces.',
            imagem: '../assets/matematica-multiplicacao-desafios-dezembro-2026/q30a.svg',
            imagemAlt: 'Três caixas abertas, cada uma com duas fileiras de três doces.',
          },
          {
            titulo: 'A produção continuou',
            quantidade: 1,
            apoio:
              'A confeiteira preparou mais 25 doces e juntou todos aos que havia preparado inicialmente.',
          },
          {
            titulo: 'Chegou o primeiro pedido',
            quantidade: 1,
            apoio: 'Um cliente comprou uma dúzia de doces e mais cinco doces avulsos.',
          },
          {
            titulo: 'Um novo cliente chegou',
            quantidade: 1,
            apoio:
              'Outro cliente comprou quatro embalagens de doces, que custavam cinco reais cada uma.',
          },
        ],
        itens: [
          {
            id: 'q30a',
            pergunta: 'a) Quantos doces foram preparados inicialmente? (doces)',
            feedbackErros: {
              palavras: 'Transforme meia dúzia em unidades e descubra o total das três caixas.',
            },
            respostas: variantes(18),
          },
          {
            id: 'q30b',
            pergunta: 'b) Com quantos doces a confeitaria ficou? (doces)',
            feedbackErros: {
              palavras:
                'Utilize o total que você encontrou no item anterior e acrescente os doces preparados depois.',
            },
            respostas: variantes(43),
          },
          {
            id: 'q30c',
            pergunta:
              'c) Depois de entregar esse pedido, quantos doces restaram na confeitaria? (doces)',
            feedbackErros: {
              palavras:
                'Descubra quantas unidades correspondem a uma dúzia mais cinco e retire essa quantidade do total disponível.',
            },
            respostas: variantes(26),
          },
          {
            id: 'q30d',
            pergunta: 'd) Quanto esse cliente pagou? (reais)',
            feedbackErros: {
              palavras:
                'O preço de cada embalagem é igual. Multiplique o preço pela quantidade de embalagens.',
            },
            respostas: variantes(20),
          },
        ],
        dica: 'Transforme meia dúzia em unidades e descubra o total das três caixas. Utilize o total que você encontrou no item anterior e acrescente os doces preparados depois. Descubra quantas unidades correspondem a uma dúzia mais cinco e retire essa quantidade do total disponível. O preço de cada embalagem é igual. Multiplique o preço pela quantidade de embalagens.',
        sucesso:
          'Para resolver uma situação matemática, precisamos organizar as informações, descobrir o que cada pergunta solicita e escolher as operações adequadas. Nesta missão, você utilizou multiplicação, adição, subtração, dúzia, meia dúzia e cálculo com dinheiro.',
      },
    ],
  });
})();
