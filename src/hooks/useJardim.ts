import { useContext } from 'react';
import { JardimContexto, type ValorJardim } from '../contexto/JardimContexto';

/** Acesso ao estado global do jardim. Use dentro de <JardimProvedor>. */
export function useJardim(): ValorJardim {
  const valor = useContext(JardimContexto);
  if (!valor) throw new Error('useJardim precisa estar dentro de <JardimProvedor>.');
  return valor;
}
