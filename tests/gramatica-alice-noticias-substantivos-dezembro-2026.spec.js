const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

const URL = '/ambiente_interativo/index.html';
const CARTAO = '#abrir-alice-gramatica-noticias-substantivos-dezembro-2026';
const CHAVE = 'revisoesEscolares.alice.gramatica.noticiasSubstantivosDezembro2026.v1';
const AUX = 'revisoesEscolares.alice.gramatica.noticiasSubstantivosDezembro2026.responsavel.v1';
const ANTIGA = 'revisoesEscolares.alice.gramatica.hTilVocabulario.v1';
const GABARITO = [
  ['Informar sobre acontecimentos.'],
  [
    'Título do texto.',
    'Parte inicial com as principais informações.',
    'Parte que apresenta mais detalhes.',
    'Indicação da origem ou publicação das informações.',
    'Dia em que o texto foi publicado.',
  ],
  [
    'Turma arrecada livros para a biblioteca',
    'No dia 23 de novembro de 2026, os alunos da Escola Girassol arrecadaram 40 livros infantis no Recife, em Pernambuco, para ajudar a biblioteca da escola.',
  ],
  ['Os alunos arrecadaram livros.', 'Os alunos da Escola Girassol.', '40'],
  ['Recife', 'Pernambuco', '23 de novembro'],
  ['Incentivar a leitura.', 'Colocaram os livros em caixas.', 'Professora Clara'],
  ['Jornal Mirim', '24 de novembro de 2026', 'Não'],
  ['Bombeiros salvam cachorro em Olinda.', 'Em uma praça.', 'Para uma clínica veterinária.'],
  ['Verdadeiro', 'Verdadeiro', 'Falso', 'Verdadeiro', 'Falso'],
  ['Tesoura', 'Régua', 'Estojo', 'Livro', 'Comum'],
  ['D', 'sapato', 'sa', 'pa', 'to', 'comum'],
  ['pato', 'lago', 'pato', 'lago', 'parque'],
  ['casa', 'mala', 'gata', 'sapato', 'sim'],
  ['Comum', 'Próprio', 'Comum', 'Próprio', 'Comum', 'Próprio', 'Comum', 'Próprio'],
  ['Sofia', 'Pedro', 'Laura', 'próprio'],
  ['Recife', 'Pernambuco', 'Brasil', 'cidade', 'estado', 'país'],
  ['bicicleta', 'Sofia', 'Helena Martins', 'próprio'],
  [
    'O',
    'A',
    'O',
    'A',
    'O',
    'A',
    'Masculino',
    'Feminino',
    'Masculino',
    'Feminino',
    'Masculino',
    'Feminino',
  ],
  [
    ['P', 'A', 'T', 'O'],
    'CASA',
    ['L', 'I', 'V', 'R', 'O'],
    ['M', 'O', 'L', 'A'],
    'Masculino',
    'Feminino',
    'Masculino',
    'Feminino',
  ],
  ['irmã', 'avó', 'coelha', 'vizinha', 'cantora', 'a amiga', 'a gata'],
  [
    'Masculino',
    'Feminino',
    'Masculino',
    'Feminino',
    'cachorro',
    'Helena',
    'MO — CHI — LA',
    'Feminino',
  ],
  ['A estrela', 'As estrelas', 'As bolas', 'O peixe', 'Singular', 'Plural', 'Plural', 'Singular'],
  ['os copos', 'as janelas', 'os brinquedos', 'as mochilas', 'a banana', 'o caderno'],
  ['flores', 'animais', 'pães', 'corações'],
  [
    'tartaruga',
    'coelhos',
    'as tartarugas',
    'o coelho',
    'Comum, feminino e singular',
    'Comum, masculino e plural',
  ],
  ['borboleta'],
  ['A menina levou os livros.'],
];
const ESCRITA = [11, 12, 13, 15, 16, 17, 20, 23, 24, 26, 27];

