const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

const URL = '/ambiente_interativo/index.html';
const CARTAO = '#abrir-mariana-gramatica-portugues-revisao-dezembro-2026';
const ALICE = '#abrir-alice-gramatica-noticias-substantivos-dezembro-2026';
const CHAVE = 'revisoesEscolares.mariana.gramatica.portuguesRevisaoDezembro2026.v1';
const AUX = 'revisoesEscolares.mariana.gramatica.portuguesRevisaoDezembro2026.responsavel.v1';
const CHAVE_ALICE = 'revisoesEscolares.alice.gramatica.noticiasSubstantivosDezembro2026.v1';

// Gabarito transcrito do roteiro pedagógico, independente do módulo de conteúdo.
const GABARITO = [
  [
    'sua avó',
    'Teresa',
    'na manhã de sábado',
    'ajudar a cuidar das plantas',
    ['Clara', 'Teresa'],
    ['regador', 'vaso', 'jardim'],
    'Comum',
    'Próprio',
  ],
  [
    [
      'Clara chegou ao jardim.',
      'A menina encontrou um passarinho.',
      'Clara chamou a avó.',
      'A mãe do passarinho apareceu.',
    ],
    '3',
    'pequena',
    'adjetivo',
    'cesta',
    'grande',
    'umas pequenas cestas',
  ],
  [
    'Porque percebeu que o filhote não estava sozinho.',
    'Manter distância e observá-lo com cuidado.',
    'ao passarinho',
    'Devemos respeitar e cuidar dos animais.',
    'alegre',
    'triste',
    'contente',
    'adjetivo',
    'bando',
    'ramalhete',
  ],
  [
    'Como algumas sementes chegam a outros lugares.',
    'vento',
    'animais',
    'Germinar e dar origem a uma nova planta.',
    'leves',
    'pesadas',
    ['sementes', 'vento', 'animais'],
    'bando',
    'Singular',
    'Plural',
  ],
  [
    'A surpresa no jardim',
    'Sementes viajantes',
    'informar e explicar',
    'Começar a se desenvolver a partir de uma semente.',
    'afastados',
    'próximos',
    'substantivos próprios',
    'pássaros',
    'tranquilos',
    'Substantivo próprio',
    'Substantivo próprio',
    'Substantivo comum não coletivo',
    'Substantivo comum não coletivo',
    'Adjetivo',
    'Adjetivo',
    'Substantivo coletivo',
    'cardume',
  ],
  ['bonito', 'barulho', 'terminar', 'encontrar', 'saltar', 'alegre', 'alegre'],
  ['delicioso', 'devagar', 'longo', 'veloz', 'tranquilo'],
  ['vencer', 'receber', 'sair', 'cortar'],
  ['fraco', 'raso', 'curto', 'escuro', 'barato', 'medroso', 'vazio', 'fria', 'desorganizado'],
  [
    'Sinônimos',
    'Antônimos',
    'Sinônimos',
    'Antônimos',
    'Sinônimos',
    'Antônimos',
    'Sinônimos',
    'Antônimos',
  ],
  [
    'injusto',
    'incorreto',
    'incompleto',
    'impuro',
    'impaciente',
    'imbatível',
    'incompleto',
    'incorreta',
    'impuro',
  ],
  ['árvore', 'bicicleta', 'banco', 'fonte de água', 'mochila', 'bola', 'comuns'],
  ['sol', 'pato', 'dado', 'olho'],
  ['P', 'O', 'N', 'T', 'E', 'ponte', 'ponte', 'parque'],
  ['Próprio', 'Comum', 'Próprio', 'Próprio', 'Não. É comum e inicia a frase.', 'Próprio', 'Comum'],
  [
    'Sofia Martins',
    'Escola Horizonte',
    'Recife',
    'Pernambuco',
    'Brasil',
    'cidade',
    'estado',
    'país',
    'escola',
    'A',
  ],
  [
    'a noiva',
    'a prima',
    'uma cantora',
    'a diretora',
    'o aluno',
    'um vizinho',
    'o jogador',
    'um pintor',
  ],
  [
    'égua',
    'cabra',
    'cadela',
    'rainha',
    'princesa',
    'vaca',
    'mulher',
    'mãe',
    'princesa',
    'boi',
    'rainha',
  ],
  [
    'Masculino',
    'Masculino',
    'Masculino',
    'Feminino',
    'Feminino',
    'Feminino',
    'o',
    'uma',
    'a',
    'um',
    'professor',
    'faxineiro',
    'jogador',
  ],
  [
    'o cachorro',
    'os cachorros',
    'a flor',
    'as flores',
    'um cachorro',
    'uns cachorros',
    'uma flor',
    'umas flores',
    'Singular',
    'Plural',
    'Singular',
    'Plural',
  ],
  [
    'os aviões',
    'as mulheres',
    'as nuvens',
    'os professores',
    'os pães',
    'as mãos',
    'os jornais',
    'os corações',
  ],
  [
    'a ave',
    'o dente',
    'a flor',
    'o homem',
    'cantor',
    'jogador',
    'professor',
    'amigo',
    'meninos',
    'mochilas',
    'mochilas',
  ],
  ['matilha', 'alcateia', 'boiada', 'manada', 'cardume', 'rebanho', 'enxame'],
  ['banda', 'time', 'ramalhete', 'cacho', 'ninhada', 'álbum', 'Singular'],
  [
    'dois',
    ['criançada', 'bando', 'banda'],
    'Singular',
    'Plural',
    'Feminino',
    'Masculino',
    ['O', 'cardume', 'nadava', 'no', 'rio'],
    'cardume',
  ],
  ['ensolarado', 'pesada', 'feliz', 'leve', 'triste'],
  [
    'coelho',
    'Sofia',
    'curioso',
    'coelho',
    'Comum, masculino e singular',
    'Substantivo próprio',
    'A coelha curiosa',
  ],
  [
    'cuidadoso',
    'medroso',
    'carinhoso',
    'estudioso',
    'próprio',
    'próprio',
    'comum',
    'comum',
    'adjetivo',
    'adjetivo',
    'As meninas estudiosas',
    'Os cachorros brincalhões',
  ],
  ['tempestade'],
  ['As meninas curiosas observaram os pássaros.'],
];
const ESCRITA = [7, 11, 12, 13, 14, 16, 17, 18, 21, 22, 28, 29, 30];
const item = (page, i) => page.locator('[data-item-gramatica="' + i + '"]');
const campo = (page, i) => page.locator('[data-resposta-gramatica="' + i + '"]');
const botao = (area, name) => area.getByRole('button', { name, exact: true });
const conferir = (page) => botao(page, 'Conferir').click();
const avancar = (page) => page.locator('#gramatica-proxima');
const pontos = (page) => page.locator('#gramatica-pontos');
const apoio = (page) => page.locator('.texto-leitura-questionario');
const sessao = (page) => page.locator('#gramatica-modo-responsavel-sessao');

