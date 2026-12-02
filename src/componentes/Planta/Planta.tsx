/**
 * Ilustração da planta em SVG. Muda de forma conforme o estágio de crescimento
 * e de cor quando está "com sede". O vaso usa a cor escolhida para o hábito.
 */
import { obterCor } from '../../constantes/cores';
import type { CorHabito, EstagioPlanta } from '../../tipos/habito';
import './Planta.css';

interface PlantaProps {
  estagio: EstagioPlanta;
  cor: CorHabito;
  /** Largura em pixels (a altura é proporcional). */
  tamanho?: number;
  comSede?: boolean;
  /** Ativa o balanço suave das folhas. */
  animada?: boolean;
  rotulo?: string;
}

const FOLHA = 'M0 0 C6 -9 19 -9 26 0 C19 9 6 9 0 0 Z';

interface Tons {
  clara: string;
  escura: string;
  caule: string;
}

function Folha({ x, y, angulo, escala = 1, cor }: { x: number; y: number; angulo: number; escala?: number; cor: string }) {
  return <path d={FOLHA} fill={cor} transform={`translate(${x} ${y}) rotate(${angulo}) scale(${escala})`} />;
}

function Flor({ x, y, petala }: { x: number; y: number; petala: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 4.2} cy={Math.sin((a * Math.PI) / 180) * 4.2} r={3.6} fill={petala} />
      ))}
      <circle r={2.6} fill="#F2C14E" stroke="#C9952A" strokeWidth={0.8} />
    </g>
  );
}

function Copa({ tons }: { tons: Tons }) {
  return (
    <g>
      <circle cx={60} cy={46} r={26} fill={tons.escura} />
      <circle cx={38} cy={56} r={17} fill={tons.escura} />
      <circle cx={82} cy={56} r={17} fill={tons.escura} />
      <circle cx={47} cy={36} r={15} fill={tons.clara} />
      <circle cx={72} cy={34} r={14} fill={tons.clara} />
      <circle cx={60} cy={52} r={13} fill={tons.clara} opacity={0.9} />
    </g>
  );
}

function Folhagem({ estagio, tons, petala }: { estagio: EstagioPlanta; tons: Tons; petala: string }) {
  switch (estagio) {
    case 'semente':
      return (
        <g>
          <ellipse cx={60} cy={92} rx={8} ry={5.5} fill="#8A5A3B" transform="rotate(-14 60 92)" />
          <path d="M57 90 q3 -2 6 0" stroke="#5B3A29" strokeWidth={1.2} fill="none" strokeLinecap="round" />
        </g>
      );
    case 'broto':
      return (
        <g>
          <path d="M60 97 Q59 86 60 78" stroke={tons.caule} strokeWidth={3.5} fill="none" strokeLinecap="round" />
          <Folha x={60} y={80} angulo={-155} escala={0.62} cor={tons.escura} />
          <Folha x={60} y={79} angulo={-28} escala={0.62} cor={tons.clara} />
        </g>
      );
    case 'muda':
      return (
        <g>
          <path d="M60 97 Q57 76 61 52" stroke={tons.caule} strokeWidth={4} fill="none" strokeLinecap="round" />
          <Folha x={59} y={84} angulo={-165} escala={0.85} cor={tons.escura} />
          <Folha x={59} y={74} angulo={-18} escala={0.85} cor={tons.clara} />
          <Folha x={60} y={62} angulo={-150} escala={0.75} cor={tons.clara} />
          <Folha x={61} y={55} angulo={-40} escala={0.7} cor={tons.escura} />
        </g>
      );
    case 'arbusto':
      return (
        <g>
          <path d="M60 97 Q58 78 60 50 M59 80 Q48 70 40 64 M60 72 Q72 64 80 58" stroke={tons.caule} strokeWidth={4} fill="none" strokeLinecap="round" />
          <Folha x={42} y={66} angulo={-170} escala={0.9} cor={tons.escura} />
          <Folha x={41} y={65} angulo={-115} escala={0.8} cor={tons.clara} />
          <Folha x={79} y={59} angulo={-12} escala={0.9} cor={tons.escura} />
          <Folha x={79} y={58} angulo={-65} escala={0.8} cor={tons.clara} />
          <Folha x={60} y={86} angulo={-170} escala={0.8} cor={tons.clara} />
          <Folha x={60} y={84} angulo={-10} escala={0.8} cor={tons.escura} />
          <Folha x={60} y={52} angulo={-130} escala={0.85} cor={tons.clara} />
          <Folha x={60} y={51} angulo={-50} escala={0.85} cor={tons.escura} />
          <Folha x={60} y={50} angulo={-90} escala={0.75} cor={tons.clara} />
        </g>
      );
    case 'arvore':
    case 'florida':
      return (
        <g>
          <path d="M56 97 L57 66 Q50 58 44 56 M58 72 Q66 62 76 58 M63 97 L62 64" stroke="#7A5236" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <Copa tons={tons} />
          {estagio === 'florida' && (
            <g>
              <Flor x={44} y={40} petala={petala} />
              <Flor x={71} y={29} petala={petala} />
              <Flor x={84} y={54} petala={petala} />
              <Flor x={52} y={58} petala={petala} />
              <Flor x={62} y={18} petala={petala} />
              <Flor x={33} y={58} petala={petala} />
            </g>
          )}
        </g>
      );
  }
}

export default function Planta({ estagio, cor, tamanho = 96, comSede = false, animada = false, rotulo }: PlantaProps) {
  const vaso = obterCor(cor);
  const tons: Tons = comSede
    ? { clara: '#C9B85A', escura: '#A3923C', caule: '#8C8040' }
    : { clara: '#4CC38A', escura: '#2A8A55', caule: '#2F7A4C' };
  const petala = cor === 'polen' ? '#FFFFFF' : vaso.base;

  return (
    <svg
      className={`planta ${animada ? 'planta--animada' : ''} ${comSede ? 'planta--sede' : ''}`}
      width={tamanho}
      height={(tamanho * 140) / 120}
      viewBox="0 0 120 140"
      role="img"
      aria-label={rotulo ?? `Planta no estágio ${estagio}${comSede ? ', com sede' : ''}`}
    >
      <g className="planta__folhagem">
        <Folhagem estagio={estagio} tons={tons} petala={petala} />
      </g>
      <ellipse cx={60} cy={97} rx={33} ry={5.5} fill="#5B3A29" />
      <path d="M30 106 H90 L83.5 133 Q82.5 138 77 138 H43 Q37.5 138 36.5 133 Z" fill={vaso.escura} />
      <rect x={24} y={95} width={72} height={13} rx={5} fill={vaso.base} />
      <rect x={30} y={98} width={22} height={3} rx={1.5} fill="#FFFFFF" opacity={0.35} />
    </svg>
  );
}
