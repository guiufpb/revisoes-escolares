const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

const ID = 'mariana-matematica-multiplicacao-desafios-dezembro-2026';
const CHAVE = 'revisoesEscolares.mariana.matematica.multiplicacaoDesafiosDezembro2026.v1';
const AUX = 'revisoesEscolares.mariana.matematica.multiplicacaoDesafiosDezembro2026.responsavel.v1';
const VIZINHA = 'revisoesEscolares.mariana.matematica.contasDiaADia.v1';
const CARTAO = '#abrir-matematica-multiplicacao-desafios-dezembro-2026';
const URL = '/ambiente_interativo/index.html';
const TITULO = 'Multiplicação e desafios matemáticos';

// Oráculo independente do cadastro: posições das alternativas e valores numéricos do roteiro.
const GABARITO = [
  [5, 3, 15],
  ['B', 'C', 'A'],
  [4, 6, 24],
  [6, [1, 3, 4, 6, 7, 8]],
  [8, 12, 20],
  [12, 20],
  [10, 18, 16],
  [18, 14, 'A'],
  [12, 21, 27],
  [21, 24, 18],
  ['C', 36, 24],
  [25, 40, 45],
  [0, 7, 8],
  [18, 24, 32, 50],
  [7, 9],
  ['A', 48],
  ['B', 'C'],
  ['C', 'A', 'B'],
  ['A', 7],
  [4, 3, 5, 2],
  [[3, 2, 4, 1], 6, 18],
  ['B', 'C', 'A'],
  [18, 27],
  [45, 75],
  [85, 84],
  [26, 27],
  [43, 14],
  [6, 9, 'C'],
  [16, 24, 'B'],
  [18, 43, 26, 20],
];

const conteudo = (page) => page.locator('#gramatica-conteudo');
const campos = (page) => conteudo(page).locator('[data-resposta-gramatica]');
const proxima = (page) => page.locator('#gramatica-proxima');
const feedback = (page) => conteudo(page).getByRole('status');
const ponto = (page) => page.locator('#gramatica-pontos');
const conferir = (page) => conteudo(page).getByRole('button', { name: 'Conferir', exact: true });
const estado = (page, chave = CHAVE) =>
  page.evaluate((key) => JSON.parse(localStorage.getItem(key)), chave);
const grupo = (page, i) => conteudo(page).locator('[data-item-gramatica="' + i + '"]');
const opcao = (page, i, letra) =>
  grupo(page, i).getByRole('button', { name: new RegExp('^' + letra + '\\) ') });
const marcar = (page, posicao) =>
  conteudo(page).locator('[data-selecao-misto="1:' + (posicao - 1) + '"]');
const colocar = (page, posicao) =>
  conteudo(page).locator('[data-colocar-ordem-misto="0:' + (posicao - 1) + '"]');

async function abrir(page) {
  await page.getByRole('button', { name: /Mariana/ }).click();
  await page.locator('#materia-matematica').click();
  await page.locator(CARTAO).click();
  await expect(conteudo(page)).toBeVisible();
}

async function preparar(page, n) {
  await page.evaluate(
    ({ key, indice }) =>
      localStorage.setItem(key, JSON.stringify({ versao: 1, questaoAtual: indice })),
    { key: CHAVE, indice: n - 1 }
  );
  await page.reload();
  await abrir(page);
}

async function responder(page, n, respostas = GABARITO[n - 1]) {
  const digitacao = await campos(page).count();
  for (const [i, resposta] of respostas.entries()) {
    if (digitacao) {
      await campos(page).nth(i).fill(String(resposta));
    } else if (Array.isArray(resposta)) {
      for (const posicao of resposta)
        await (n === 4 ? marcar(page, posicao) : colocar(page, posicao)).click();
    } else if (typeof resposta === 'string') {
      await opcao(page, i, resposta).click();
    } else {
      await grupo(page, i)
        .getByRole('button', { name: new RegExp('^' + resposta + '(?: |$)') })
        .click();
    }
  }
  await conferir(page).click();
}

