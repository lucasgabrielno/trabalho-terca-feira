/**
 * REGRAS DE NEGÓCIO DO BROTA
 * --------------------------------------------------------------
 * 1. Um hábito só pode ser regado HOJE e apenas se hoje for um dos
 *    dias programados. Tocar de novo desfaz a rega de hoje.
 * 2. A planta cresce pelo total de regas (ver constantes/estagios.ts).
 * 3. Sequência atual = dias PROGRAMADOS seguidos cumpridos, de trás
 *    para frente. Dias não programados são "descanso" e não quebram a
 *    sequência. Hoje ainda pendente também não quebra.
 * 4. A planta fica "com sede" quando o último dia programado antes de
 *    hoje (após a criação) não foi cumprido.
 */
import { ESTAGIOS, type DefinicaoEstagio } from '../constantes/estagios';
import type { DiaSemana, Habito } from '../tipos/habito';
import { adicionarDias, deISO, inicioDoDia, paraISO, ultimosDias } from './datas';

const LIMITE_DIAS = 3650; // proteção contra laços infinitos (10 anos)

export function estaProgramado(habito: Habito, data: Date): boolean {
  return habito.dias.includes(data.getDay() as DiaSemana);
}

export function foiRegado(habito: Habito, data: Date): boolean {
  return habito.regas.includes(paraISO(data));
}

export function podeRegarHoje(habito: Habito, hoje: Date = new Date()): boolean {
  return estaProgramado(habito, hoje);
}

export function sequenciaAtual(habito: Habito, hoje: Date = new Date()): number {
  const criado = deISO(habito.criadoEm);
  let contagem = 0;
  let dia = inicioDoDia(hoje);

  for (let i = 0; i < LIMITE_DIAS && dia >= criado; i++, dia = adicionarDias(dia, -1)) {
    if (!estaProgramado(habito, dia)) continue;
    if (foiRegado(habito, dia)) {
      contagem++;
    } else if (i === 0) {
      continue; // hoje ainda pendente: não quebra a sequência
    } else {
      break;
    }
  }
  return contagem;
}

export function melhorSequencia(habito: Habito, hoje: Date = new Date()): number {
  let melhor = 0;
  let atual = 0;
  const fim = paraISO(hoje);
  let dia = deISO(habito.criadoEm);

  for (let i = 0; i < LIMITE_DIAS && paraISO(dia) <= fim; i++, dia = adicionarDias(dia, 1)) {
    if (!estaProgramado(habito, dia)) continue;
    if (foiRegado(habito, dia)) {
      atual++;
      melhor = Math.max(melhor, atual);
    } else if (paraISO(dia) !== fim) {
      atual = 0;
    }
  }
  return melhor;
}

export function estaComSede(habito: Habito, hoje: Date = new Date()): boolean {
  const criado = deISO(habito.criadoEm);
  let dia = adicionarDias(inicioDoDia(hoje), -1);
  for (let i = 0; i < 7 && dia >= criado; i++, dia = adicionarDias(dia, -1)) {
    if (estaProgramado(habito, dia)) return !foiRegado(habito, dia);
  }
  return false;
}

export function estagioPorRegas(totalRegas: number): DefinicaoEstagio {
  let resultado = ESTAGIOS[0];
  for (const estagio of ESTAGIOS) if (totalRegas >= estagio.minimoRegas) resultado = estagio;
  return resultado;
}

export interface ProgressoEstagio {
  atual: DefinicaoEstagio;
  proximo: DefinicaoEstagio | null;
  /** Regas que faltam para o próximo estágio. */
  faltam: number;
  /** 0 a 1 dentro do estágio atual. */
  fracao: number;
}

export function progressoDoEstagio(totalRegas: number): ProgressoEstagio {
  const atual = estagioPorRegas(totalRegas);
  const indice = ESTAGIOS.indexOf(atual);
  const proximo = ESTAGIOS[indice + 1] ?? null;
  if (!proximo) return { atual, proximo: null, faltam: 0, fracao: 1 };
  const faixa = proximo.minimoRegas - atual.minimoRegas;
  return {
    atual,
    proximo,
    faltam: proximo.minimoRegas - totalRegas,
    fracao: (totalRegas - atual.minimoRegas) / faixa,
  };
}

/** Alterna a rega de uma data: adiciona se não existe, remove se existe. */
export function alternarRega(habito: Habito, dataISO: string): Habito {
  const jaRegado = habito.regas.includes(dataISO);
  const regas = jaRegado ? habito.regas.filter((d) => d !== dataISO) : [...habito.regas, dataISO].sort();
  return { ...habito, regas };
}

export interface ResumoDia {
  data: Date;
  programadas: number;
  feitas: number;
}

/** Regas feitas x programadas por dia, para os últimos `quantidade` dias. */
export function resumoPorDia(habitos: Habito[], quantidade = 7, hoje: Date = new Date()): ResumoDia[] {
  return ultimosDias(quantidade, hoje).map((data) => {
    const iso = paraISO(data);
    let programadas = 0;
    let feitas = 0;
    for (const h of habitos) {
      if (iso < h.criadoEm) continue;
      if (estaProgramado(h, data)) {
        programadas++;
        if (h.regas.includes(iso)) feitas++;
      }
    }
    return { data, programadas, feitas };
  });
}

/** Percentual (0 a 100) de conclusão no período. */
export function taxaDeConclusao(resumo: ResumoDia[]): number {
  const programadas = resumo.reduce((s, d) => s + d.programadas, 0);
  const feitas = resumo.reduce((s, d) => s + d.feitas, 0);
  return programadas === 0 ? 0 : Math.round((feitas / programadas) * 100);
}

export type SituacaoDia = 'regado' | 'perdido' | 'descanso' | 'pendente' | 'futuro' | 'antes';

/** Situação de um dia específico, usada no calendário do detalhe. */
export function situacaoDoDia(habito: Habito, data: Date, hoje: Date = new Date()): SituacaoDia {
  const iso = paraISO(data);
  const hojeIso = paraISO(hoje);
  if (iso > hojeIso) return 'futuro';
  if (habito.regas.includes(iso)) return 'regado';
  if (iso < habito.criadoEm) return 'antes';
  if (!estaProgramado(habito, data)) return 'descanso';
  if (iso === hojeIso) return 'pendente';
  return 'perdido';
}
