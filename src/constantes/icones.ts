import {
  barbellOutline,
  bicycleOutline,
  bookOutline,
  brushOutline,
  cafeOutline,
  codeSlashOutline,
  heartOutline,
  leafOutline,
  moonOutline,
  musicalNotesOutline,
  walkOutline,
  waterOutline,
} from 'ionicons/icons';
import type { IconeHabito } from '../tipos/habito';

export const ICONES_HABITO: { chave: IconeHabito; nome: string; svg: string }[] = [
  { chave: 'agua', nome: 'Beber água', svg: waterOutline },
  { chave: 'livro', nome: 'Leitura', svg: bookOutline },
  { chave: 'peso', nome: 'Treino', svg: barbellOutline },
  { chave: 'bicicleta', nome: 'Pedal', svg: bicycleOutline },
  { chave: 'lua', nome: 'Sono', svg: moonOutline },
  { chave: 'musica', nome: 'Música', svg: musicalNotesOutline },
  { chave: 'folha', nome: 'Natureza', svg: leafOutline },
  { chave: 'codigo', nome: 'Estudo', svg: codeSlashOutline },
  { chave: 'cafe', nome: 'Pausa', svg: cafeOutline },
  { chave: 'coracao', nome: 'Cuidado', svg: heartOutline },
  { chave: 'caminhada', nome: 'Caminhada', svg: walkOutline },
  { chave: 'pincel', nome: 'Criatividade', svg: brushOutline },
];

export function obterIcone(chave: IconeHabito): string {
  return (ICONES_HABITO.find((i) => i.chave === chave) ?? ICONES_HABITO[0]).svg;
}
