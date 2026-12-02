/**
 * Copia o guia de uso (docs/) para dentro de dist/guia, para que ele seja
 * publicado junto com o app (GitHub Pages e Android). Roda no fim do build.
 */
import { cpSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { RAIZ } from './comum.mjs';

const origem = join(RAIZ, 'docs');
const destino = join(RAIZ, 'dist', 'guia');
if (existsSync(join(origem, 'index.html'))) {
  cpSync(origem, destino, { recursive: true, filter: (c) => !c.endsWith('.md') });
  console.log('Guia de uso copiado para dist/guia');
} else {
  console.log('docs/index.html ainda não existe; guia não copiado.');
}
