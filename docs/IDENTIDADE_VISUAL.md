<p align="center"><img src="../public/imagens/marca/logo-horizontal.png" alt="Brota" height="72" /></p>

# Identidade visual

O Brota parece um **viveiro de bolso**: verde-escuro de raiz, verde de clorofila para agir e um único ponto amarelo de pólen para chamar atenção. Este documento é a referência para manter tudo coerente ao criar telas novas.

---

## Nome

**Brota**: verbo (*a planta brota*) e convite (*deixa brotar*). Curto, em português, fácil de falar. Escrito sempre em minúsculas no logotipo (**brota**) e com inicial maiúscula em texto corrido (Brota).

**Frase de apresentação:** *Seus hábitos, crescendo como plantas.*

---

## Logo e ícone

<table>
  <tr>
    <td align="center" width="33%"><img src="../public/imagens/marca/logo-simbolo.svg" width="120" /><br/><b>Símbolo</b><br/><sub>ícone do app, favicon</sub></td>
    <td align="center" width="33%"><img src="../public/imagens/marca/logo-horizontal.png" width="220" /><br/><b>Horizontal</b><br/><sub>sobre fundo claro</sub></td>
    <td align="center" width="33%" bgcolor="#0F2A1F"><img src="../public/imagens/marca/logo-horizontal-claro.png" width="220" /><br/><b>Horizontal claro</b><br/><sub>sobre fundo escuro</sub></td>
  </tr>
</table>

O símbolo é um broto com duas folhas (uma em cada tom de verde), saindo de uma linha de terra, com um sol de pólen atrás. Funciona em 16 px (favicon) e em 1024 px (lojas).

| Arquivo | Uso |
|---|---|
| `public/imagens/marca/logo-simbolo.svg` | Fonte vetorial do símbolo. **Editar aqui primeiro** |
| `public/imagens/marca/logo-horizontal(-claro).png` | Documentação, apresentações |
| `public/imagens/icones-app/favicon.svg` | Aba do navegador |
| `public/imagens/icones-app/icone-180/192/512.png` | iPhone (tela inicial) e PWA |
| `public/imagens/icones-app/icone-maskable-512.png` | Android (PWA), com margem de segurança |
| `recursos/icone-1024.png` | Lojas e geradores de ícone |
| `android/app/src/main/res/mipmap-*/` | Ícones nativos do Android (5 densidades) + splash |

Todos os PNG são gerados por `npm run imagens` a partir do mesmo desenho. **Não edite PNG à mão**: altere o SVG (e o desenho em `ferramentas/gerar-imagens.mjs`) e gere de novo.

---

## Cores

<img src="imagens/identidade/paleta.png" alt="Paleta de cores" width="100%" />

| Token | Claro | Escuro | Papel |
|---|---|---|---|
| `--brota-raiz` | `#0F2A1F` | `#0F2A1F` | Faixa do Jardim, ícone, carregamento |
| `--brota-clorofila` | `#1E7A4F` | `#4CC38A` | Botões principais, abas ativas, seleção |
| `--brota-polen` | `#F2C14E` | `#F2C14E` | **Único destaque**: anel de progresso, data, botão "Começar", hoje no gráfico |
| `--brota-seiva` | `#CDEBD6` | `#1D3D2C` | Fundos suaves (prévia do formulário) |
| `--brota-nevoa` | `#F1F5F0` | `#0B1611` | Fundo do app |
| `--brota-superficie` | `#FFFFFF` | `#13221A` | Cartões e painéis |
| `--brota-linha` | `#DDE6DE` | `#24392D` | Bordas |
| `--brota-texto` | `#12241B` | `#E4EFE7` | Texto principal |
| `--brota-texto-suave` | `#56695E` | `#98AD9F` | Rótulos, legendas |
| `--brota-sede` | `#C9952A` | `#C9952A` | Selo "com sede" |
| `--brota-perigo` | `#C8463D` | `#F0786E` | Apagar, dia perdido |

**Regras de uso**
- O pólen é **raro** de propósito. Se tudo for amarelo, nada se destaca.
- Os neutros puxam para o verde (névoa, linha, texto suave), nunca cinza puro.
- Componentes usam **só tokens**. Assim o tema escuro funciona sem CSS extra.

### Cores dos vasos

Escolhidas pelo usuário para diferenciar hábitos. Cada uma tem um tom claro (borda do vaso) e um escuro (corpo).

| Nome | Base | Escura |
|---|---|---|
| Clorofila | `#2E9E62` | `#1E7A4F` |
| Pólen | `#F2C14E` | `#C9952A` |
| Amora | `#D04B83` | `#A1305F` |
| Lago | `#3C93D6` | `#22689F` |
| Argila | `#E07A5F` | `#B5553C` |
| Lavanda | `#8E78DB` | `#6550B0` |

---

## Tipografia

<img src="imagens/identidade/tipografia.png" alt="Tipografia" width="100%" />

| Papel | Fonte | Pesos | Onde |
|---|---|---|---|
| Títulos e números | **Bricolage Grotesque** | 600, 700, 800 | Saudação, nomes de hábitos, títulos de seção, números grandes |
| Texto e interface | **Figtree** | 400 a 700 | Todo o resto |

As fontes estão **embutidas no app** via Fontsource (funcionam offline, inclusive no Android).

Escala usada: saudação ~34 px/800 · título de seção 18 px/700 · nome no cartão 17 px/700 · texto 15 px/400 · rótulo 11 px/700 em MAIÚSCULAS com espaçamento de 0,08 em.

Números que se alinham (sequências, contagens, gráfico) usam `font-variant-numeric: tabular-nums`.

---

## Ilustração: as plantas

<img src="imagens/identidade/estagios-crescimento.png" alt="Estágios de crescimento" width="100%" />

Desenhadas em SVG no componente [`Planta`](../src/componentes/Planta/Planta.tsx), não são imagens: mudam de cor e forma em tempo real.

- **Vaso** na cor do hábito, com um reflexo branco a 35 %.
- **Folhas** em dois verdes (`#4CC38A` / `#2A8A55`).
- **Com sede**: folhas amarelo-oliva (`#C9B85A` / `#A3923C`) e a planta inclina 7°.
- **Florida**: flores com pétalas na cor do vaso e miolo de pólen.
- **Movimento**: balanço suave de ±2° nas telas de destaque (desligado se o sistema pedir menos movimento).

---

## Interface

| Elemento | Decisão |
|---|---|
| Faixa do Jardim | Fundo raiz com brilho verde no canto, cantos inferiores arredondados (28 px). É o único bloco escuro grande do app |
| Cartões | Fundo superfície, borda de 1 px, raio 18 px, **sem sombra** |
| Botão Regar | Círculo de 58 px. Tracejado = pendente, cheio = feito, cinza = folga. O estado aparece na **forma**, não só na cor |
| Ícones | Ionicons, versão *outline* |
| Movimento | Gota caindo ao regar, anel enchendo, vasos brotando na abertura. Tudo respeita `prefers-reduced-motion` |
| Acessibilidade | Botões com `aria-label` descritivo, `aria-pressed` no Regar, foco visível em pólen |

<p align="center">
  <img src="imagens/capturas/02-jardim.png" width="220" />
  &nbsp;&nbsp;
  <img src="imagens/capturas/09-jardim-escuro.png" width="220" />
  <br/><sub>Mesmo layout nos temas claro e escuro</sub>
</p>
