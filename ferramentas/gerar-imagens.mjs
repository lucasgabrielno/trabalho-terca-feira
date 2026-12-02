/**
 * Gera as imagens da marca e da documentação a partir das fontes do projeto.
 *
 *   npm run imagens
 *
 * Saídas:
 *   public/imagens/icones-app/   ícones PNG do PWA (180, 192, 512, maskable)
 *   public/imagens/marca/        logo horizontal (fundo transparente)
 *   docs/imagens/identidade/     paleta e tipografia
 *   docs/imagens/diagramas/      fluxogramas (fonte: ferramentas/modelos/diagramas/*.mmd)
 *   android/app/src/main/res/    ícones e splash do Android (se a pasta android existir)
 */
import { existsSync, mkdirSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { abrirNavegador, iniciarServidor, RAIZ, svgParaPng } from './comum.mjs';

const caminho = (...p) => join(RAIZ, ...p);
const garantirPasta = (arquivo) => mkdirSync(dirname(arquivo), { recursive: true });

/* Desenho do broto (sem o fundo) — o mesmo de public/imagens/marca/logo-simbolo.svg */
const BROTO = `
  <circle cx="372" cy="146" r="46" fill="#F2C14E"/>
  <path d="M118 398 Q256 352 394 398" stroke="#1E7A4F" stroke-width="26" fill="none" stroke-linecap="round"/>
  <path d="M256 384 C256 330 254 292 256 246" stroke="#CDEBD6" stroke-width="22" fill="none" stroke-linecap="round"/>
  <path d="M254 306 C190 306 140 268 126 198 C196 192 248 232 254 306 Z" fill="#2E9E62"/>
  <path d="M258 262 C262 186 316 134 398 128 C396 208 334 258 258 262 Z" fill="#4CC38A"/>`;

const svg = (fundo, escala = 1) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">${fundo}<g transform="translate(256 262) scale(${escala}) translate(-256 -262)">${BROTO}</g></svg>`;

const ICONE_ARREDONDADO = svg('<rect width="512" height="512" rx="116" fill="#0F2A1F"/>');
const ICONE_QUADRADO = svg('<rect width="512" height="512" fill="#0F2A1F"/>', 0.78);
const ICONE_REDONDO = svg('<circle cx="256" cy="256" r="256" fill="#0F2A1F"/>', 0.86);
const ICONE_PRIMEIRO_PLANO = svg('', 0.6);

async function gerarIcones(pagina) {
  const pasta = caminho('public/imagens/icones-app');
  mkdirSync(pasta, { recursive: true });
  for (const t of [180, 192, 512]) await svgParaPng(pagina, ICONE_ARREDONDADO, t, join(pasta, `icone-${t}.png`));
  await svgParaPng(pagina, ICONE_QUADRADO, 512, join(pasta, 'icone-maskable-512.png'));
  await svgParaPng(pagina, ICONE_QUADRADO, 1024, caminho('recursos/icone-1024.png'));
  console.log('  ✓ ícones do app');
}

async function gerarAndroid(pagina) {
  const res = caminho('android/app/src/main/res');
  if (!existsSync(res)) {
    console.log('  – pasta android/ não existe, pulando ícones Android');
    return;
  }
  const densidades = { mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 };
  for (const [nome, fator] of Object.entries(densidades)) {
    const pasta = join(res, `mipmap-${nome}`);
    if (!existsSync(pasta)) continue;
    await svgParaPng(pagina, ICONE_ARREDONDADO, Math.round(48 * fator), join(pasta, 'ic_launcher.png'));
    await svgParaPng(pagina, ICONE_REDONDO, Math.round(48 * fator), join(pasta, 'ic_launcher_round.png'));
    await svgParaPng(pagina, ICONE_PRIMEIRO_PLANO, Math.round(108 * fator), join(pasta, 'ic_launcher_foreground.png'));
  }

  // Splash: mesmo tamanho dos arquivos do modelo do Capacitor, fundo raiz + símbolo no centro.
  const splashes = [];
  for (const pasta of readdirSync(res)) {
    const arquivo = join(res, pasta, 'splash.png');
    if (pasta.startsWith('drawable') && existsSync(arquivo)) splashes.push(arquivo);
  }
  for (const arquivo of splashes) {
    const url = `data:image/png;base64,${readFileSync(arquivo).toString('base64')}`;
    const { w, h } = await pagina.evaluate(
      (u) => new Promise((ok) => { const i = new Image(); i.onload = () => ok({ w: i.naturalWidth, h: i.naturalHeight }); i.src = u; }),
      url,
    );
    const lado = Math.round(Math.min(w, h) * 0.32);
    await pagina.setViewport({ width: w, height: h, deviceScaleFactor: 1 });
    await pagina.setContent(
      `<html><body style="margin:0;width:${w}px;height:${h}px;background:#0F2A1F;display:grid;place-items:center">${svg('', 1).replace('<svg ', `<svg width="${lado}" height="${lado}" `)}</body></html>`,
    );
    await pagina.screenshot({ path: arquivo });
  }
  console.log(`  ✓ Android: ícones em 5 densidades + ${splashes.length} splash`);
}

async function capturarElemento(pagina, seletor, destino, transparente = false) {
  garantirPasta(destino);
  const el = await pagina.$(seletor);
  await el.screenshot({ path: destino, omitBackground: transparente });
}

async function gerarIdentidade(pagina, url) {
  await pagina.setViewport({ width: 1300, height: 900, deviceScaleFactor: 2 });
  await pagina.goto(`${url}/ferramentas/modelos/identidade.html`, { waitUntil: 'networkidle0' });
  await pagina.evaluate(() => document.fonts.ready);
  await capturarElemento(pagina, '#logo-horizontal', caminho('public/imagens/marca/logo-horizontal.png'), true);
  await capturarElemento(pagina, '#logo-horizontal-claro', caminho('public/imagens/marca/logo-horizontal-claro.png'), true);
  await capturarElemento(pagina, '#paleta', caminho('docs/imagens/identidade/paleta.png'));
  await capturarElemento(pagina, '#tipografia', caminho('docs/imagens/identidade/tipografia.png'));
  console.log('  ✓ logo, paleta e tipografia');
}

async function gerarDiagramas(pagina, url) {
  const nomes = readdirSync(caminho('ferramentas/modelos/diagramas')).filter((n) => n.endsWith('.mmd')).map((n) => n.replace('.mmd', ''));
  await pagina.setViewport({ width: 1400, height: 1000, deviceScaleFactor: 2 });
  for (const nome of nomes) {
    await pagina.goto(`${url}/ferramentas/modelos/diagramas.html`, { waitUntil: 'networkidle0' });
    await pagina.evaluate((n) => window.renderizar(n), nome);
    await capturarElemento(pagina, '#pronto', caminho(`docs/imagens/diagramas/${nome}.png`));
  }
  console.log(`  ✓ ${nomes.length} diagramas`);
}

const servidor = await iniciarServidor();
const navegador = await abrirNavegador();
try {
  const pagina = await navegador.newPage();
  console.log('Gerando imagens...');
  await gerarIcones(pagina);
  await gerarAndroid(pagina);
  await gerarIdentidade(pagina, servidor.url);
  await gerarDiagramas(pagina, servidor.url);
  console.log('Pronto.');
} finally {
  await navegador.close();
  await servidor.fechar();
}

