/** Mensagem amigável quando não há conteúdo (ex.: jardim sem plantas). */
import type { ReactNode } from 'react';
import Planta from '../Planta/Planta';
import './EstadoVazio.css';

interface EstadoVazioProps {
  titulo: string;
  texto: string;
  children?: ReactNode;
}

export default function EstadoVazio({ titulo, texto, children }: EstadoVazioProps) {
  return (
    <section className="estado-vazio">
      <Planta estagio="semente" cor="clorofila" tamanho={92} rotulo="Vaso com uma semente" />
      <h2>{titulo}</h2>
      <p>{texto}</p>
      {children && <div className="estado-vazio__acoes">{children}</div>}
    </section>
  );
}
