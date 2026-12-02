/**
 * Serviço de hábitos e perfil: tudo que é lido/salvo no aparelho passa por aqui.
 */
import { CHAVES, VERSAO_DADOS } from '../constantes/armazenamento';
import type { DadosHabito, Habito, Perfil } from '../tipos/habito';
import { hojeISO } from '../utilitarios/datas';
import { lerJSON, remover, salvarJSON } from './armazenamento';

export const PERFIL_PADRAO: Perfil = {
  nome: '',
  tema: 'claro',
  boasVindasConcluidas: false,
};

export async function carregarHabitos(): Promise<Habito[]> {
  const lista = await lerJSON<Habito[]>(CHAVES.habitos, []);
  return Array.isArray(lista) ? lista : [];
}

export async function salvarHabitos(habitos: Habito[]): Promise<void> {
  await salvarJSON(CHAVES.habitos, habitos);
  await salvarJSON(CHAVES.versao, VERSAO_DADOS);
}

export async function carregarPerfil(): Promise<Perfil> {
  const salvo = await lerJSON<Partial<Perfil>>(CHAVES.perfil, {});
  return { ...PERFIL_PADRAO, ...salvo };
}

export async function salvarPerfil(perfil: Perfil): Promise<void> {
  await salvarJSON(CHAVES.perfil, perfil);
}

export async function apagarTudo(): Promise<void> {
  await Promise.all([remover(CHAVES.habitos), remover(CHAVES.perfil), remover(CHAVES.versao)]);
}

export function gerarId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID();
  return `h-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

/** Cria um hábito novo a partir dos dados do formulário. */
export function criarHabito(dados: DadosHabito): Habito {
  return {
    ...dados,
    nome: dados.nome.trim(),
    motivo: dados.motivo.trim(),
    dias: [...dados.dias].sort(),
    id: gerarId(),
    regas: [],
    criadoEm: hojeISO(),
  };
}

export interface ErrosValidacao {
  nome?: string;
  dias?: string;
}

/** REGRA: nome com 2 a 40 caracteres e pelo menos 1 dia na semana. */
export function validarHabito(dados: DadosHabito): ErrosValidacao {
  const erros: ErrosValidacao = {};
  const nome = dados.nome.trim();
  if (nome.length < 2) erros.nome = 'Dê um nome com pelo menos 2 letras.';
  else if (nome.length > 40) erros.nome = 'Use no máximo 40 caracteres.';
  if (dados.dias.length === 0) erros.dias = 'Escolha pelo menos um dia para regar.';
  return erros;
}
