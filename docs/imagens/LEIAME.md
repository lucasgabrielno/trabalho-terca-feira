# Imagens da documentação

Usadas pelos arquivos `.md` de `docs/`, pelo `README.md` e pelo guia visual `docs/index.html`. Cada pasta tem um único propósito.

| Pasta | Propósito | Arquivos | Gerado por |
|---|---|---|---|
| `capturas/` | Telas reais do app (390×844, jardim de exemplo) | `01-boas-vindas` … `10-jardim-vazio` | `npm run build && npm run capturas` |
| `diagramas/` | Fluxogramas | `fluxo-navegacao`, `fluxo-rega`, `arquitetura`, `ciclo-dados` | `npm run imagens` (fontes em `ferramentas/modelos/diagramas/*.mmd`) |
| `identidade/` | Marca e estilo | `banner` (topo do README), `paleta`, `tipografia`, `estagios-crescimento` | `npm run imagens` e `npm run capturas` |

As capturas são numeradas na ordem em que aparecem no guia do usuário.
