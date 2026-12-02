/** Escolha da cor do vaso. */
import { CORES_HABITO } from '../../constantes/cores';
import type { CorHabito } from '../../tipos/habito';
import './Seletores.css';

interface SeletorCorProps {
  valor: CorHabito;
  aoMudar: (cor: CorHabito) => void;
}

export default function SeletorCor({ valor, aoMudar }: SeletorCorProps) {
  return (
    <div className="seletor-cor" role="radiogroup" aria-label="Cor do vaso">
      {CORES_HABITO.map((cor) => (
        <button
          key={cor.chave}
          type="button"
          role="radio"
          aria-checked={valor === cor.chave}
          aria-label={cor.nome}
          title={cor.nome}
          className={`seletor-cor__opcao ${valor === cor.chave ? 'ativo' : ''}`}
          style={{ background: `linear-gradient(180deg, ${cor.base} 0 45%, ${cor.escura} 45% 100%)` }}
          onClick={() => aoMudar(cor.chave)}
        />
      ))}
    </div>
  );
}