async function abrir(page) {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(URL);
  await page.getByRole('button', { name: /Mariana/ }).click();
  await page.locator(CARTAO).click();
}
async function painelResponsavel(page) {
  if (!(await page.locator('#gramatica-modo-responsavel').isVisible())) {
    await page.locator('#gramatica-titulo-questao').focus();
    await page.keyboard.press('Control+Alt+R');
  }
  await expect(sessao(page)).toBeVisible();
}
async function saltar(page, n) {
  await painelResponsavel(page);
  await page.locator('#gramatica-modo-responsavel-questao').fill(String(n));
  await botao(page, 'Ir').click();
  await expect(page.locator('#gramatica-contador')).toHaveText('Questão ' + n + ' de 30');
}
async function responder(page, n, respostas = GABARITO[n - 1]) {
  for (const [i, resposta] of respostas.entries()) {
    if (ESCRITA.includes(n)) await campo(page, i).fill(resposta);
    else
      for (const escolha of Array.isArray(resposta) ? resposta : [resposta]) {
        await botao(item(page, i), escolha).click();
      }
  }
}

test('percurso editorial independente das 30 questões vale 30 pontos', async ({ page }) => {
  test.setTimeout(180000);
  const erros = [];
  page.on('pageerror', (error) => erros.push(error.message));
  await abrir(page);
  for (let n = 1; n <= 30; n++) {
    await expect(page.locator('#gramatica-contador')).toHaveText('Questão ' + n + ' de 30');
    if (n <= 5) {
      await expect(page.getByRole('heading', { name: /^Interpretação:/ })).toBeVisible();
      await expect(page.getByRole('heading', { name: /^Gramática:/ }).first()).toBeVisible();
    }
    if ([1, 2, 3, 5, 6].includes(n)) await expect(apoio(page)).toContainText('um par de luvas');
    if ([4, 5].includes(n)) await expect(apoio(page)).toContainText('pode comer frutos');
    await responder(page, n);
    await conferir(page);
    await expect(pontos(page)).toHaveText(n + ' de 30');
    await avancar(page).click();
  }
  await expect(page.getByRole('heading', { name: 'Parabéns, Mariana!' })).toBeVisible();
  await abrir(page);
  await expect(pontos(page)).toHaveText('30 de 30');
  await expect(page.getByRole('heading', { name: 'Parabéns, Mariana!' })).toBeVisible();
  expect(erros).toEqual([]);
});

