import type { CorHabito } from '../tipos/habito';

export interface DefinicaoCor {
  chave: CorHabito;
  nome: string;
  /** Cor principal do vaso. */
  base: string;
  /** Tom mais escuro, usado no corpo do vaso. */
  escura: string;
}

export const CORES_HABITO: DefinicaoCor[] = [
  { chave: 'clorofila', nome: 'Clorofila', base: '#2E9E62', escura: '#1E7A4F' },
  { chave: 'polen', nome: 'Pólen', base: '#F2C14E', escura: '#C9952A' },
  { chave: 'amora', nome: 'Amora', base: '#D04B83', escura: '#A1305F' },
  { chave: 'lago', nome: 'Lago', base: '#3C93D6', escura: '#22689F' },
  { chave: 'argila', nome: 'Argila', base: '#E07A5F', escura: '#B5553C' },
  { chave: 'lavanda', nome: 'Lavanda', base: '#8E78DB', escura: '#6550B0' },
];

export function obterCor(chave: CorHabito): DefinicaoCor {
  return CORES_HABITO.find((c) => c.chave === chave) ?? CORES_HABITO[0];
}
