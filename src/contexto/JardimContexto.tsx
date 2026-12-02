/**
 * Estado global do app (hábitos + perfil).
 *
 * - useReducer: todas as mudanças de estado passam pelo `redutor`, em um só lugar.
 * - useEffect: carrega do @capacitor/preferences ao abrir o app e salva
 *   automaticamente sempre que os hábitos ou o perfil mudam.
 * - Context: qualquer tela acessa o jardim pelo hook useJardim().
 */
import { createContext, useCallback, useEffect, useMemo, useReducer, type ReactNode } from 'react';
import { gerarJardimExemplo } from '../servicos/dadosExemplo';
import {
  apagarTudo,
  carregarHabitos,
  carregarPerfil,
  criarHabito,
  PERFIL_PADRAO,
  salvarHabitos,
  salvarPerfil,
} from '../servicos/habitosServico';
import type { DadosHabito, Habito, Perfil } from '../tipos/habito';
import { alternarRega } from '../utilitarios/crescimento';
import { hojeISO } from '../utilitarios/datas';

interface EstadoJardim {
  carregado: boolean;
  habitos: Habito[];
  perfil: Perfil;
}

type Acao =
  | { tipo: 'CARREGADO'; habitos: Habito[]; perfil: Perfil }
  | { tipo: 'ADICIONAR'; habito: Habito }
  | { tipo: 'ATUALIZAR'; id: string; dados: DadosHabito }
  | { tipo: 'REMOVER'; id: string }
  | { tipo: 'REGAR_HOJE'; id: string }
  | { tipo: 'SUBSTITUIR_HABITOS'; habitos: Habito[] }
  | { tipo: 'ATUALIZAR_PERFIL'; dados: Partial<Perfil> }
  | { tipo: 'REINICIAR' };

const ESTADO_INICIAL: EstadoJardim = { carregado: false, habitos: [], perfil: PERFIL_PADRAO };

function redutor(estado: EstadoJardim, acao: Acao): EstadoJardim {
  switch (acao.tipo) {
    case 'CARREGADO':
      return { carregado: true, habitos: acao.habitos, perfil: acao.perfil };
    case 'ADICIONAR':
      return { ...estado, habitos: [...estado.habitos, acao.habito] };
    case 'ATUALIZAR':
      return {
        ...estado,
        habitos: estado.habitos.map((h) =>
          h.id === acao.id
            ? { ...h, ...acao.dados, nome: acao.dados.nome.trim(), motivo: acao.dados.motivo.trim(), dias: [...acao.dados.dias].sort() }
            : h,
        ),
      };
    case 'REMOVER':
      return { ...estado, habitos: estado.habitos.filter((h) => h.id !== acao.id) };
    case 'REGAR_HOJE':
      return { ...estado, habitos: estado.habitos.map((h) => (h.id === acao.id ? alternarRega(h, hojeISO()) : h)) };
    case 'SUBSTITUIR_HABITOS':
      return { ...estado, habitos: acao.habitos };
    case 'ATUALIZAR_PERFIL':
      return { ...estado, perfil: { ...estado.perfil, ...acao.dados } };
    case 'REINICIAR':
      return { carregado: true, habitos: [], perfil: PERFIL_PADRAO };
    default:
      return estado;
  }
}

export interface ValorJardim extends EstadoJardim {
  adicionarHabito: (dados: DadosHabito) => Habito;
  atualizarHabito: (id: string, dados: DadosHabito) => void;
  removerHabito: (id: string) => void;
  regarHoje: (id: string) => void;
  atualizarPerfil: (dados: Partial<Perfil>) => void;
  carregarExemplo: () => void;
  apagarDados: () => Promise<void>;
}

export const JardimContexto = createContext<ValorJardim | null>(null);

export function JardimProvedor({ children }: { children: ReactNode }) {
  const [estado, despachar] = useReducer(redutor, ESTADO_INICIAL);

  // Efeito 1: carregar os dados salvos uma única vez, ao abrir o app.
  useEffect(() => {
    let ativo = true;
    Promise.all([carregarHabitos(), carregarPerfil()]).then(([habitos, perfil]) => {
      if (ativo) despachar({ tipo: 'CARREGADO', habitos, perfil });
    });
    return () => {
      ativo = false;
    };
  }, []);

  // Efeito 2: salvar os hábitos sempre que mudarem (depois do carregamento).
  useEffect(() => {
    if (estado.carregado) void salvarHabitos(estado.habitos);
  }, [estado.carregado, estado.habitos]);

  // Efeito 3: salvar o perfil sempre que mudar.
  useEffect(() => {
    if (estado.carregado) void salvarPerfil(estado.perfil);
  }, [estado.carregado, estado.perfil]);

  // Efeito 4: aplicar o tema escuro/claro no documento.
  useEffect(() => {
    const escuro = estado.perfil.tema === 'escuro';
    document.documentElement.classList.toggle('ion-palette-dark', escuro);
    document.documentElement.classList.toggle('tema-escuro', escuro);
  }, [estado.perfil.tema]);

  const adicionarHabito = useCallback((dados: DadosHabito) => {
    const habito = criarHabito(dados);
    despachar({ tipo: 'ADICIONAR', habito });
    return habito;
  }, []);

  const atualizarHabito = useCallback((id: string, dados: DadosHabito) => despachar({ tipo: 'ATUALIZAR', id, dados }), []);
  const removerHabito = useCallback((id: string) => despachar({ tipo: 'REMOVER', id }), []);
  const regarHoje = useCallback((id: string) => despachar({ tipo: 'REGAR_HOJE', id }), []);
  const atualizarPerfil = useCallback((dados: Partial<Perfil>) => despachar({ tipo: 'ATUALIZAR_PERFIL', dados }), []);
  const carregarExemplo = useCallback(() => despachar({ tipo: 'SUBSTITUIR_HABITOS', habitos: gerarJardimExemplo() }), []);

  const apagarDados = useCallback(async () => {
    await apagarTudo();
    despachar({ tipo: 'REINICIAR' });
  }, []);

  const valor = useMemo<ValorJardim>(
    () => ({
      ...estado,
      adicionarHabito,
      atualizarHabito,
      removerHabito,
      regarHoje,
      atualizarPerfil,
      carregarExemplo,
      apagarDados,
    }),
    [estado, adicionarHabito, atualizarHabito, removerHabito, regarHoje, atualizarPerfil, carregarExemplo, apagarDados],
  );

  return <JardimContexto.Provider value={valor}>{children}</JardimContexto.Provider>;
}
