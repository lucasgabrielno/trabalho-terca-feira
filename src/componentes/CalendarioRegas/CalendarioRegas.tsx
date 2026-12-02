/**
 * Calendário das últimas semanas de um hábito.
 * Cada quadrado é um dia: regado, perdido, folga, pendente (hoje) ou futuro.
 */
import { DIAS_SEMANA_CURTO } from '../../constantes/estagios';
import { obterCor } from '../../constantes/cores';
import type { Habito } from '../../tipos/habito';
import { situacaoDoDia, type SituacaoDia } from '../../utilitarios/crescimento';
import { adicionarDias, formatarDataCurta, inicioDoDia } from '../../utilitarios/datas';
import './CalendarioRegas.css';

interface CalendarioRegasProps {
  habito: Habito;
  semanas?: number;
}

const NOMES_SITUACAO: Record<SituacaoDia, string> = {
  regado: 'regado',
  perdido: 'perdido',
  descanso: 'folga',
  pendente: 'pendente',
  futuro: 'ainda não chegou',
  antes: 'antes de plantar',
};

export default function CalendarioRegas({ habito, semanas = 6 }: CalendarioRegasProps) {
  const hoje = inicioDoDia(new Date());
  // Começa no domingo de (semanas - 1) semanas atrás, para alinhar as colunas.
  const inicio = adicionarDias(hoje, -hoje.getDay() - (semanas - 1) * 7);
  const dias = Array.from({ length: semanas * 7 }, (_, i) => adicionarDias(inicio, i));
  const cor = obterCor(habito.cor);

  return (
    <div className="calendario" style={{ ['--cor-habito' as string]: cor.base }}>
      <div className="calendario__grade" role="grid" aria-label="Regas das últimas semanas">
        {DIAS_SEMANA_CURTO.map((d, i) => (
          <span key={`c${i}`} className="calendario__cabecalho" aria-hidden="true">
            {d}
          </span>
        ))}
        {dias.map((dia) => {
          const situacao = situacaoDoDia(habito, dia, hoje);
          return (
            <span
              key={dia.toISOString()}
              role="gridcell"
              className={`calendario__dia calendario__dia--${situacao}`}
              title={`${formatarDataCurta(dia)}: ${NOMES_SITUACAO[situacao]}`}
              aria-label={`${formatarDataCurta(dia)}: ${NOMES_SITUACAO[situacao]}`}
            >
              {dia.getDate()}
            </span>
          );
        })}
      </div>
      <ul className="calendario__legenda">
        <li>
          <i className="calendario__dia--regado" /> regado
        </li>
        <li>
          <i className="calendario__dia--perdido" /> perdido
        </li>
        <li>
          <i className="calendario__dia--descanso" /> folga
        </li>
        <li>
          <i className="calendario__dia--pendente" /> hoje
        </li>
      </ul>
    </div>
  );
}
