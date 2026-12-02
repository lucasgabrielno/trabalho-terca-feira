/**
 * Chaves usadas no @capacitor/preferences.
 * No navegador elas ficam no localStorage com o prefixo "CapacitorStorage.".
 * No Android ficam no SharedPreferences do aplicativo.
 */
export const CHAVES = {
  habitos: 'brota.habitos',
  perfil: 'brota.perfil',
  versao: 'brota.versaoDados',
} as const;

/** Versão do formato dos dados salvos. Aumente ao mudar a estrutura. */
export const VERSAO_DADOS = 1;