async function modoResponsavel(page) {
  await conferir(page).focus();
  await page.keyboard.press('Control+Alt+R');
}

test.beforeEach(async ({ page }) => {
  await page.goto(URL);
});

test('cartão exclusivo de Mariana, seis blocos, 30 questões e 82 subitens', async ({ page }) => {
  const revisao = await page.evaluate((id) => window.QuestionariosRevisoes.obterRevisao(id), ID);
  expect(revisao).toMatchObject({
    chave: CHAVE,
    aluno: 'mariana',
    materia: 'Matemática',
    titulo: TITULO,
  });
  expect(revisao.questoes.map((q) => q.itens.length)).toEqual(GABARITO.map((q) => q.length));
  expect(new Set(revisao.questoes.map((q) => q.bloco)).size).toBe(6);
  expect(new Set(revisao.questoes.flatMap((q) => q.itens.map((i) => i.id))).size).toBe(82);
  expect(revisao.questoes.every((q) => !q.ditado && q.sucesso && q.dica)).toBe(true);
  await page.getByRole('button', { name: /Alice/ }).click();
  await page.locator('#materia-matematica').click();
  await expect(page.locator(CARTAO)).toBeHidden();
  await page.goto(URL);
  await abrir(page);
  await expect(page.locator('#gramatica-contador')).toHaveText('Questão 1 de 30');
  await expect(ponto(page)).toHaveText('0 de 30');
});

test('gabarito independente completa os 82 subitens pela interface e encerra com 30 pontos', async ({
  page,
}) => {
  test.setTimeout(180_000);
  await abrir(page);
  const letras = [];
  const numeros = [];
  for (const [i, respostas] of GABARITO.entries()) {
    await expect(proxima(page)).toBeDisabled();
    await expect(conteudo(page).getByRole('heading', { name: 'Parabéns, Mariana!' })).toHaveCount(
      0
    );
    for (const [j, resposta] of respostas.entries()) {
      if (typeof resposta === 'string') {
        const botoes = grupo(page, j).locator('[data-opcao-gramatica]');
        expect(
          (await botoes.allTextContents()).map(
            (texto) => texto.trim().match(/^[○✓]? ?([ABC])\)/)?.[1]
          )
        ).toEqual(['A', 'B', 'C']);
        letras.push(resposta);
      } else if (typeof resposta === 'number' && (await grupo(page, j).count())) {
        const botoes = grupo(page, j).locator('[data-opcao-gramatica]');
        const opcoes = (await botoes.allTextContents()).map((texto) =>
          Number(texto.match(/\d+/)?.[0])
        );
        numeros.push(opcoes.indexOf(resposta) + 1);
      }
    }
    await responder(page, i + 1);
    await expect(proxima(page)).toBeEnabled();
    await expect(ponto(page)).toHaveText(i + 1 + ' de 30');
    await expect(feedback(page)).toHaveClass(/sucesso/);
    if (i < 29) await proxima(page).click();
  }
  expect(letras.join('')).toBe('BCAACABCCABABCACB');
  expect(numeros).toEqual([2, 1, 3, 2, 1, 3, 2, 1, 3, 2, 1, 2, 3]);
  await expect(proxima(page)).toHaveText('Concluir revisão →');
  await proxima(page).click();
  await expect(conteudo(page).getByRole('heading', { name: 'Parabéns, Mariana!' })).toBeVisible();
  expect(await estado(page)).toMatchObject({ pontos: 30, finalizada: true });
  await page.reload();
  await abrir(page);
  await expect(conteudo(page).getByRole('heading', { name: 'Parabéns, Mariana!' })).toBeVisible();
});

