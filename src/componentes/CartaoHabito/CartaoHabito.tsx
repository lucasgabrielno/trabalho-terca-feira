/**
 * Cartão de um hábito na tela Jardim.
 * Mostra a planta, a sequência e o botão de regar (cumprir o hábito hoje).
 */
import { IonIcon } from '@ionic/react';
import { checkmark, flame, moonOutline, waterOutline } from 'ionicons/icons';
import { useEffect, useRef, useState } from 'react';
import { obterCor } from '../../constantes/cores';
import { obterIcone } from '../../constantes/icones';
import { useInfoPlanta } from '../../hooks/useInfoPlanta';
import type { Habito } from '../../tipos/habito';
import Planta from '../Planta/Planta';
import './CartaoHabito.css';

interface CartaoHabitoProps {
  habito: Habito;
  aoAbrir: (id: string) => void;
  aoRegar: (id: string) => void;
}

export default function CartaoHabito({ habito, aoAbrir, aoRegar }: CartaoHabitoProps) {
  const info = useInfoPlanta(habito);
  const cor = obterCor(habito.cor);
  const [regando, setRegando] = useState(false);
  const montado = useRef(false);

  // Dispara a animação de gota quando a planta acaba de ser regada.
  useEffect(() => {
    if (!montado.current) {
      montado.current = true;
      return;
    }
    if (!info.regadoHoje) return;
    setRegando(true);
    const temporizador = window.setTimeout(() => setRegando(false), 700);
    return () => window.clearTimeout(temporizador);
  }, [info.regadoHoje]);

  const estadoBotao = !info.programadoHoje ? 'descanso' : info.regadoHoje ? 'regado' : 'pendente';

  return (
    <article
      className={`cartao-habito ${regando ? 'cartao-habito--regando' : ''}`}
      style={{ ['--cor-habito' as string]: cor.base, ['--cor-habito-escura' as string]: cor.escura }}
    >
      <button type="button" className="cartao-habito__corpo" onClick={() => aoAbrir(habito.id)} aria-label={`Abrir ${habito.nome}`}>
        <span className="cartao-habito__vaso">
          <Planta estagio={info.progresso.atual.chave} cor={habito.cor} tamanho={58} comSede={info.comSede} />
        </span>
        <span className="cartao-habito__textos">
          <span className="cartao-habito__nome">
            <IonIcon icon={obterIcone(habito.icone)} aria-hidden="true" />
            {habito.nome}
          </span>
          <span className="cartao-habito__meta">
            <span className="cartao-habito__estagio">{info.progresso.atual.nome}</span>
            <span className="cartao-habito__sequencia">
              <IonIcon icon={flame} aria-hidden="true" />
              {info.sequencia} {info.sequencia === 1 ? 'dia' : 'dias'}
            </span>
            {info.comSede && <span className="cartao-habito__sede">com sede</span>}
          </span>
        </span>
      </button>

      <button
        type="button"
        className={`botao-regar botao-regar--${estadoBotao}`}
        disabled={estadoBotao === 'descanso'}
        onClick={() => aoRegar(habito.id)}
        aria-pressed={info.regadoHoje}
        aria-label={
          estadoBotao === 'descanso'
            ? `${habito.nome}: dia de descanso`
            : info.regadoHoje
              ? `Desfazer rega de ${habito.nome}`
              : `Regar ${habito.nome}`
        }
      >
        <IonIcon icon={estadoBotao === 'descanso' ? moonOutline : estadoBotao === 'regado' ? checkmark : waterOutline} />
        <span className="botao-regar__rotulo">{estadoBotao === 'descanso' ? 'folga' : estadoBotao === 'regado' ? 'regado' : 'regar'}</span>
      </button>
    </article>
  );
}
