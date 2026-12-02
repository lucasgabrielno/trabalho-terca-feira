/** Bloco com um número em destaque e um rótulo (usado em Detalhe e Estatísticas). */
import { IonIcon } from '@ionic/react';
import './BlocoEstatistica.css';

interface BlocoEstatisticaProps {
  rotulo: string;
  valor: string | number;
  unidade?: string;
  icone?: string;
}

export default function BlocoEstatistica({ rotulo, valor, unidade, icone }: BlocoEstatisticaProps) {
  return (
    <div className="bloco-estatistica">
      <span className="bloco-estatistica__rotulo">
        {icone && <IonIcon icon={icone} aria-hidden="true" />}
        {rotulo}
      </span>
      <span className="bloco-estatistica__valor">
        {valor}
        {unidade && <small>{unidade}</small>}
      </span>
    </div>
  );
}
