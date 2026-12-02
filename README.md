<p align="center">
  <img src="docs/imagens/identidade/banner.png" alt="Brota: seus hábitos, crescendo como plantas" width="100%" />
</p>

<h1 align="center">Brota</h1>

<p align="center">
  <b>Aplicativo híbrido (Ionic + React + Capacitor) para cultivar hábitos como plantas.</b><br/>
  Cada hábito vira um vaso. Você rega nos dias escolhidos e a planta cresce, de semente até florir.
</p>

<p align="center">
  <a href="https://lucasgabrielno.github.io/trabalho-terca-feira/"><b>▶ Abrir o app</b></a> ·
  <a href="https://lucasgabrielno.github.io/trabalho-terca-feira/guia/"><b>📖 Guia visual</b></a> ·
  <a href="docs/GUIA_DO_USUARIO.md">Guia do usuário</a> ·
  <a href="docs/ARQUITETURA.md">Arquitetura</a> ·
  <a href="docs/IDENTIDADE_VISUAL.md">Identidade visual</a> ·
  <a href="docs/DESENVOLVIMENTO.md">Desenvolvimento</a>
</p>

---

## O que é

O **Brota** é um rastreador de hábitos com uma metáfora simples: **hábito = planta**.

| Você faz | No app acontece |
|---|---|
| Cria um hábito ("Ler 20 páginas") e escolhe os dias da semana | Um vaso com uma **semente** aparece no seu jardim |
| Cumpre o hábito em um dia programado e toca em **Regar** | A planta ganha uma rega e **cresce** |
| Mantém a regularidade | A **sequência** (dias seguidos) aumenta |
| Falta em um dia programado | A planta fica **com sede** (amarelada), mas **não perde** o tamanho |

<p align="center">
  <img src="docs/imagens/identidade/estagios-crescimento.png" alt="Os 6 estágios: semente, broto, muda, arbusto, árvore e florida" width="640" />
</p>

## Telas

<table>
  <tr>
    <td align="center"><img src="docs/imagens/capturas/01-boas-vindas.png" width="200" /><br/><b>Boas-vindas</b></td>
    <td align="center"><img src="docs/imagens/capturas/02-jardim.png" width="200" /><br/><b>Jardim</b> (aba)</td>
    <td align="center"><img src="docs/imagens/capturas/03-detalhe.png" width="200" /><br/><b>Detalhe da planta</b></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/imagens/capturas/05-formulario.png" width="200" /><br/><b>Plantar / editar hábito</b></td>
    <td align="center"><img src="docs/imagens/capturas/06-estatisticas.png" width="200" /><br/><b>Estatísticas</b> (aba)</td>
    <td align="center"><img src="docs/imagens/capturas/08-ajustes.png" width="200" /><br/><b>Ajustes</b> (aba)</td>
  </tr>
</table>

<p align="center"><img src="docs/imagens/capturas/09-jardim-escuro.png" width="200" /><br/><sub>Tema escuro, ativado em Ajustes</sub></p>

## Requisitos do trabalho: onde cada um está

| Requisito | Como foi atendido | Onde ver |
|---|---|---|
| **1. Identidade visual** (cores, nome, ícone e interface) | Nome *Brota*, paleta própria (Raiz, Clorofila, Pólen, Seiva, Névoa), tipografia Bricolage Grotesque + Figtree, ícone do app, ilustrações das plantas em SVG, tema claro e escuro | [docs/IDENTIDADE_VISUAL.md](docs/IDENTIDADE_VISUAL.md) · [src/tema/](src/tema/) · [public/imagens/](public/imagens/) |
| **2. Mínimo de três telas com navegação** | 6 telas: Boas-vindas, Jardim, Plantar/Editar, Detalhe, Estatísticas e Ajustes. Barra de abas + navegação empilhada com botão voltar | [src/app/Rotas.tsx](src/app/Rotas.tsx) · [src/app/Abas.tsx](src/app/Abas.tsx) · [fluxograma](docs/imagens/diagramas/fluxo-navegacao.png) |
| **3. Componentização** | 12 componentes reutilizáveis com props tipadas (Planta, CartaoHabito, AnelProgresso, CalendarioRegas, GraficoSemana, CampoTexto, seletores...) | [src/componentes/](src/componentes/) |
| **4. Persistência com `@capacitor/preferences`** | Hábitos e perfil salvos automaticamente a cada mudança e carregados ao abrir o app | [src/servicos/armazenamento.ts](src/servicos/armazenamento.ts) · [src/contexto/JardimContexto.tsx](src/contexto/JardimContexto.tsx) |
| **React: componentes, JSX, props e estado** | Todas as telas e componentes em TSX, comunicação por props, `useState` nos formulários | [src/paginas/](src/paginas/) |
| **Hooks, efeitos e renderização reativa** | `useReducer` + `useContext` (estado global), `useEffect` (carregar, salvar, tema, animação), `useMemo` (cálculos), hooks próprios `useJardim` e `useInfoPlanta` | [src/hooks/](src/hooks/) · [docs/ARQUITETURA.md](docs/ARQUITETURA.md#4-estado-hooks-e-efeitos) |

## Começar a usar (desenvolvimento)

Pré-requisito: **Node.js 20.19+** (testado com o 24).

```bash
npm install          # instala as dependências
npm run dev          # abre em http://localhost:5173
```

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento com recarga automática |
| `npm run build` | Verifica os tipos, gera `dist/` e copia o guia visual para `dist/guia/` |
| `npm run preview` | Serve o `dist/` localmente para conferir o build |
| `npm run testar` | Teste de ponta a ponta no Chrome (29 verificações) |
| `npm run capturas` | Refaz as capturas de tela da documentação |
| `npm run imagens` | Refaz ícones, logos, paleta e fluxogramas |
| `npm run android` | Compila, sincroniza e abre o projeto no Android Studio |

O passo a passo completo (Android, publicação, como criar uma tela nova) está em [docs/DESENVOLVIMENTO.md](docs/DESENVOLVIMENTO.md).

## Organização das pastas

```
trabalho-terca-feira/
├── src/                     Código do app
│   ├── app/                 Raiz, rotas e barra de abas
│   ├── paginas/             Uma pasta por tela (tsx + css)
│   ├── componentes/         Peças reutilizáveis (tsx + css)
│   ├── contexto/            Estado global (useReducer + useEffect)
│   ├── hooks/               Hooks próprios (useJardim, useInfoPlanta)
│   ├── servicos/            Acesso ao Preferences, dados de exemplo
│   ├── utilitarios/         Regras de negócio puras (crescimento, datas)
│   ├── constantes/          Estágios, cores, ícones, chaves de armazenamento
│   ├── tipos/               Tipos TypeScript do domínio
│   └── tema/                Tokens de cor/tipografia e estilos globais
├── public/imagens/          Imagens servidas pelo app (ver LEIAME.md lá dentro)
├── docs/                    Documentação + guia visual (index.html) + imagens
├── ferramentas/             Scripts: gerar imagens, capturar telas, testar
├── recursos/                Ícone-fonte 1024 px para lojas e geradores
├── android/                 Projeto nativo Android (Capacitor)
└── .github/workflows/       Publicação automática no GitHub Pages
```

Detalhes de cada pasta e do fluxo de dados: [docs/ARQUITETURA.md](docs/ARQUITETURA.md).

## Tecnologias

Ionic 8 · React 18 · TypeScript · Vite · Capacitor 9 (`@capacitor/preferences`, `@capacitor/android`) · Ionicons · Fontsource · Puppeteer + Mermaid (só para gerar a documentação).