test('erro parcial, edição após acerto, retorno, recarga e reabertura preservam um único ponto', async ({
  page,
}) => {
  await abrir(page);
  await responder(page, 1, [7, 3, 15]);
  await expect(feedback(page)).toContainText('Conte apenas as caixas.');
  await expect(feedback(page)).not.toContainText('Observe uma única caixa.');
  await expect(campos(page).nth(1)).toHaveValue('3');
  await expect(campos(page).first()).toHaveAttribute('aria-invalid', 'true');
  await expect(proxima(page)).toBeDisabled();
  await campos(page).first().fill('5');
  await conferir(page).click();
  await expect(ponto(page)).toHaveText('1 de 30');
  await campos(page).first().fill('8');
  await expect(proxima(page)).toBeDisabled();
  await expect(feedback(page)).not.toContainText('cinco grupos');
  await campos(page).first().fill('05');
  await conferir(page).click();
  await proxima(page).click();
  await page.locator('#gramatica-voltar').click();
  await expect(campos(page).first()).toHaveValue('05');
  await page.reload();
  await abrir(page);
  await expect(campos(page).nth(1)).toHaveValue('3');
  await expect(proxima(page)).toBeEnabled();
  await conferir(page).click();
  expect(await estado(page)).toMatchObject({ pontos: 1, tentativas: { q01: 4 } });
});

test('Q04 aceita o conjunto exato em qualquer ordem e permite retirar uma opção extra', async ({
  page,
}) => {
  await preparar(page, 4);
  await grupo(page, 0).getByRole('button', { name: '6 combinações', exact: true }).click();
  for (const n of [8, 6, 3, 5, 1, 7, 4]) await marcar(page, n).click();
  await conferir(page).click();
  await expect(proxima(page)).toBeDisabled();
  await expect(feedback(page)).toContainText('Verifique se as duas peças');
  await page.reload();
  await abrir(page);
  await expect(marcar(page, 5)).toHaveAttribute('aria-pressed', 'true');
  await marcar(page, 5).press('Space');
  await conferir(page).click();
  await expect(proxima(page)).toBeEnabled();
  await expect(ponto(page)).toHaveText('1 de 30');
});

test('Q21 rejeita ordem errada e restaura retirada e reinserção por teclado', async ({ page }) => {
  await preparar(page, 21);
  await responder(page, 21, [[1, 2, 4, 3], 6, 18]);
  await expect(proxima(page)).toBeDisabled();
  for (const n of [0, 0, 0])
    await conteudo(page)
      .locator('[data-retirar-ordem-misto="0:' + n + '"]')
      .press('Enter');
  for (const n of [2, 4, 1]) await colocar(page, n).press('Enter');
  await page.reload();
  await abrir(page);
  await expect(
    conteudo(page).getByRole('list', { name: 'Sequência ordenada' }).locator('li').first()
  ).toContainText('Dividir os 24 adesivos');
  await conferir(page).click();
  await expect(proxima(page)).toBeEnabled();
  await expect(ponto(page)).toHaveText('1 de 30');
});

test('Q10 usa valores do banco e Q13 distingue zero, vazio e formatos inválidos', async ({
  page,
}) => {
  await preparar(page, 10);
  await expect(conteudo(page).getByRole('region', { name: 'Banco de números' })).toContainText(
    '24, 18, 27, 21'
  );
  await responder(page, 10, [4, 1, 18]);
  await expect(proxima(page)).toBeDisabled();
  await campos(page).nth(0).fill('21');
  await campos(page).nth(1).fill('24');
  await conferir(page).click();
  await expect(proxima(page)).toBeEnabled();
  await preparar(page, 13);
  await responder(page, 13, ['', 7, 8]);
  await expect(proxima(page)).toBeDisabled();
  for (const invalido of ['-0', '0,0', '0.0', 'zero', '1', '0/1', '0 reais']) {
    await campos(page).first().fill(invalido);
    await conferir(page).click();
    await expect(proxima(page)).toBeDisabled();
  }
  await campos(page).first().fill('0');
  await conferir(page).click();
  await expect(proxima(page)).toBeEnabled();
  await campos(page).first().fill('  000  ');
  await conferir(page).click();
  await expect(ponto(page)).toHaveText('1 de 30');
  await expect(proxima(page)).toBeEnabled();
});

