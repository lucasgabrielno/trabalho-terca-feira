/**
 * Abre o app compilado (dist/) no Chrome em tamanho de celular e tira as
 * capturas de tela usadas na documentação. Também gera o banner do README.
 *
 *   npm run build && npm run capturas
 *
 * Saídas:
 *   docs/imagens/capturas/*.png
 *   docs/imagens/identidade/banner.png
 *   public/imagens/ilustracoes/estagios-crescimento.png
 */
import { existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { abrirNavegador, iniciarServidor, RAIZ } from './comum.mjs';

if (!existsSync(join(RAIZ, 'dist/index.html'))) {
  console.error('Rode "npm run build" antes de capturar as telas.');
  process.exit(1);
}

const PASTA = join(RAIZ, 'docs/imagens/capturas');
mkdirSync(PASTA, { recursive: true });
const esperar = (ms) => new Promise((ok) => setTimeout(ok, ms));
const ATIVA = '.ion-page:not(.ion-page-hidden)';
/** Roda no navegador: devolve a página Ionic que está realmente na tela. */
const PAGINA_VISIVEL = `(() => {
  const visiveis = [...document.querySelectorAll('div.ion-page:not(.ion-page-hidden)')]
    .filter((p) => !p.querySelector('div.ion-page:not(.ion-page-hidden)'));
  return visiveis[visiveis.length - 1] ?? document.body;
})()`;

const servidor = await iniciarServidor();
const navegador = await abrirNavegador();
const erros = [];

try {
  const pagina = await navegador.newPage();
  pagina.on('pageerror', (e) => erros.push(e.message));
  pagina.on('console', (m) => m.type() === 'error' && erros.push(m.text()));
  pagina.on('response', (r) => r.status() >= 400 && erros.push(`HTTP ${r.status()} ${r.url()}`));
  await pagina.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });

  const APP = `${servidor.url}/dist/index.html`;
  const capturar = async (nome) => {
    await pagina.screenshot({ path: join(PASTA, `${nome}.png`) });
    console.log(`  ✓ ${nome}`);
  };
  const visivel = async (seletor) => (await pagina.evaluateHandle(PAGINA_VISIVEL)).$(seletor);
  const rolarAteFim = async () => {
    await (await pagina.evaluateHandle(PAGINA_VISIVEL)).evaluate((p) => p.querySelector('ion-content')?.scrollToBottom(0));
    await esperar(500);
  };
  const clicarTexto = async (texto) => {
    await pagina.evaluate((t) => {
      const alvo = [...document.querySelectorAll('ion-button, button, ion-item')].find((el) => el.textContent.trim().includes(t));
      alvo?.click();
    }, texto);
  };

  console.log('Capturando telas...');

  // 1. Boas-vindas (dados limpos)
  await pagina.goto(APP, { waitUntil: 'networkidle0' });
  await pagina.evaluate(() => localStorage.clear());
  await pagina.goto(`${APP}#/boas-vindas`, { waitUntil: 'networkidle0' });
  await pagina.reload({ waitUntil: 'networkidle0' });
  await esperar(1200);
  await capturar('01-boas-vindas');

  // 2. Jardim com dados de exemplo
  await pagina.type('#campo-nome input', 'Ana', { delay: 20 });
  await esperar(300);
  await clicarTexto('Explorar com um jardim de exemplo');
  await esperar(1400);
  await capturar('02-jardim');

  // 3. Detalhe da primeira planta
  await (await visivel('.cartao-habito__corpo')).click();
  await esperar(1200);
  await capturar('03-detalhe');
  await rolarAteFim();
  await capturar('04-detalhe-calendario');

  // 4. Formulário de novo hábito
  await (await visivel('ion-back-button')).click();
  await esperar(1100);
  await pagina.click('ion-fab-button');
  await esperar(1100);
  await (await visivel('#campo-nome-habito input')).type('Caminhar 30 minutos', { delay: 20 });
  await (await visivel('.seletor-icone__opcao[aria-label="Caminhada"]')).click();
  await (await visivel('.seletor-cor__opcao[aria-label="Lago"]')).click();
  await esperar(400);
  await capturar('05-formulario');

  // 5. Estatísticas
  await (await visivel('ion-back-button')).click();
  await esperar(1100);
  await pagina.click('ion-tab-button[tab="estatisticas"]');
  await esperar(1100);
  await capturar('06-estatisticas');
  await rolarAteFim();
  await capturar('07-estatisticas-ranking');

  // 6. Ajustes + ilustração do ciclo de crescimento
  await pagina.click('ion-tab-button[tab="ajustes"]');
  await esperar(1100);
  await capturar('08-ajustes');
  await (await visivel('.ciclo')).evaluate((e) => e.scrollIntoView({ block: 'center' }));
  await esperar(500);
  const ciclo = await visivel('.ciclo');
  await ciclo.screenshot({ path: join(RAIZ, 'public/imagens/ilustracoes/estagios-crescimento.png') });
  await ciclo.screenshot({ path: join(RAIZ, 'docs/imagens/identidade/estagios-crescimento.png') });
  console.log('  ✓ ilustração dos estágios');

  // 7. Tema escuro
  await pagina.evaluate(() => {
    const perfil = JSON.parse(localStorage.getItem('CapacitorStorage.brota.perfil'));
    localStorage.setItem('CapacitorStorage.brota.perfil', JSON.stringify({ ...perfil, tema: 'escuro' }));
  });
  await pagina.goto(`${APP}#/abas/jardim`, { waitUntil: 'networkidle0' });
  await pagina.reload({ waitUntil: 'networkidle0' });
  await esperar(1200);
  await capturar('09-jardim-escuro');

  // 8. Jardim vazio
  await pagina.evaluate(() => {
    localStorage.setItem('CapacitorStorage.brota.habitos', '[]');
    localStorage.setItem('CapacitorStorage.brota.perfil', JSON.stringify({ nome: 'Ana', tema: 'claro', boasVindasConcluidas: true }));
  });
  await pagina.reload({ waitUntil: 'networkidle0' });
  await esperar(1200);
  await capturar('10-jardim-vazio');

  // 9. Banner do README (compõe as capturas)
  await pagina.setViewport({ width: 1600, height: 760, deviceScaleFactor: 1.5, isMobile: false });
  await pagina.goto(`${servidor.url}/ferramentas/modelos/banner.html`, { waitUntil: 'networkidle0' });
  await pagina.evaluate(() => document.fonts.ready);
  await (await pagina.$('#banner')).screenshot({ path: join(RAIZ, 'docs/imagens/identidade/banner.png') });
  console.log('  ✓ banner');

  if (erros.length) {
    console.log('\nErros encontrados no console do app:');
    for (const e of erros) console.log('  ✗', e);
    process.exitCode = 1;
  } else {
    console.log('Pronto. Nenhum erro no console do app.');
  }
} finally {
  await navegador.close();
  await servidor.fechar();
}
