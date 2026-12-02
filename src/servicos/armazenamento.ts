/**
 * Camada fina sobre o @capacitor/preferences.
 * O Preferences só guarda TEXTO, então serializamos tudo em JSON aqui.
 * Nenhum outro arquivo do app deve importar o Preferences diretamente.
 */
import { Preferences } from '@capacitor/preferences';

export async function lerJSON<T>(chave: string, padrao: T): Promise<T> {
  try {
    const { value } = await Preferences.get({ key: chave });
    if (value === null) return padrao;
    return JSON.parse(value) as T;
  } catch (erro) {
    console.warn(`[armazenamento] Não foi possível ler "${chave}". Usando valor padrão.`, erro);
    return padrao;
  }
}

export async function salvarJSON<T>(chave: string, valor: T): Promise<void> {
  await Preferences.set({ key: chave, value: JSON.stringify(valor) });
}

export async function remover(chave: string): Promise<void> {
  await Preferences.remove({ key: chave });
}
