/**
 * Campo de texto (uma ou várias linhas) baseado no IonInput/IonTextarea.
 *
 * Por que existe: o wrapper React do Ionic reatribui a propriedade `value`
 * no elemento a cada renderização. Com o campo controlado, letras digitadas
 * rápido se perdem. Aqui o `value` NUNCA é passado como prop: ele é escrito
 * direto no elemento (via ref) ao montar e quando muda POR FORA da digitação
 * (ex.: dados apagados). Durante a digitação, o Ionic é a fonte da verdade.
 */
import { IonInput, IonTextarea } from '@ionic/react';
import { useEffect, useRef } from 'react';

interface CampoTextoProps {
  id: string;
  valor: string;
  aoMudar: (valor: string) => void;
  placeholder?: string;
  maximo?: number;
  contador?: boolean;
  multilinha?: boolean;
  /** Rótulo interno do Ionic (usado dentro de IonItem). */
  rotulo?: string;
  className?: string;
}

export default function CampoTexto({
  id,
  valor,
  aoMudar,
  placeholder,
  maximo,
  contador = false,
  multilinha = false,
  rotulo,
  className = 'campo',
}: CampoTextoProps) {
  const campo = useRef<HTMLIonInputElement | HTMLIonTextareaElement>(null);
  const ultimoDigitado = useRef<string | null>(null);

  // Ao montar e quando o valor muda por fora: escreve direto no elemento.
  useEffect(() => {
    if (campo.current && valor !== ultimoDigitado.current) {
      campo.current.value = valor;
      ultimoDigitado.current = valor;
    }
  }, [valor]);

  function aoDigitar(novo: string | null | undefined) {
    const texto = String(novo ?? '');
    ultimoDigitado.current = texto;
    aoMudar(texto);
  }

  const comuns = {
    id,
    className: rotulo ? undefined : className,
    placeholder,
    maxlength: maximo,
    counter: contador,
    // A borda vem da classe .campo (tema/global.css), igual em iOS e Android.
    ...(rotulo ? { label: rotulo, labelPlacement: 'stacked' as const } : {}),
  };

  return multilinha ? (
    <IonTextarea {...comuns} ref={campo as React.RefObject<HTMLIonTextareaElement>} autoGrow onIonInput={(e) => aoDigitar(e.detail.value)} />
  ) : (
    <IonInput {...comuns} ref={campo as React.RefObject<HTMLIonInputElement>} onIonInput={(e) => aoDigitar(e.detail.value)} />
  );
}
