/**
 * Utilitários de data. Tudo usa o HORÁRIO LOCAL do aparelho e o formato
 * AAAA-MM-DD, para que "hoje" seja o hoje de quem está usando o app.
 */

function doisDigitos(n: number): string {
  return String(n).padStart(2, '0');
}

/** Date -> "AAAA-MM-DD" (local). */
export function paraISO(data: Date): string {
  return `${data.getFullYear()}-${doisDigitos(data.getMonth() + 1)}-${doisDigitos(data.getDate())}`;
}

/** "AAAA-MM-DD" -> Date à meia-noite local. */
export function deISO(iso: string): Date {
  const [ano, mes, dia] = iso.slice(0, 10).split('-').map(Number);
  return new Date(ano, mes - 1, dia);
}

export function hojeISO(): string {
  return paraISO(new Date());
}

/** Zera as horas (meia-noite local). */
export function inicioDoDia(data: Date): Date {
  return new Date(data.getFullYear(), data.getMonth(), data.getDate());
}

export function adicionarDias(data: Date, dias: number): Date {
  const nova = new Date(data);
  nova.setDate(nova.getDate() + dias);
  return nova;
}

/** Lista as últimas `quantidade` datas terminando em `fim` (inclusive), da mais antiga para a mais nova. */
export function ultimosDias(quantidade: number, fim: Date = new Date()): Date[] {
  const base = inicioDoDia(fim);
  const lista: Date[] = [];
  for (let i = quantidade - 1; i >= 0; i--) lista.push(adicionarDias(base, -i));
  return lista;
}

const formatadorLongo = new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
const formatadorCurto = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'short' });

/** "segunda-feira, 1 de dezembro" */
export function formatarDataLonga(data: Date = new Date()): string {
  return formatadorLongo.format(data);
}

/** "1 de dez." */
export function formatarDataCurta(data: Date): string {
  return formatadorCurto.format(data);
}

/** Saudação conforme o horário. */
export function saudacao(agora: Date = new Date()): string {
  const h = agora.getHours();
  if (h < 12) return 'Bom dia';
  if (h < 18) return 'Boa tarde';
  return 'Boa noite';
}
