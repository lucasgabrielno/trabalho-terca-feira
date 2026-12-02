/**
 * Gráfico de barras dos últimos 7 dias.
 * A barra clara é o que estava programado; a barra cheia é o que foi regado.
 */
import { DIAS_SEMANA_ABREV } from '../../constantes/estagios';
import type { ResumoDia } from '../../utilitarios/crescimento';
import { paraISO } from '../../utilitarios/datas';
import './GraficoSemana.css';

interface GraficoSemanaProps {
  resumo: ResumoDia[];
}

export default function GraficoSemana({ resumo }: GraficoSemanaProps) {
  const maximo = Math.max(1, ...resumo.map((d) => d.programadas));
  const hoje = paraISO(new Date());

  return (
    <div className="grafico-semana" role="img" aria-label="Regas feitas e programadas nos últimos 7 dias">
      {resumo.map((dia) => {
        const ehHoje = paraISO(dia.data) === hoje;
        return (
          <div key={dia.data.toISOString()} className={`grafico-semana__coluna ${ehHoje ? 'hoje' : ''}`}>
            <span className="grafico-semana__valor">
              {dia.feitas}
              <small>/{dia.programadas}</small>
            </span>
            <div className="grafico-semana__trilho">
              <div className="grafico-semana__programado" style={{ height: `${(dia.programadas / maximo) * 100}%` }}>
                <div
                  className="grafico-semana__feito"
                  style={{ height: dia.programadas ? `${(dia.feitas / dia.programadas) * 100}%` : 0 }}
                />
              </div>
            </div>
            <span className="grafico-semana__dia">{ehHoje ? 'hoje' : DIAS_SEMANA_ABREV[dia.data.getDay()]}</span>
          </div>
        );
      })}
    </div>
  );
}
