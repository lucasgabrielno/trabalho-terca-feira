import { useMemo } from 'react';
import type { Habito } from '../tipos/habito';
import {
  estaComSede,
  foiRegado,
  melhorSequencia,
  podeRegarHoje,
  progressoDoEstagio,
  sequenciaAtual,
  type ProgressoEstagio,
} from '../utilitarios/crescimento';

export interface InfoPlanta {
  totalRegas: number;
  sequencia: number;
  melhor: number;
  regadoHoje: boolean;
  programadoHoje: boolean;
  comSede: boolean;
  progresso: ProgressoEstagio;
}

/**
 * Calcula (e memoriza) tudo o que a interface precisa saber sobre uma planta.
 * Só recalcula quando o hábito muda: renderização reativa sem custo extra.
 */
export function useInfoPlanta(habito: Habito): InfoPlanta {
  return useMemo(() => {
    const hoje = new Date();
    const regadoHoje = foiRegado(habito, hoje);
    return {
      totalRegas: habito.regas.length,
      sequencia: sequenciaAtual(habito, hoje),
      melhor: melhorSequencia(habito, hoje),
      regadoHoje,
      programadoHoje: podeRegarHoje(habito, hoje),
      // Se já regou hoje, a planta não está mais com sede.
      comSede: !regadoHoje && estaComSede(habito, hoje),
      progresso: progressoDoEstagio(habito.regas.length),
    };
  }, [habito]);
}
