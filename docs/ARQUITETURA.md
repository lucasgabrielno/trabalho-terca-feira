<p align="center"><img src="../public/imagens/marca/logo-horizontal.png" alt="Brota" height="64" /></p>

# Arquitetura

Como o código do Brota está organizado, por onde os dados passam e onde fica cada regra. Escrito para quem vai manter ou estender o app.

**Sumário**
1. [Visão geral em camadas](#1-visão-geral-em-camadas)
2. [Pastas e arquivos](#2-pastas-e-arquivos)
3. [Rotas e navegação](#3-rotas-e-navegação)
4. [Estado, hooks e efeitos](#4-estado-hooks-e-efeitos)
5. [Persistência com Capacitor Preferences](#5-persistência-com-capacitor-preferences)
6. [Regras de negócio](#6-regras-de-negócio)
7. [Componentes](#7-componentes)
8. [Convenções do projeto](#8-convenções-do-projeto)

---

## 1. Visão geral em camadas

As setas mostram **quem usa quem**. Uma camada só conhece a de baixo: as telas nunca falam com o armazenamento direto, e as regras de negócio não conhecem React.

<p align="center"><img src="imagens/diagramas/arquitetura.png" width="520" alt="Diagrama das camadas" /></p>

| Camada | Pastas | Responsabilidade | Conhece React? |
|---|---|---|---|
| 1 · Interface | `paginas/`, `componentes/`, `app/`, `tema/` | Desenhar a tela e reagir a toques | Sim |
| 2 · Estado | `contexto/`, `hooks/` | Guardar o estado do jardim e expor ações | Sim |
| 3 · Regras | `utilitarios/`, `constantes/`, `tipos/` | Calcular estágio, sequência, sede, datas | **Não** (funções puras) |
| 4 · Dados | `servicos/` | Ler e gravar no aparelho | **Não** |

---

## 2. Pastas e arquivos

```
src/
├── main.tsx                         Ponto de entrada: importa CSS (Ionic, fontes, tema) e monta o React
├── app/
│   ├── App.tsx                      IonApp + JardimProvedor + tela de carregamento
│   ├── App.css
│   ├── Rotas.tsx                    Mapa de rotas (IonReactHashRouter)
│   └── Abas.tsx                     Barra inferior: Jardim, Estatísticas, Ajustes
├── paginas/                         UMA PASTA POR TELA
│   ├── BoasVindas/                  Primeira abertura
│   ├── Jardim/                      Lista do dia (aba 1)
│   ├── FormularioHabito/            Plantar e editar
│   ├── DetalheHabito/               Detalhe da planta
│   ├── Estatisticas/                Números e gráfico (aba 2)
│   └── Ajustes/                     Preferências e dados (aba 3)
├── componentes/                     UMA PASTA POR COMPONENTE
│   ├── Planta/                      Ilustração SVG por estágio
│   ├── MarcaBrota/                  Logo (símbolo + nome)
│   ├── CartaoHabito/                Cartão da lista com botão Regar
│   ├── AnelProgresso/               Anel "1/4 regas hoje"
│   ├── CalendarioRegas/             Grade das últimas 6 semanas
│   ├── GraficoSemana/               Barras dos últimos 7 dias
│   ├── BlocoEstatistica/            Número em destaque + rótulo
│   ├── EstadoVazio/                 Mensagem quando não há conteúdo
│   ├── CampoTexto/                  Campo de texto seguro para digitação rápida
│   └── Seletores/                   SeletorDias, SeletorCor, SeletorIcone
├── contexto/JardimContexto.tsx      useReducer + 4 useEffect + ações
├── hooks/
│   ├── useJardim.ts                 Acesso ao contexto (com erro claro se faltar o provedor)
│   └── useInfoPlanta.ts             Tudo que a UI precisa de uma planta, memorizado
├── servicos/
│   ├── armazenamento.ts             ÚNICO arquivo que importa @capacitor/preferences
│   ├── habitosServico.ts            Carregar/salvar, criar, validar
│   └── dadosExemplo.ts              Gera o jardim de exemplo relativo a hoje
├── utilitarios/
│   ├── crescimento.ts               Regras: sequência, recorde, sede, estágio, resumo
│   └── datas.ts                     Datas locais AAAA-MM-DD, formatação pt-BR
├── constantes/                      estagios.ts, cores.ts, icones.ts, armazenamento.ts
├── tipos/habito.ts                  Habito, Perfil, DiaSemana, EstagioPlanta...
└── tema/
    ├── variaveis.css                Tokens da marca + mapeamento para o Ionic (claro/escuro)
    └── global.css                   Classes compartilhadas (.pagina, .secao, .painel, .campo)
```

Fora do `src/`:

| Pasta | Conteúdo |
|---|---|
| `public/imagens/` | Imagens servidas pelo app. Cada subpasta tem um propósito ([LEIAME](../public/imagens/LEIAME.md)) |
| `docs/` | Esta documentação, o guia visual `index.html` e `docs/imagens/` |
| `ferramentas/` | Scripts Node: gerar imagens, capturar telas, testar fluxos, copiar o guia |
| `recursos/` | Ícone-fonte em 1024 px (lojas de apps, geradores de ícone) |
| `android/` | Projeto nativo gerado pelo Capacitor |

---

## 3. Rotas e navegação

Arquivo: [src/app/Rotas.tsx](../src/app/Rotas.tsx).

| Rota | Tela | Tipo |
|---|---|---|
| `#/` | redireciona | Para `/boas-vindas` (primeira vez) ou `/abas/jardim` |
| `#/boas-vindas` | BoasVindas | Raiz |
| `#/abas/jardim` | Jardim | Aba |
| `#/abas/estatisticas` | Estatísticas | Aba |
| `#/abas/ajustes` | Ajustes | Aba |
| `#/plantar` | FormularioHabito (criar) | Empilhada (tem "Voltar") |
| `#/habito/:id` | DetalheHabito | Empilhada |
| `#/editar/:id` | FormularioHabito (editar) | Empilhada |

**Por que `#` (hash router)?** O app roda em três lugares: GitHub Pages (subpasta `/trabalho-terca-feira/`), Android (WebView) e `npm run dev`. Com o hash, nenhum deles precisa de configuração de servidor para rotas.

**Por que `/plantar` e `/editar/:id` em vez de `/habito/novo`?** O `IonRouterOutlet` reaproveita páginas e casava `/habito/novo` com `/habito/:id`, abrindo o detalhe de um hábito "novo". Prefixos diferentes eliminam a ambiguidade.

<p align="center"><img src="imagens/diagramas/fluxo-navegacao.png" width="520" alt="Fluxograma de navegação" /></p>

---

## 4. Estado, hooks e efeitos

Todo o estado do app está em **um lugar**: [src/contexto/JardimContexto.tsx](../src/contexto/JardimContexto.tsx).

```ts
interface EstadoJardim {
  carregado: boolean;   // false até o Preferences responder
  habitos: Habito[];
  perfil: Perfil;       // nome, tema, boasVindasConcluidas
}
```

### Ações (redutor)

| Ação | Disparada por | Efeito |
|---|---|---|
| `CARREGADO` | Efeito 1, ao abrir | Preenche o estado com o que estava salvo |
| `ADICIONAR` | Formulário › Plantar | Novo hábito no fim da lista |
| `ATUALIZAR` | Formulário › Salvar alterações | Troca nome/motivo/ícone/cor/dias; mantém regas |
| `REMOVER` | Detalhe › Arrancar planta | Remove o hábito |
| `REGAR_HOJE` | Botão Regar | Alterna a data de hoje em `regas` |
| `SUBSTITUIR_HABITOS` | Carregar exemplo | Troca a lista inteira |
| `ATUALIZAR_PERFIL` | Boas-vindas, Ajustes | Nome, tema, onboarding |
| `REINICIAR` | Apagar todos os dados | Volta ao estado inicial |

### Os 4 efeitos (`useEffect`)

| # | Depende de | Faz |
|---|---|---|
| 1 | `[]` (uma vez) | Lê hábitos e perfil do Preferences e despacha `CARREGADO` |
| 2 | `habitos` | Salva `brota.habitos` (só depois de carregado) |
| 3 | `perfil` | Salva `brota.perfil` |
| 4 | `perfil.tema` | Liga/desliga as classes `tema-escuro` e `ion-palette-dark` no `<html>` |

Outros efeitos no app: `CartaoHabito` usa um efeito com *cleanup* para a animação da gota; `CampoTexto` usa um efeito para sincronizar valores que mudam por fora.

### Hooks próprios

- **`useJardim()`**: devolve estado + ações. Lança erro claro se usado fora do provedor.
- **`useInfoPlanta(habito)`**: calcula total, sequência, recorde, sede, se pode regar hoje e progresso do estágio. Usa `useMemo`, então só recalcula quando aquele hábito muda.

### Renderização reativa, na prática

Tocar em **Regar** só despacha `REGAR_HOJE`. Não existe código que "atualize a tela": o React re-renderiza tudo que depende do hábito alterado. O anel do Jardim, o cartão, o estágio da planta, o calendário e as estatísticas mudam sozinhos, e o Efeito 2 grava no aparelho.

<p align="center"><img src="imagens/diagramas/ciclo-dados.png" width="620" alt="Diagrama de sequência do ciclo de dados" /></p>

---

## 5. Persistência com Capacitor Preferences

Só [src/servicos/armazenamento.ts](../src/servicos/armazenamento.ts) importa `@capacitor/preferences`. Ele expõe `lerJSON`, `salvarJSON` e `remover`, e trata JSON inválido devolvendo um valor padrão (o app nunca quebra por dado corrompido).

| Chave | Conteúdo | Exemplo |
|---|---|---|
| `brota.habitos` | `Habito[]` em JSON | `[{"id":"…","nome":"Ler 20 páginas","dias":[1,2,3,4,5],"regas":["2026-11-30","2026-12-01"],…}]` |
| `brota.perfil` | `Perfil` em JSON | `{"nome":"Ana","tema":"claro","boasVindasConcluidas":true}` |
| `brota.versaoDados` | número | `1` (para migrações futuras) |

Onde o Preferences guarda de fato:

| Plataforma | Local |
|---|---|
| Navegador / GitHub Pages | `localStorage`, com prefixo `CapacitorStorage.` (ex.: `CapacitorStorage.brota.habitos`) |
| Android | `SharedPreferences` do app |

### Modelo de dados

```ts
interface Habito {
  id: string;            // crypto.randomUUID()
  nome: string;          // 2 a 40 caracteres
  motivo: string;        // opcional
  icone: IconeHabito;    // 'agua' | 'livro' | ... (12 opções)
  cor: CorHabito;        // 'clorofila' | 'polen' | 'amora' | 'lago' | 'argila' | 'lavanda'
  dias: DiaSemana[];     // 0 = domingo ... 6 = sábado
  regas: string[];       // datas locais 'AAAA-MM-DD', ordenadas
  criadoEm: string;      // 'AAAA-MM-DD'
}
```

Guardar **só as datas das regas** (e não "sequência" ou "estágio") é uma decisão central: tudo o mais é **derivado** na hora. Mudar uma regra (por exemplo, o número de regas para virar árvore) nunca exige migrar dados.

---

## 6. Regras de negócio

Todas em [src/utilitarios/crescimento.ts](../src/utilitarios/crescimento.ts) e [src/constantes/estagios.ts](../src/constantes/estagios.ts), como funções puras.

| Regra | Função | Detalhe |
|---|---|---|
| Só rega **hoje**, e só em **dia programado** | `podeRegarHoje` | Fora disso o botão mostra FOLGA e fica desativado |
| Tocar de novo **desfaz** | `alternarRega` | Adiciona ou remove a data de hoje |
| **Estágio** = total de regas | `estagioPorRegas` | 0 semente · 1 broto · 5 muda · 12 arbusto · 25 árvore · 50 florida |
| **Sequência** atual | `sequenciaAtual` | Conta dias programados seguidos de trás para frente; folgas são puladas; hoje pendente não quebra |
| **Recorde** | `melhorSequencia` | Maior sequência desde a criação |
| **Com sede** | `estaComSede` | O último dia programado antes de hoje não foi regado (e hoje ainda não) |
| Dias **antes da criação** não contam | todas | Um hábito novo não começa com faltas |
| **Conclusão 7 dias** | `resumoPorDia` + `taxaDeConclusao` | feitas ÷ programadas nos últimos 7 dias (hoje incluído) |
| **Validação** do formulário | `validarHabito` | Nome 2 a 40 caracteres; pelo menos 1 dia |
| Datas no **horário local** | `utilitarios/datas.ts` | "Hoje" é o hoje de quem usa, não o UTC |

---

## 7. Componentes

| Componente | Props principais | Usado em |
|---|---|---|
| `Planta` | `estagio`, `cor`, `tamanho`, `comSede`, `animada` | Todas as telas |
| `CartaoHabito` | `habito`, `aoAbrir(id)`, `aoRegar(id)` | Jardim |
| `AnelProgresso` | `feitas`, `total`, `tamanho` | Jardim |
| `CalendarioRegas` | `habito`, `semanas` | Detalhe |
| `GraficoSemana` | `resumo: ResumoDia[]` | Estatísticas |
| `BlocoEstatistica` | `rotulo`, `valor`, `unidade`, `icone` | Detalhe, Estatísticas |
| `EstadoVazio` | `titulo`, `texto`, `children` (ações) | Jardim, Estatísticas, Detalhe, Formulário |
| `CampoTexto` | `id`, `valor`, `aoMudar`, `multilinha`, `rotulo` | Boas-vindas, Formulário, Ajustes |
| `SeletorDias` | `valor: DiaSemana[]`, `aoMudar` | Formulário |
| `SeletorCor` | `valor`, `aoMudar` | Formulário |
| `SeletorIcone` | `valor`, `aoMudar` | Formulário |
| `MarcaBrota` / `SimboloBrota` | `tamanho`, `comNome`, `variante` | Boas-vindas, Ajustes, carregamento |

Padrão de comunicação: **dados descem por props, eventos sobem por funções `aoAlgumaCoisa`**. Nenhum componente de `componentes/` acessa o contexto, com uma exceção: `CartaoHabito` usa o hook `useInfoPlanta`, que é só cálculo.

---

## 8. Convenções do projeto

- **Tudo em português**: pastas, arquivos, componentes, funções, variáveis e comentários. Termos técnicos de bibliotecas (`useEffect`, `IonPage`) ficam como são.
- **Uma pasta por tela e por componente**, com `.tsx` e `.css` lado a lado.
- **CSS com prefixo do componente** (`.cartao-habito__nome`, `.detalhe__palco`) para não vazar estilo.
- **Cores só por token** (`var(--brota-…)`), definidos em `tema/variaveis.css`, para o tema escuro funcionar em tudo.
- **Regras fora dos componentes**: se é cálculo, vai para `utilitarios/` e é testável sem React.
- **Imagens**: as do app em `public/imagens/<propósito>/`, as da documentação em `docs/imagens/<propósito>/`.