const item = (page, i) => page.locator('[data-item-gramatica="' + i + '"]');
const campo = (page, i) => page.locator('[data-resposta-gramatica="' + i + '"]');
const botao = (area, name) => area.getByRole('button', { name, exact: true });
const conferir = (page) => botao(page, 'Conferir').click();
const avancar = (page) => page.locator('#gramatica-proxima');
const pontos = (page) => page.locator('#gramatica-pontos');

async function abrir(page, carregar = true) {
  if (carregar) {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(URL);
  }
  await page.getByRole('button', { name: /Alice/ }).click();
  await page.locator(CARTAO).click();
}

async function saltar(page, n) {
  const faixa = page.locator('#gramatica-modo-responsavel');
  if (!(await faixa.isVisible())) {
    await page.locator('#gramatica-titulo-questao').focus();
    await page.keyboard.press('Control+Alt+R');
  }
  await page.locator('#gramatica-modo-responsavel-questao').fill(String(n));
  await botao(page, 'Ir').click();
  await expect(page.locator('#gramatica-contador')).toHaveText('Questão ' + n + ' de 27');
}

async function responder(page, n, respostas = GABARITO[n - 1]) {
  for (const [i, resposta] of respostas.entries()) {
    if (ESCRITA.includes(n)) {
      await campo(page, i).fill(resposta);
    } else if (Array.isArray(resposta)) {
      for (const letra of resposta) await botao(item(page, i), letra).click();
    } else {
      await botao(item(page, i), resposta).click();
    }
  }
}

test('percurso editorial independente das 27 questões vale 27 pontos', async ({ page }) => {
  test.setTimeout(120_000);
  const erros = [];
  page.on('pageerror', (error) => erros.push(error.message));
  await page.goto(URL);
  await page.getByRole('button', { name: /Mariana/ }).click();
  await expect(page.locator(CARTAO)).toBeHidden();
  await page.locator('#botao-inicio').click();
  await abrir(page, false);
  for (let n = 1; n <= 27; n++) {
    await expect(page.locator('#gramatica-contador')).toHaveText('Questão ' + n + ' de 27');
    const apoio = page.locator('.texto-leitura-questionario');
    if (n < 8) await expect(apoio).toContainText('Turma arrecada livros para a biblioteca');
    if (n === 8 || n === 9) await expect(apoio).toContainText('Filhote é resgatado em uma praça');
    await responder(page, n);
    await conferir(page);
    await expect(pontos(page)).toHaveText(n + ' de 27');
    await avancar(page).click();
  }
  await expect(page.getByRole('heading', { name: 'Parabéns, Alice!' })).toBeVisible();
  await page.reload();
  await abrir(page, false);
  await expect(pontos(page)).toHaveText('27 de 27');
  await expect(page.getByRole('heading', { name: 'Parabéns, Alice!' })).toBeVisible();
  expect(erros).toEqual([]);
});

