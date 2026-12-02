/** Anel circular com o progresso de regas do dia ("3 de 5"). */
import './AnelProgresso.css';

interface AnelProgressoProps {
  feitas: number;
  total: number;
  tamanho?: number;
}

export default function AnelProgresso({ feitas, total, tamanho = 112 }: AnelProgressoProps) {
  const raio = 44;
  const circunferencia = 2 * Math.PI * raio;
  const fracao = total === 0 ? 0 : Math.min(feitas / total, 1);
  const completo = total > 0 && feitas >= total;

  return (
    <div className={`anel ${completo ? 'anel--completo' : ''}`} style={{ width: tamanho, height: tamanho }}>
      <svg viewBox="0 0 100 100" width={tamanho} height={tamanho} role="img" aria-label={`${feitas} de ${total} regas feitas hoje`}>
        <circle className="anel__trilha" cx={50} cy={50} r={raio} />
        <circle
          className="anel__valor"
          cx={50}
          cy={50}
          r={raio}
          strokeDasharray={circunferencia}
          strokeDashoffset={circunferencia * (1 - fracao)}
          transform="rotate(-90 50 50)"
        />
      </svg>
      <div className="anel__centro" aria-hidden="true">
        <span className="anel__numero">
          {feitas}
          <small>/{total}</small>
        </span>
        <span className="anel__legenda">{completo ? 'tudo regado' : 'regas hoje'}</span>
      </div>
    </div>
  );
}
