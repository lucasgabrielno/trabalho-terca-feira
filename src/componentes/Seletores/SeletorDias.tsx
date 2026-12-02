/** Escolha dos dias da semana em que o hábito deve ser regado. */
import { DIAS_SEMANA_CURTO, DIAS_SEMANA_NOME } from '../../constantes/estagios';
import type { DiaSemana } from '../../tipos/habito';
import './Seletores.css';

interface SeletorDiasProps {
  valor: DiaSemana[];
  aoMudar: (dias: DiaSemana[]) => void;
}

const ATALHOS: { rotulo: string; dias: DiaSemana[] }[] = [
  { rotulo: 'Todo dia', dias: [0, 1, 2, 3, 4, 5, 6] },
  { rotulo: 'Dias úteis', dias: [1, 2, 3, 4, 5] },
  { rotulo: 'Fim de semana', dias: [0, 6] },
];

function mesmosDias(a: DiaSemana[], b: DiaSemana[]) {
  return a.length === b.length && a.every((d) => b.includes(d));
}

export default function SeletorDias({ valor, aoMudar }: SeletorDiasProps) {
  function alternar(dia: DiaSemana) {
    aoMudar(valor.includes(dia) ? valor.filter((d) => d !== dia) : [...valor, dia].sort());
  }

  return (
    <div className="seletor-dias">
      <div className="seletor-dias__semana" role="group" aria-label="Dias da semana">
        {DIAS_SEMANA_CURTO.map((letra, i) => {
          const dia = i as DiaSemana;
          const ativo = valor.includes(dia);
          return (
            <button
              key={i}
              type="button"
              className={`seletor-dias__dia ${ativo ? 'ativo' : ''}`}
              aria-pressed={ativo}
              aria-label={DIAS_SEMANA_NOME[i]}
              onClick={() => alternar(dia)}
            >
              {letra}
            </button>
          );
        })}
      </div>
      <div className="seletor-dias__atalhos">
        {ATALHOS.map((a) => (
          <button
            key={a.rotulo}
            type="button"
            className={`pilula ${mesmosDias(valor, a.dias) ? 'ativo' : ''}`}
            onClick={() => aoMudar(a.dias)}
          >
            {a.rotulo}
          </button>
        ))}
      </div>
    </div>
  );
}
