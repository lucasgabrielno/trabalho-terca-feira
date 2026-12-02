/** Escolha do ícone do hábito. */
import { IonIcon } from '@ionic/react';
import { ICONES_HABITO } from '../../constantes/icones';
import type { IconeHabito } from '../../tipos/habito';
import './Seletores.css';

interface SeletorIconeProps {
  valor: IconeHabito;
  aoMudar: (icone: IconeHabito) => void;
}

export default function SeletorIcone({ valor, aoMudar }: SeletorIconeProps) {
  return (
    <div className="seletor-icone" role="radiogroup" aria-label="Ícone do hábito">
      {ICONES_HABITO.map((icone) => (
        <button
          key={icone.chave}
          type="button"
          role="radio"
          aria-checked={valor === icone.chave}
          aria-label={icone.nome}
          title={icone.nome}
          className={`seletor-icone__opcao ${valor === icone.chave ? 'ativo' : ''}`}
          onClick={() => aoMudar(icone.chave)}
        >
          <IonIcon icon={icone.svg} />
        </button>
      ))}
    </div>
  );
}
