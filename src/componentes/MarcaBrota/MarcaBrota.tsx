/**
 * Marca do Brota: símbolo (broto + sol de pólen) e, opcionalmente, o nome.
 * O mesmo desenho está em public/imagens/marca/logo-simbolo.svg.
 */
import './MarcaBrota.css';

interface MarcaBrotaProps {
  tamanho?: number;
  comNome?: boolean;
  /** "claro" para usar sobre fundos escuros. */
  variante?: 'escuro' | 'claro';
}

export function SimboloBrota({ tamanho = 48 }: { tamanho?: number }) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 512 512" aria-hidden="true">
      <rect width="512" height="512" rx="116" fill="#0F2A1F" />
      <circle cx="372" cy="146" r="46" fill="#F2C14E" />
      <path d="M118 398 Q256 352 394 398" stroke="#1E7A4F" strokeWidth="26" fill="none" strokeLinecap="round" />
      <path d="M256 384 C256 330 254 292 256 246" stroke="#CDEBD6" strokeWidth="22" fill="none" strokeLinecap="round" />
      <path d="M254 306 C190 306 140 268 126 198 C196 192 248 232 254 306 Z" fill="#2E9E62" />
      <path d="M258 262 C262 186 316 134 398 128 C396 208 334 258 258 262 Z" fill="#4CC38A" />
    </svg>
  );
}

export default function MarcaBrota({ tamanho = 40, comNome = true, variante = 'escuro' }: MarcaBrotaProps) {
  return (
    <span className={`marca marca--${variante}`} aria-label="Brota">
      <SimboloBrota tamanho={tamanho} />
      {comNome && (
        <span className="marca__nome" style={{ fontSize: tamanho * 0.72 }}>
          brota
        </span>
      )}
    </span>
  );
}
