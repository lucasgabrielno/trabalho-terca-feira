/**
 * Teste de fumaça: usa o app compilado como um usuário faria e confere
 * se cada fluxo principal funciona, incluindo a persistência após recarregar.
 *
 *   npm run build && npm run testar
 */
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { abrirNavegador, iniciarServidor, RAIZ } from './comum.mjs';

if (!existsSync(join(RAIZ, 'dist/index.html'))) {
  console.error('Rode "npm run build" antes de testar.');
  process.exit(1);
}

const esperar = (ms) => new Promise((ok) => setTimeout(ok, ms));
let falhas = 0;

function verificar(condicao, descricao) {
  console.log(`  ${condicao ? '✓' : '✗'} ${descricao}`);
  if (!condicao) falhas++;
}

/** Roda no navegador: devolve a página Ionic que está realmente na tela. */
const PAGINA_VISIVEL = `(() => {
  const visiveis = [...document.querySelectorAll('div.ion-page:not(.ion-page-hidden)')]
    .filter((p) => !p.querySelector('div.ion-page:not(.ion-page-hidden)'));
  return visiveis[visiveis.length - 1] ?? document.body;
})()`;

const servidor = await iniciarServidor(4799);
const navegador = await abrirNavegador();
const erros = [];

try {
  const p = await navegador.newPage();
  p.on('pageerror', (e) => erros.push(e.message));
  p.on('console', (m) => m.type() === 'error' && erros.push(m.text()));
  await p.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });

  const APP = `${servidor.url}/dist/index.html`;
  const hash = () => p.evaluate(() => location.hash);
  const pagina = () => p.evaluateHandle(PAGINA_VISIVEL);
  const elemento = async (seletor) => (await pagina()).$(seletor);
  const texto = async () => (await (await pagina()).evaluate((e) => e.innerText)).toLowerCase();
  const clicarTexto = async (rotulo, seletor = 'ion-button, button, ion-item, ion-tab-button') => {
    const raizBusca = seletor === 'ion-tab-button' ? await p.evaluateHandle(() => document) : await pagina();
    const ok = await raizBusca.evaluate(
      (raiz, t, sel) => {
        const alvo = [...raiz.querySelectorAll(sel)].find((el) => el.textContent.trim().includes(t));
        alvo?.click();
        return Boolean(alvo);
      },
      rotulo,
      seletor,
    );
    await esperar(1000);
    return ok;
  };
  const clicarAlerta = async (rotulo) => {
    await esperar(500);
    await p.evaluate((t) => [...document.querySelectorAll('ion-alert button')].find((b) => b.textContent.includes(t))?.click(), rotulo);
    await esperar(1300);
  };
  const digitar = async (seletor, valor, limpar = false) => {
    const campo = await elemento(seletor);
    if (limpar) {
      await campo.click({ count: 3 });
      await p.keyboard.press('Backspace');
    }
    await campo.type(valor, { delay: 20 });
    await esperar(300); // pausa humana antes de tocar no próximo botão
  };
  const lerHabitos = () => p.evaluate(() => JSON.parse(localStorage.getItem('CapacitorStorage.brota.habitos') ?? '[]'));
  const pressionado = async () => (await elemento('.botao-regar')).evaluate((b) => b.getAttribute('aria-pressed'));
  const hoje = await p.evaluate(() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  });

  console.log('1. Primeira abertura');
  await p.goto(APP, { waitUntil: 'networkidle0' });
  await p.evaluate(() => localStorage.clear());
  await p.goto(`${APP}#/`, { waitUntil: 'networkidle0' });
  await p.reload({ waitUntil: 'networkidle0' });
  await esperar(1000);
  verificar((await hash()) === '#/boas-vindas', 'sem dados, abre nas boas-vindas');
  await digitar('#campo-nome input', 'Teste');
  await clicarTexto('Começar meu jardim');
  verificar((await hash()) === '#/abas/jardim', 'botão "Começar" leva ao Jardim');
  verificar((await texto()).includes('plante seu primeiro hábito'), 'jardim vazio mostra o estado vazio');

  console.log('2. Plantar hábito');
  await clicarTexto('Plantar hábito');
  verificar((await hash()) === '#/plantar', 'abre o formulário em #/plantar');
  await clicarTexto('Plantar', 'ion-button[type="submit"]');
  verificar((await elemento('.texto-erro')) !== null, 'nome vazio mostra mensagem de erro');
  await digitar('#campo-nome-habito input', 'Beber água');
  await clicarTexto('Todo dia', '.pilula');
  await clicarTexto('Plantar', 'ion-button[type="submit"]');
  verificar((await hash()) === '#/abas/jardim', 'depois de salvar, volta ao Jardim');
  verificar((await texto()).includes('beber água'), 'novo hábito aparece na lista');

  console.log('3. Regar');
  await (await elemento('.botao-regar')).click();
  await esperar(500);
  verificar((await lerHabitos())[0]?.regas.includes(hoje), 'rega de hoje foi salva no Preferences');
  verificar((await pressionado()) === 'true', 'botão muda para "regado"');
  await (await elemento('.botao-regar')).click();
  await esperar(300);
  verificar((await lerHabitos())[0]?.regas.length === 0, 'tocar de novo desfaz a rega');
  await (await elemento('.botao-regar')).click();
  await esperar(300);

  console.log('4. Persistência');
  await p.reload({ waitUntil: 'networkidle0' });
  await esperar(1200);
  const t = await texto();
  verificar(t.includes('teste.') && t.includes('beber água'), 'nome e hábito continuam após recarregar');
  if (!t.includes('teste.')) console.log('    texto:', t.slice(0, 120).split('\n').join(' / '), '| perfil:', await p.evaluate(() => localStorage.getItem('CapacitorStorage.brota.perfil')));
  verificar((await pressionado()) === 'true', 'rega continua marcada após recarregar');

  console.log('5. Detalhe e edição');
  await (await elemento('.cartao-habito__corpo')).click();
  await esperar(1100);
  verificar((await hash()).startsWith('#/habito/'), 'toque no cartão abre o detalhe');
  verificar((await texto()).includes('broto'), 'com 1 rega a planta está no estágio Broto');
  await clicarTexto('Editar', 'ion-button[fill="outline"]');
  verificar((await hash()).startsWith('#/editar/'), 'botão Editar abre o formulário de edição');
  await digitar('#campo-nome-habito input', 'Beber 2L de água', true);
  await clicarTexto('Salvar alterações', 'ion-button[type="submit"]');
  const editado = (await lerHabitos())[0];
  verificar(editado?.nome === 'Beber 2L de água', 'nome editado foi salvo');
  verificar(editado?.regas.includes(hoje), 'edição preserva o histórico de regas');
  verificar((await hash()).startsWith('#/habito/') && (await texto()).includes('beber 2l de água'), 'volta ao detalhe com o nome novo');

  console.log('6. Arrancar planta');
  await clicarTexto('Arrancar planta');
  await clicarAlerta('Arrancar');
  verificar((await lerHabitos()).length === 0, 'planta removida do armazenamento');
  verificar((await hash()) === '#/abas/jardim', 'volta ao Jardim depois de remover');
  verificar((await texto()).includes('plante seu primeiro hábito'), 'Jardim aparece na tela (vazio)');

  console.log('7. Abas, exemplo e tema');
  await clicarTexto('Ajustes', 'ion-tab-button');
  verificar((await hash()) === '#/abas/ajustes', 'aba Ajustes abre');
  await clicarTexto('Carregar jardim de exemplo');
  await clicarAlerta('Carregar');
  verificar((await lerHabitos()).length === 5, 'jardim de exemplo carrega 5 plantas');
  await (await elemento('ion-toggle')).click();
  await esperar(400);
  verificar(await p.evaluate(() => document.documentElement.classList.contains('tema-escuro')), 'toggle ativa o tema escuro');
  await clicarTexto('Estatísticas', 'ion-tab-button');
  const est = await texto();
  verificar(est.includes('ranking de sequências') && est.includes('regas no total'), 'aba Estatísticas mostra números e ranking');
  await p.reload({ waitUntil: 'networkidle0' });
  await esperar(1000);
  verificar(await p.evaluate(() => document.documentElement.classList.contains('tema-escuro')), 'tema escuro persiste após recarregar');

  console.log('8. Apagar todos os dados');
  await clicarTexto('Ajustes', 'ion-tab-button');
  await clicarTexto('Apagar todos os dados');
  await clicarAlerta('Apagar tudo');
  verificar((await hash()) === '#/boas-vindas', 'volta para as boas-vindas');
  verificar(await p.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith('CapacitorStorage.brota')).every((k) => !k.endsWith('habitos') || localStorage.getItem(k) === '[]')), 'hábitos apagados do aparelho');

  console.log('9. Console');
  verificar(erros.length === 0, `nenhum erro no console${erros.length ? `: ${erros.join(' | ')}` : ''}`);
} finally {
  await navegador.close();
  await servidor.fechar();
}

console.log(falhas === 0 ? '\nTodos os fluxos passaram.' : `\n${falhas} verificação(ões) falharam.`);
process.exit(falhas === 0 ? 0 : 1);
