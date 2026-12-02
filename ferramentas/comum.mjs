/**
 * Utilidades compartilhadas pelos scripts de ferramentas:
 * - servidor HTTP estático (raiz do projeto) para o Chrome carregar fontes e o app;
 * - abertura do Chrome/Edge instalado na máquina via puppeteer-core.
 */
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

export const RAIZ = resolve(fileURLToPath(new URL('..', import.meta.url)));

const TIPOS = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

/** Sobe um servidor estático na raiz do projeto. Retorna { url, fechar }. */
export function iniciarServidor(porta = 4777) {
  const servidor = createServer((req, res) => {
    const caminhoUrl = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    let arquivo = normalize(join(RAIZ, caminhoUrl));
    if (!arquivo.startsWith(RAIZ)) {
      res.writeHead(403).end();
      return;
    }
    if (existsSync(arquivo) && statSync(arquivo).isDirectory()) arquivo = join(arquivo, 'index.html');
    if (!existsSync(arquivo)) {
      res.writeHead(404).end('não encontrado');
      return;
    }
    res.writeHead(200, { 'Content-Type': TIPOS[extname(arquivo)] ?? 'application/octet-stream' });
    res.end(readFileSync(arquivo));
  });
  return new Promise((ok) => {
    servidor.listen(porta, '127.0.0.1', () =>
      ok({ url: `http://127.0.0.1:${porta}`, fechar: () => new Promise((f) => servidor.close(f)) }),
    );
  });
}

const CAMINHOS_NAVEGADOR = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium-browser',
  '/usr/bin/chromium',
].filter(Boolean);

export async function abrirNavegador() {
  const executavel = CAMINHOS_NAVEGADOR.find((c) => existsSync(c));
  if (!executavel) throw new Error('Chrome/Edge não encontrado. Defina a variável CHROME_PATH.');
  return puppeteer.launch({ executablePath: executavel, headless: true, args: ['--no-sandbox', '--font-render-hinting=none'] });
}

/** Renderiza um SVG (texto) como PNG quadrado de `tamanho` px. */
export async function svgParaPng(pagina, svg, tamanho, destino) {
  await pagina.setViewport({ width: tamanho, height: tamanho, deviceScaleFactor: 1 });
  const dados = `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
  await pagina.setContent(
    `<html><body style="margin:0;background:transparent"><img id="i" src="${dados}" width="${tamanho}" height="${tamanho}" style="display:block"></body></html>`,
  );
  await pagina.waitForFunction(() => document.getElementById('i').complete);
  const elemento = await pagina.$('#i');
  await elemento.screenshot({ path: destino, omitBackground: true });
}