test('corrige erros, conserva apoio e ordem ao recarregar e exige grafia e artigos', async ({
  page,
}) => {
  await abrir(page);
  await botao(item(page, 0), 'Ensinar a preparar uma receita.').click();
  await conferir(page);
  await expect(avancar(page)).toBeDisabled();
  await responder(page, 1);
  await conferir(page);
  await avancar(page).click();
  await responder(page, 2, GABARITO[1].slice(0, 4));
  await conferir(page);
  await expect(pontos(page)).toHaveText('1 de 27');
  await page.locator('#gramatica-voltar').click();
  await conferir(page);
  await expect(pontos(page)).toHaveText('1 de 27');
  await avancar(page).click();
  await page.reload();
  await abrir(page, false);
  await expect(page.locator('#gramatica-contador')).toHaveText('Questão 2 de 27');
  await expect(page.getByRole('region', { name: 'Jornal infantil' })).toContainText('Jornal Mirim');
  await expect(botao(item(page, 0), 'Título do texto.')).toHaveAttribute('aria-pressed', 'true');
  await botao(item(page, 4), GABARITO[1][4]).click();
  await conferir(page);
  await conferir(page);
  await expect(pontos(page)).toHaveText('2 de 27');

  await saltar(page, 19);
  await botao(item(page, 0), 'O').focus();
  await page.keyboard.press('Space');
  await item(page, 0).getByRole('button', { name: 'Retirar da posição 1: O' }).click();
  await responder(page, 19);
  await conferir(page);
  await expect(pontos(page)).toHaveText('3 de 27');
  await avancar(page).click();
  await page.locator('#gramatica-voltar').click();
  await expect(
    item(page, 0).getByRole('button', { name: 'Retirar da posição 1: P' })
  ).toBeVisible();

  for (const [n, i, erro] of [
    [15, 0, 'sofia'],
    [17, 2, 'Helena martins'],
    [20, 5, 'amiga'],
    [23, 0, 'os copo'],
    [24, 2, 'paes'],
    [27, 0, 'A menina levou os livros'],
    [27, 0, 'a menina levou os livros.'],
  ]) {
    await saltar(page, n);
    const tentativas = GABARITO[n - 1].slice();
    tentativas[i] = erro;
    await responder(page, n, tentativas);
    await conferir(page);
    await expect(campo(page, i)).toHaveAttribute('aria-invalid', 'true');
    await expect(avancar(page)).toBeDisabled();
    // Na frase, confira os dois erros antes de registrar o acerto definitivo.
    if (n === 27 && erro.endsWith('livros')) continue;
    await campo(page, i).fill(GABARITO[n - 1][i]);
    await conferir(page);
    await expect(avancar(page)).toBeEnabled();
  }
});

test('Modo Responsável isola progresso, salto e limpeza sem contaminar revisão anterior', async ({
  page,
}) => {
  await abrir(page);
  await responder(page, 1);
  await conferir(page);
  await saltar(page, 8);
  await expect(pontos(page)).toHaveText('1 de 27');
  const sessao = page.locator('#gramatica-modo-responsavel-sessao');
  await sessao.selectOption('responsavel');
  await expect(pontos(page)).toHaveText('0 de 27');
  await saltar(page, 8);
  await responder(page, 8);
  await conferir(page);
  await expect(pontos(page)).toHaveText('1 de 27');
  const [principal, auxiliar] = await page.evaluate(
    ([a, b]) => [a, b].map((k) => JSON.parse(localStorage.getItem(k))),
    [CHAVE, AUX]
  );
  expect(Object.keys(principal.pontuadas)).toEqual(['noticias-q1']);
  expect(Object.keys(auxiliar.pontuadas)).toEqual(['noticias-q8']);
  await page.evaluate(
    ([chave, antiga]) => {
      localStorage.setItem(antiga, '{"preservar":true}');
      window.QuestionariosRevisoes.limpar(chave, false);
    },
    ['alice-gramatica-noticias-substantivos-dezembro-2026', ANTIGA]
  );
  await expect(pontos(page)).toHaveText('0 de 27');
  expect(await page.evaluate((k) => localStorage.getItem(k), ANTIGA)).toBe('{"preservar":true}');
  await saltar(page, 1);
  await sessao.selectOption('alice');
  await expect(pontos(page)).toHaveText('1 de 27');

  await page.locator('#botao-inicio').click();
  await page.getByRole('button', { name: /Alice/ }).click();
  await page.locator('#abrir-gramatica-h-til').click();
  await expect(page.locator('#tela-gramatica-mariana')).not.toHaveClass(/layout-desktop-amplo/);
  await expect(page.locator('#gramatica-faixa-modo-responsavel')).toBeHidden();
});