test('corrige respostas e restaura seleção, ordem, leitura e ponto único', async ({ page }) => {
  await abrir(page);
  await responder(page, 1, ['sua professora', ...GABARITO[0].slice(1)]);
  await conferir(page);
  await expect(avancar(page)).toBeDisabled();
  await botao(item(page, 0), 'sua avó').click();
  await conferir(page);
  await conferir(page);
  await expect(pontos(page)).toHaveText('1 de 30');
  await avancar(page).click();
  const fim = 'A mãe do passarinho apareceu.';
  const inicio = 'Clara chegou ao jardim.';
  await botao(item(page, 0), fim).focus();
  await page.keyboard.press('Space');
  await item(page, 0)
    .getByRole('button', { name: 'Retirar da posição 1: ' + fim })
    .click();
  await botao(item(page, 0), inicio).click();
  await page.locator('#gramatica-voltar').click();
  await avancar(page).click();
  await abrir(page);
  await expect(apoio(page)).toContainText('A menina chamou a avó');
  await expect(
    item(page, 0).getByRole('button', { name: 'Retirar da posição 1: ' + inicio })
  ).toBeVisible();
  for (const escolha of GABARITO[1][0].slice(1)) await botao(item(page, 0), escolha).click();
  for (const [i, resposta] of GABARITO[1].slice(1).entries())
    await botao(item(page, i + 1), resposta).click();
  await conferir(page);
  await expect(pontos(page)).toHaveText('2 de 30');
});

test('exige prefixos, iniciais, artigos, acento e concordância', async ({ page }) => {
  await abrir(page);
  for (const [n, i, errada] of [
    [11, 4, 'inpaciente'],
    [14, 2, 'A'],
    [16, 0, 'Sofia martins'],
    [17, 2, 'cantora'],
    [21, 0, 'os avioes'],
    [28, 11, 'Os cachorros brincalhão'],
    [30, 0, 'As meninas curiosas observaram os pássaros'],
  ]) {
    await saltar(page, n);
    const respostas = GABARITO[n - 1].slice();
    respostas[i] = errada;
    await responder(page, n, respostas);
    await conferir(page);
    await expect(campo(page, i)).toHaveAttribute('aria-invalid', 'true');
    await expect(avancar(page)).toBeDisabled();
    await campo(page, i).fill(GABARITO[n - 1][i]);
    await conferir(page);
    await expect(avancar(page)).toBeEnabled();
  }
});

