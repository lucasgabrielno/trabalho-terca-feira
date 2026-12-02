/**
 * Gera um "jardim de exemplo" para quem quer conhecer o app sem cadastrar nada.
 * Os dados são calculados a partir de HOJE, então o exemplo sempre parece atual.
 * Usa um gerador pseudoaleatório com semente fixa: o resultado é sempre o mesmo.
 */
import type { DiaSemana, Habito } from '../tipos/habito';
import { adicionarDias, inicioDoDia, paraISO } from '../utilitarios/datas';
import { gerarId } from './habitosServico';

interface Modelo {
  nome: string;
  motivo: string;
  icone: Habito['icone'];
  cor: Habito['cor'];
  dias: DiaSemana[];
  diasAtras: number;
  chance: number;
  semente: number;
  regarHoje: boolean;
  /** Quantos dias programados recentes devem estar cumpridos (sequência garantida). */
  sequenciaRecente?: number;
  /** Força a falta no último dia programado (planta com sede). */
  comSede?: boolean;
}

const TODOS: DiaSemana[] = [0, 1, 2, 3, 4, 5, 6];

const MODELOS: Modelo[] = [
  {
    nome: 'Beber 2 litros de água',
    motivo: 'Mais energia durante a tarde.',
    icone: 'agua',
    cor: 'lago',
    dias: TODOS,
    diasAtras: 75,
    chance: 0.86,
    semente: 7,
    regarHoje: false,
    sequenciaRecente: 9,
  },
  {
    nome: 'Ler 20 páginas',
    motivo: 'Terminar 12 livros este ano.',
    icone: 'livro',
    cor: 'lavanda',
    dias: [1, 2, 3, 4, 5],
    diasAtras: 48,
    chance: 0.82,
    semente: 13,
    regarHoje: true,
    sequenciaRecente: 5,
  },
  {
    nome: 'Treino de força',
    motivo: 'Cuidar das costas.',
    icone: 'peso',
    cor: 'argila',
    dias: [1, 3, 5],
    diasAtras: 35,
    chance: 0.7,
    semente: 21,
    regarHoje: false,
    comSede: true,
  },
  {
    nome: 'Meditar 10 minutos',
    motivo: '',
    icone: 'folha',
    cor: 'clorofila',
    dias: TODOS,
    diasAtras: 3,
    chance: 1,
    semente: 3,
    regarHoje: false,
  },
  {
    nome: 'Estudar inglês',
    motivo: 'Viagem em julho.',
    icone: 'codigo',
    cor: 'polen',
    dias: [0, 2, 4, 6],
    diasAtras: 0,
    chance: 0,
    semente: 1,
    regarHoje: false,
  },
];

function geradorAleatorio(semente: number) {
  let estado = semente;
  return () => {
    estado = (estado * 16807) % 2147483647; // Park-Miller: cabe com folga em um Number
    return estado / 2147483647;
  };
}

function gerarHabito(modelo: Modelo, hoje: Date): Habito {
  const aleatorio = geradorAleatorio(modelo.semente);
  const criado = adicionarDias(hoje, -modelo.diasAtras);
  const regas: string[] = [];
  const programados: Date[] = [];

  for (let d = new Date(criado); d < hoje; d = adicionarDias(d, 1)) {
    if (modelo.dias.includes(d.getDay() as DiaSemana)) programados.push(new Date(d));
  }

  programados.forEach((dia, indice) => {
    const recente = modelo.sequenciaRecente !== undefined && indice >= programados.length - modelo.sequenciaRecente;
    if (recente || aleatorio() < modelo.chance) regas.push(paraISO(dia));
  });

  if (modelo.comSede && programados.length > 0) {
    const ultimo = paraISO(programados[programados.length - 1]);
    const i = regas.indexOf(ultimo);
    if (i >= 0) regas.splice(i, 1);
  }

  if (modelo.regarHoje && modelo.dias.includes(hoje.getDay() as DiaSemana)) regas.push(paraISO(hoje));

  return {
    id: gerarId(),
    nome: modelo.nome,
    motivo: modelo.motivo,
    icone: modelo.icone,
    cor: modelo.cor,
    dias: modelo.dias,
    regas: regas.sort(),
    criadoEm: paraISO(criado),
  };
}

export function gerarJardimExemplo(agora: Date = new Date()): Habito[] {
  const hoje = inicioDoDia(agora);
  return MODELOS.map((m) => gerarHabito(m, hoje));
}
