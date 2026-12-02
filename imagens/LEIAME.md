# Imagens do app

Tudo aqui é servido junto com o app (vai para `dist/imagens/`). Cada pasta tem um único propósito.

| Pasta | Propósito | Arquivos | Como atualizar |
|---|---|---|---|
| `marca/` | Logotipo do Brota | `logo-simbolo.svg` (**fonte original**), `logo-horizontal.png` (fundo claro), `logo-horizontal-claro.png` (fundo escuro) | Edite o SVG e rode `npm run imagens` |
| `icones-app/` | Ícones que o sistema mostra (aba do navegador, tela inicial, PWA) | `favicon.svg`, `icone-180.png` (iPhone), `icone-192.png` e `icone-512.png` (PWA), `icone-maskable-512.png` (Android, com margem) | `npm run imagens` |
| `ilustracoes/` | Ilustrações de conteúdo | `estagios-crescimento.png` (os 6 estágios da planta) | `npm run build && npm run capturas` |

Regras:
- Não edite PNG à mão: eles são gerados a partir do SVG e dos modelos em `ferramentas/`.
- Imagem nova do app? Crie uma subpasta com nome do **propósito** (ex.: `fundos/`, `conquistas/`) e registre-a nesta tabela.
- Imagens da documentação ficam em `docs/imagens/`, não aqui.
- As plantas do app **não** são imagens: são desenhadas em SVG pelo componente `src/componentes/Planta`.