test('carteiras, retângulos, apoios e cardápios mostram somente os dados de cada parte', async ({
  page,
}) => {
  await preparar(page, 8);
  await responder(page, 8, [18, 14, 'B']);
  await expect(proxima(page)).toBeDisabled();
  await opcao(page, 2, 'A').click();
  await conferir(page).click();
  await expect(proxima(page)).toBeEnabled();
  await preparar(page, 11);
  await responder(page, 11, ['B', 36, 24]);
  await expect(proxima(page)).toBeDisabled();
  await expect(
    conteudo(page).getByRole('region', { name: 'Um terceiro painel' }).locator('img')
  ).toHaveCount(0);
  await opcao(page, 0, 'C').click();
  await conferir(page).click();
  await expect(proxima(page)).toBeEnabled();
  await preparar(page, 14);
  await expect(conteudo(page).locator('.ilustracao-leitura-questionario, table')).toHaveCount(0);
  await preparar(page, 28);
  await expect(
    conteudo(page).getByRole('region', { name: 'Cardápio do festival' })
  ).not.toContainText(/caju/i);
  await expect(conteudo(page).getByRole('region', { name: 'Cardápio atualizado' })).toContainText(
    /caju/i
  );
});

const gruposCaptura = [
  [3, 4, 8, 11, 18, 19, 21, 22],
  [24, 25, 26, 27, 28, 29, 30],
];

// Limita as recargas por caso sem omitir figuras ou aumentar o timeout.
for (const [indice, questoes] of gruposCaptura.entries()) {
  test(
    'figuras locais renderizam nas questões do grupo ' + (indice + 1),
    async ({ page }, info) => {
      for (const n of questoes) {
        await preparar(page, n);
        await expect
          .poll(() =>
            conteudo(page)
              .locator('img')
              .evaluateAll((imgs) => imgs.every((img) => img.complete && img.naturalWidth > 0))
          )
          .toBe(true);
        await page.screenshot({
          path: info.outputPath('q' + n + '.png'),
          fullPage: true,
          animations: 'disabled',
        });
      }
    }
  );
}

test('Q30 mantém dados, rejeita erro propagado e depende de todas as questões para encerrar', async ({
  page,
}) => {
  await preparar(page, 30);
  await responder(page, 30, [17, 42, 25, 20]);
  await expect(proxima(page)).toBeDisabled();
  await expect(campos(page).nth(3)).toHaveAttribute('aria-invalid', 'false');
  await campos(page).nth(0).fill(' 018 ');
  await conferir(page).click();
  await expect(campos(page).nth(1)).toHaveValue('42');
  await expect(proxima(page)).toBeDisabled();
  await campos(page).nth(1).fill('43');
  await campos(page).nth(2).fill('26');
  await conferir(page).click();
  await expect(proxima(page)).toBeEnabled();
  await proxima(page).click();
  await expect(conteudo(page).getByRole('heading', { name: 'Parabéns, Mariana!' })).toHaveCount(0);
  expect(await estado(page)).toMatchObject({ pontos: 1, finalizada: false });
});

test('Modo Responsável mantém chaves e posições independentes e limpa somente a sessão ativa', async ({
  page,
}) => {
  await abrir(page);
  await responder(page, 1);
  await proxima(page).click();
  const principal = await estado(page);
  await page.evaluate((key) => localStorage.setItem(key, '{"preservar":true}'), VIZINHA);
  await modoResponsavel(page);
  await page.locator('#gramatica-modo-responsavel-sessao').selectOption('responsavel');
  await page.locator('#gramatica-modo-responsavel-questao').fill('30');
  await page.getByRole('button', { name: 'Ir', exact: true }).click();
  expect(await estado(page, AUX)).toMatchObject({
    questaoAtual: 29,
    pontos: 0,
    respostas: {},
    tentativas: {},
    finalizada: false,
  });
  await page.keyboard.press('Escape');
  await responder(page, 30);
  await proxima(page).click();
  expect(await estado(page, AUX)).toMatchObject({ questaoAtual: 29, pontos: 1, finalizada: false });
  expect(await estado(page)).toEqual(principal);
  await page.reload();
  await abrir(page);
  await expect(page.locator('#gramatica-contador')).toHaveText('Questão 2 de 30');
  await modoResponsavel(page);
  await page.locator('#gramatica-modo-responsavel-sessao').selectOption('responsavel');
  await expect(page.locator('#gramatica-contador')).toHaveText('Questão 30 de 30');
  await expect(campos(page).nth(1)).toHaveValue('43');
  page.once('dialog', (dialog) => dialog.accept());
  await page.locator('#limpar-progresso').click();
  expect(await estado(page, AUX)).toBeNull();
  await page.locator('#gramatica-modo-responsavel-encerrar').click();
  expect(await estado(page)).toEqual(principal);
  expect(await estado(page, VIZINHA)).toEqual({ preservar: true });
  await expect(page.locator('#gramatica-contador')).toHaveText('Questão 2 de 30');
});