test('sessão auxiliar pontua separadamente e preserva a revisão da Alice', async ({ page }) => {
  await page.goto(URL);
  await page.getByRole('button', { name: /Alice/ }).click();
  await page.locator(ALICE).click();
  await botao(item(page, 0), 'Informar sobre acontecimentos.').click();
  await conferir(page);
  await expect(pontos(page)).toHaveText('1 de 27');
  const estadoAlice = await page.evaluate((key) => localStorage.getItem(key), CHAVE_ALICE);
  expect(estadoAlice).not.toBeNull();

  await abrir(page);
  await expect(page.locator(ALICE)).toBeHidden();
  await responder(page, 1);
  await conferir(page);
  await painelResponsavel(page);
  await sessao(page).selectOption('responsavel');
  await expect(pontos(page)).toHaveText('0 de 30');
  await saltar(page, 8);
  await responder(page, 8);
  await conferir(page);
  await expect(pontos(page)).toHaveText('1 de 30');
  const estados = await page.evaluate(
    ([p, a]) => [p, a].map((k) => JSON.parse(localStorage.getItem(k))),
    [CHAVE, AUX]
  );
  expect(Object.keys(estados[0].pontuadas)).toEqual(['aventuras-q1']);
  expect(Object.keys(estados[1].pontuadas)).toEqual(['aventuras-q8']);
  await sessao(page).selectOption('mariana');
  await expect(pontos(page)).toHaveText('1 de 30');
  await page.locator('#botao-inicio').click();
  await page.getByRole('button', { name: /Alice/ }).click();
  await expect(page.locator(CARTAO)).toBeHidden();
  await page.locator(ALICE).click();
  await expect(page.locator('#gramatica-contador')).toHaveText('Questão 1 de 27');
  await expect(pontos(page)).toHaveText('1 de 27');
  expect(await page.evaluate((key) => localStorage.getItem(key), CHAVE_ALICE)).toBe(estadoAlice);
});

test('ditados em pt-BR só tocam por ação e cancelam ao sair', async ({ page }) => {
  await page.addInitScript(() => {
    window.__ditado = { falas: [], cancelamentos: 0 };
    window.SpeechSynthesisUtterance = function (text) {
      this.text = text;
    };
    window.speechSynthesis.getVoices = () => [
      { name: 'Voz local', lang: 'pt-BR', localService: true },
    ];
    window.speechSynthesis.resume = () => {};
    window.speechSynthesis.cancel = () => window.__ditado.cancelamentos++;
    window.speechSynthesis.speak = (fala) => window.__ditado.falas.push(fala);
  });
  await abrir(page);
  const chamadas = () =>
    page.evaluate(() =>
      window.__ditado.falas.map(({ text, lang, rate }) => ({ text, lang, rate }))
    );
  const cancelamentos = () => page.evaluate(() => window.__ditado.cancelamentos);
  for (const n of [29, 30]) {
    await saltar(page, n);
    await page.keyboard.press('Escape');
    const anteriores = (await chamadas()).length;
    const segredo = GABARITO[n - 1][0];
    await expect(page.locator('#tela-gramatica-mariana')).not.toContainText(segredo);
    await expect(campo(page, 0)).toHaveValue('');
    expect(await chamadas()).toHaveLength(anteriores);
    await page.locator('[data-ouvir-ditado-gramatica]').click();
    await expect.poll(async () => (await chamadas()).length).toBe(anteriores + 1);
    const fala = (await chamadas()).at(-1);
    expect(fala.text).toContain(segredo);
    expect(fala.lang).toBe('pt-BR');
    expect(fala.rate).toBeLessThan(1);
    await page.locator('[data-repetir-ditado-gramatica]').click();
    await expect.poll(async () => (await chamadas()).length).toBe(anteriores + 2);
    await page.locator('[data-parar-ditado-gramatica]').click();
    await expect(page.locator('.status-ditado-gramatica')).toHaveText('Áudio interrompido.');
    await expect(campo(page, 0)).toHaveValue('');
    await page.locator('[data-ouvir-ditado-gramatica]').click();
    const antesDeSair = await cancelamentos();
    if (n === 29) await saltar(page, 30);
    else await page.locator('#botao-inicio').click();
    expect(await cancelamentos()).toBeGreaterThan(antesDeSair);
  }
});

