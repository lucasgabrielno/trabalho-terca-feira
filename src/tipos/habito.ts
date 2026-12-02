/**
 * Tipos centrais do domínio do Brota.
 * Um "hábito" é representado no app como uma planta que cresce a cada rega.
 */

/** 0 = domingo, 1 = segunda ... 6 = sábado (mesmo padrão do Date.getDay()). */
export type DiaSemana = 0 | 1 | 2 | 3 | 4 | 5 | 6;

/** Cores disponíveis para o vaso da planta (ver constantes/cores.ts). */
export type CorHabito = 'clorofila' | 'polen' | 'amora' | 'lago' | 'argila' | 'lavanda';

/** Chaves dos ícones disponíveis (ver constantes/icones.ts). */
export type IconeHabito =
  | 'agua'
  | 'livro'
  | 'peso'
  | 'bicicleta'
  | 'lua'
  | 'musica'
  | 'folha'
  | 'codigo'
  | 'cafe'
  | 'coracao'
  | 'caminhada'
  | 'pincel';

/** Estágios de crescimento da planta, do menor para o maior. */
export type EstagioPlanta = 'semente' | 'broto' | 'muda' | 'arbusto' | 'arvore' | 'florida';

export interface Habito {
  id: string;
  nome: string;
  /** Motivação opcional: "por que eu quero esse hábito". */
  motivo: string;
  icone: IconeHabito;
  cor: CorHabito;
  /** Dias da semana em que o hábito deve ser regado. */
  dias: DiaSemana[];
  /** Datas (AAAA-MM-DD, horário local) em que o hábito foi cumprido. */
  regas: string[];
  /** Data (AAAA-MM-DD) de criação. Dias anteriores não contam como "perdidos". */
  criadoEm: string;
}

/** Dados que o usuário informa no formulário (o resto é gerado pelo app). */
export type DadosHabito = Pick<Habito, 'nome' | 'motivo' | 'icone' | 'cor' | 'dias'>;

export type Tema = 'claro' | 'escuro';

export interface Perfil {
  nome: string;
  tema: Tema;
  boasVindasConcluidas: boolean;
}