test('JSON inválido e armazenamento bloqueado permitem estudar e corrigir', async ({ page }) => {
  await page.evaluate((key) => localStorage.setItem(key, '{inválido'), CHAVE);
  await page.reload();
  await abrir(page);
  await expect(ponto(page)).toHaveText('0 de 30');
  await page.addInitScript(() => {
    for (const nome of ['getItem', 'setItem', 'removeItem']) {
      Storage.prototype[nome] = () => {
        throw new Error('armazenamento bloqueado');
      };
    }
  });
  await page.reload();
  await abrir(page);
  await responder(page, 1);
  await expect(ponto(page)).toHaveText('1 de 30');
  await expect(proxima(page)).toBeEnabled();
});

for (const [width, height] of [
  [1366, 768],
  [1920, 1080],
  [390, 844],
]) {
  const mobile = width === 390;
  test.describe('layout ' + width + ' × ' + height, () => {
    test.use({ viewport: { width, height }, hasTouch: mobile, isMobile: mobile });
    test('questão responsiva, foco acessível e saída para revisão antiga', async ({
      page,
    }, info) => {
      await preparar(page, 4);
      await expect(
        conteudo(page).getByRole('heading', { name: /Montando combinações/ })
      ).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        width
      );
      const alvo = marcar(page, 1);
      if (mobile) {
        await alvo.tap();
        await expect(alvo).toHaveAttribute('aria-pressed', 'true');
        await alvo.tap();
      } else {
        await alvo.focus();
        await expect(alvo).toBeFocused();
        await alvo.press('Space');
        await expect(alvo).toHaveAttribute('aria-pressed', 'true');
      }
      const tela = page.locator('#tela-gramatica-mariana');
      await expect(tela).toHaveClass(/layout-desktop-amplo/);
      // Mede as cores estáveis após a animação de entrada.
      await expect(tela).toHaveCSS('opacity', '1');
      const { violations } = await new AxeBuilder({ page })
        .include('#tela-gramatica-mariana')
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
      expect(violations).toEqual([]);
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
      await page.screenshot({
        path: info.outputPath('layout.png'),
        fullPage: true,
        animations: 'disabled',
      });
      await page.locator('#botao-inicio').click();
      await page.getByRole('button', { name: /Mariana/ }).click();
      await page.locator('#abrir-gramatica-mariana').click();
      await expect(tela).toBeVisible();
      await expect(tela.locator('.migalhas strong')).toHaveText('Gramática');
      await expect(tela).not.toHaveClass(/layout-desktop-amplo/);
      await expect(page.locator('#gramatica-faixa-modo-responsavel')).toBeHidden();
    });
  });
}

test('file:// funciona com bundle e ilustrações locais sem rede', async ({ page }) => {
  await page.route(/^https?:/, (route) => route.abort());
  await page.goto(pathToFileURL(path.resolve(__dirname, '../ambiente_interativo/index.html')).href);
  await abrir(page);
  await expect
    .poll(() =>
      conteudo(page)
        .locator('img')
        .evaluateAll((imgs) => imgs.every((img) => img.complete && img.naturalWidth > 0))
    )
    .toBe(true);
  await responder(page, 1);
  await expect(ponto(page)).toHaveText('1 de 30');
});