test('Desktop Amplo, leitura, artes e celular usam o ambiente existente', async ({ page }) => {
  test.setTimeout(90000);
  await page.setViewportSize({ width: 1920, height: 1080 });
  await abrir(page);
  await saltar(page, 5);
  await page.keyboard.press('Escape');
  await expect(page.locator('#tela-gramatica-mariana')).toHaveClass(/layout-desktop-amplo/);
  const esquerda = await page.locator('.leitura-gramatica').boundingBox();
  const direita = await page.locator('.respostas-gramatica').boundingBox();
  expect(esquerda.x + esquerda.width).toBeLessThanOrEqual(direita.x);
  expect(
    (await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze())
      .violations
  ).toEqual([]);
  await page.setViewportSize({ width: 390, height: 844 });
  const vistos = new Set();
  for (const n of [1, 2, 4, 5, 9, 12, 13, 14, 17, 18, 19, 20, 22, 23, 24, 25, 26, 27, 28, 30]) {
    await saltar(page, n);
    await page.keyboard.press('Escape');
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
      .toBeLessThanOrEqual(390);
    const imagens = page.locator('img[src*="gramatica-aventuras-dezembro"]:visible');
    if (n === 13) await expect(imagens).toHaveCount(0);
    if (n === 23) await expect(page.locator('img[src$="/catalogo.svg"]')).toHaveCount(0);
    for (const img of await imagens.all()) {
      vistos.add(await img.getAttribute('src'));
      await expect(img).toHaveAttribute('alt', /\S/);
      await expect.poll(() => img.evaluate((e) => e.complete && e.naturalWidth > 0)).toBe(true);
    }
  }
  expect(vistos.size).toBe(29);
});

test('agrupa Q16 Q19 e Q22 com apoios próximos em desktop e celular', async ({ page }) => {
  test.setTimeout(90000);
  const partes = {
    16: [
      ['Escrevendo nomes próprios', 5, 'ana silva → Ana Silva'],
      ['Descobrindo os nomes gerais', 4, 'Portugal → país'],
      ['Testando o que aprendeu', 1, 'A. cidade — Recife'],
    ],
    19: [
      ['Masculino ou feminino?', 6, 'O lápis é masculino'],
      ['Artigos definidos e indefinidos', 4, 'Um livro'],
      ['Aprendendo a consultar o dicionário', 3, 'Pintor: pessoa que realiza pinturas'],
    ],
    22: [
      ['Transformando para o singular', 4, 'as estrelas → a estrela'],
      ['Consultando o minidicionário', 4, 'diretoras → diretor'],
      ['Investigando uma frase', 3, 'Os meninos carregaram as mochilas.'],
    ],
  };
  await abrir(page);
  for (const [width, height] of [
    [1920, 1080],
    [390, 844],
  ]) {
    await page.setViewportSize({ width, height });
    for (const [n, grupos] of Object.entries(partes)) {
      await saltar(page, Number(n));
      await page.keyboard.press('Escape');
      await expect(page.locator('.parte-gramatica')).toHaveCount(3);
      for (const [titulo, quantidade, exemplo] of grupos) {
        const parte = page.getByRole('region', { name: titulo });
        await expect(parte).toContainText(new RegExp(exemplo.replace(/[?.]/g, '\\$&'), 'i'));
        const itens = parte.locator('[data-resposta-gramatica], [data-item-gramatica]');
        await expect(itens).toHaveCount(quantidade);
        const fimDaInstrucao = await parte.locator('header').boundingBox();
        const primeiro = await parte
          .locator('label.campo-mariana, [data-item-gramatica]')
          .first()
          .boundingBox();
        const distancia = primeiro.y - (fimDaInstrucao.y + fimDaInstrucao.height);
        expect(distancia).toBeGreaterThanOrEqual(0);
        expect(distancia).toBeLessThan(125);
      }
      if (Number(n) === 19) {
        const exemplo = page
          .getByRole('region', { name: 'Aprendendo a consultar o dicionário' })
          .locator('header');
        await expect(exemplo).not.toContainText(/\b(professor|faxineiro|jogador)\b/i);
      }
      if (Number(n) === 22) {
        const parte = page.getByRole('region', { name: 'Investigando uma frase' });
        await expect(parte.locator('blockquote')).toHaveText(
          '“Os meninos carregaram as mochilas.”'
        );
        for (const i of [8, 9, 10])
          await expect(parte.locator('[data-resposta-gramatica="' + i + '"]')).toBeVisible();
        await campo(page, 10).scrollIntoViewIfNeeded();
        await expect(parte.locator('blockquote')).toBeInViewport();
      }
    }
  }
});

