import type { EstagioPlanta } from '../tipos/habito';

export interface DefinicaoEstagio {
  chave: EstagioPlanta;
  nome: string;
  /** Total mínimo de regas para chegar neste estágio. */
  minimoRegas: number;
  descricao: string;
}

/**
 * REGRA DE NEGÓCIO: crescimento.
 * A planta cresce pelo TOTAL de regas (o progresso nunca é perdido).
 * A sequência (dias seguidos) só define se a planta está saudável ou "com sede".
 */
export const ESTAGIOS: DefinicaoEstagio[] = [
  { chave: 'semente', nome: 'Semente', minimoRegas: 0, descricao: 'Acabou de ser plantada. Regue pela primeira vez.' },
  { chave: 'broto', nome: 'Broto', minimoRegas: 1, descricao: 'As primeiras folhas apareceram.' },
  { chave: 'muda', nome: 'Muda', minimoRegas: 5, descricao: 'O caule ficou firme. O hábito está pegando.' },
  { chave: 'arbusto', nome: 'Arbusto', minimoRegas: 12, descricao: 'Cheia de folhas: já faz parte da rotina.' },
  { chave: 'arvore', nome: 'Árvore', minimoRegas: 25, descricao: 'Raízes profundas. Difícil de arrancar.' },
  { chave: 'florida', nome: 'Florida', minimoRegas: 50, descricao: 'Floresceu! Hábito consolidado.' },
];

export const DIAS_SEMANA_CURTO = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
export const DIAS_SEMANA_NOME = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
export const DIAS_SEMANA_ABREV = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