test('estado inválido ou armazenamento bloqueado permite estudo e correção', async ({ page }) => {
  await abrir(page);
  await page.evaluate((k) => localStorage.setItem(k, '{invalido'), CHAVE);
  await page.reload();
  await abrir(page, false);
  await expect(pontos(page)).toHaveText('0 de 27');
  await page.evaluate(() => {
    Object.defineProperty(window, 'localStorage', {
      configurable: true,
      get() {
        throw new Error('Armazenamento bloqueado para o cenário');
      },
    });
  });
  await responder(page, 1);
  await conferir(page);
  await avancar(page).click();
  await expect(page.locator('#gramatica-contador')).toHaveText('Questão 2 de 27');
  await expect(pontos(page)).toHaveText('1 de 27');
});

test('ditados são acionados em pt-BR, mantêm segredo e cancelam na troca', async ({ page }) => {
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
  for (const n of [26, 27]) {
    await saltar(page, n);
    await page.keyboard.press('Escape');
    const segredo = GABARITO[n - 1][0];
    const anterior = (await chamadas()).length;
    const limpar = await cancelamentos();
    await expect(page.locator('#tela-gramatica-mariana')).not.toContainText(segredo);
    await expect(campo(page, 0)).toHaveValue('');
    expect(await chamadas()).toHaveLength(anterior);
    await page.locator('[data-ouvir-ditado-gramatica]').click();
    await expect.poll(async () => (await chamadas()).length).toBe(anterior + 1);
    const fala = (await chamadas()).at(-1);
    expect(fala.text).toContain(segredo);
    expect(fala.lang).toBe('pt-BR');
    expect(fala.rate).toBeLessThan(1);
    await page.locator('[data-repetir-ditado-gramatica]').click();
    await expect.poll(async () => (await chamadas()).length).toBe(anterior + 2);
    await page.locator('[data-parar-ditado-gramatica]').click();
    await expect(page.locator('.status-ditado-gramatica')).toHaveText('Áudio interrompido.');
    expect(await cancelamentos()).toBeGreaterThan(limpar);
    await page.locator('[data-ouvir-ditado-gramatica]').click();
    await expect(campo(page, 0)).toHaveValue('');
    const antesDeSair = await cancelamentos();
    if (n === 26) await saltar(page, 27);
    else await page.locator('#botao-inicio').click();
    expect(await cancelamentos()).toBeGreaterThan(antesDeSair);
  }
});

test('ilustrações carregam, conteúdo cabe em celular e Desktop Amplo organiza notícia', async ({
  page,
}) => {
  test.setTimeout(65_000);
  await page.setViewportSize({ width: 1920, height: 1080 });
  await abrir(page);
  await saltar(page, 3);
  await page.keyboard.press('Escape');
  await expect(page.locator('#tela-gramatica-mariana')).toHaveClass(/layout-desktop-amplo/);
  const apoio = await page.locator('.leitura-gramatica').boundingBox();
  const perguntas = await page.locator('.respostas-gramatica').boundingBox();
  expect(apoio.x + apoio.width).toBeLessThanOrEqual(perguntas.x);
  expect(
    (await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze())
      .violations
  ).toEqual([]);
  await page.setViewportSize({ width: 390, height: 844 });
  const vistos = new Set();
  for (const n of [1, 3, 8, 10, 11, 12, 13, 15, 17, 18, 19, 21, 22, 23, 25, 27]) {
    await saltar(page, n);
    await page.keyboard.press('Escape');
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
      .toBeLessThanOrEqual(390);
    for (const img of await page.locator('img[src*="gramatica-noticias-dezembro"]').all()) {
      const src = await img.getAttribute('src');
      vistos.add(src);
      await expect.poll(() => img.evaluate((e) => e.complete && e.naturalWidth > 0)).toBe(true);
      if (!(await img.evaluate((e) => e.classList.contains('icone-etapa')))) {
        await expect(img).toHaveAttribute('alt', /\S/);
      }
    }
  }
  expect(vistos.size).toBe(28);
});