test('restaura estado v1 anterior ao refinamento e abre catálogo só após o acerto', async ({
  page,
}) => {
  test.setTimeout(90000);
  const anterior = {
    versao: 1,
    questaoAtual: 15,
    respostas: {
      'aventuras-q16': [
        'Sofia Martins',
        'Escola Horizonte',
        'Recife',
        'Pernambuco',
        'Brasil',
        'cidade',
        'estado',
        'país',
        'escola',
        'a',
      ],
      'aventuras-q19': ['Masculino', '', '', '', '', '', 'o', '', '', '', 'professor'],
    },
    corrigidas: { 'aventuras-q16': true },
    pontuadas: { 'aventuras-q16': true },
    conferidas: { 'aventuras-q16': true },
    pontos: 1,
    finalizada: false,
  };
  const salvo = JSON.stringify(anterior);
  await page.addInitScript(
    ([key, valor]) => {
      if (!localStorage.getItem(key)) localStorage.setItem(key, valor);
    },
    [CHAVE, salvo]
  );
  await abrir(page);
  await expect(page.locator('#gramatica-contador')).toHaveText('Questão 16 de 30');
  await expect(campo(page, 9)).toHaveValue('a');
  await expect(avancar(page)).toBeEnabled();
  expect(await page.evaluate((k) => localStorage.getItem(k), CHAVE)).toBe(salvo);
  await conferir(page);
  await expect(pontos(page)).toHaveText('1 de 30');
  await saltar(page, 19);
  await expect(botao(item(page, 0), 'Masculino')).toHaveAttribute('aria-pressed', 'true');
  await expect(botao(item(page, 10), 'professor')).toHaveAttribute('aria-pressed', 'true');
  await saltar(page, 22);
  await page.keyboard.press('Escape');
  await expect(page.locator('.estudo-gramatica')).toBeHidden();
  await responder(page, 22);
  await conferir(page);
  await page.locator('.estudo-gramatica summary').click();
  const cartoes = page.locator('.grade-estudo-gramatica li');
  await expect(cartoes).toHaveCount(17);
  await expect(cartoes.filter({ hasText: 'Cardume' })).toContainText('Peixes');
  for (const [width, height] of [
    [1920, 1080],
    [390, 844],
  ]) {
    await page.setViewportSize({ width, height });
    // O redimensionamento pode retornar antes de o Chromium atualizar a geometria.
    // Aguarde o contrato visual real, sem aceitar o layout anterior nem usar pausa fixa.
    await expect
      .poll(() =>
        cartoes.evaluateAll((elementos, largura) => {
          const primeiro = elementos[0].getBoundingClientRect();
          const segundo = elementos[1].getBoundingClientRect();
          return {
            viewport: window.innerWidth,
            disposicao:
              largura === 390 ? segundo.top >= primeiro.bottom : segundo.top === primeiro.top,
            semRolagemHorizontal: document.documentElement.scrollWidth <= largura,
          };
        }, width)
      )
      .toEqual({ viewport: width, disposicao: true, semRolagemHorizontal: true });
    const [primeiro, segundo] = await Promise.all([
      cartoes.nth(0).boundingBox(),
      cartoes.nth(1).boundingBox(),
    ]);
    expect(primeiro.width).toBeGreaterThanOrEqual(220);
    if (width === 390) expect(segundo.y).toBeGreaterThan(primeiro.y);
    else expect(segundo.y).toBe(primeiro.y);
    for (const imagem of await cartoes.locator('img').all()) {
      expect(await imagem.evaluate((img) => img.naturalWidth)).toBeGreaterThan(0);
      expect((await imagem.boundingBox()).height).toBeGreaterThanOrEqual(100);
    }
  }
  await campo(page, 0).fill('as ave');
  await expect(page.locator('.estudo-gramatica')).toBeHidden();
  await campo(page, 0).fill('a ave');
  await conferir(page);
  await expect(pontos(page)).toHaveText('2 de 30');
  await abrir(page);
  await expect(page.locator('#gramatica-contador')).toHaveText('Questão 22 de 30');
  await expect(page.locator('.estudo-gramatica summary')).toBeVisible();
  await avancar(page).click();
  await expect(page.locator('.estudo-gramatica')).toHaveCount(0);
  await expect(page.locator('#gramatica-contador')).toHaveText('Questão 23 de 30');
});
