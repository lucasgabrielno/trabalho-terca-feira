<p align="center"><img src="../public/imagens/marca/logo-horizontal.png" alt="Brota" height="64" /></p>

# Desenvolvimento

Como rodar, testar, gerar o Android e publicar o Brota. E como acrescentar uma tela nova seguindo o padrão do projeto.

**Sumário**
1. [Preparar a máquina](#1-preparar-a-máquina)
2. [Rodar no navegador](#2-rodar-no-navegador)
3. [Testar](#3-testar)
4. [Android](#android)
5. [Publicação (GitHub Pages)](#5-publicação-github-pages)
6. [Imagens e capturas](#6-imagens-e-capturas)
7. [Receita: criar uma tela nova](#7-receita-criar-uma-tela-nova)
8. [Problemas comuns](#8-problemas-comuns)

---

## 1. Preparar a máquina

| Ferramenta | Versão | Para quê |
|---|---|---|
| Node.js | 20.19 ou mais nova (testado com 24) | Tudo |
| Google Chrome ou Microsoft Edge | qualquer recente | `npm run testar`, `capturas`, `imagens` |
| Android Studio | opcional | Gerar o APK |

```bash
git clone https://github.com/lucasgabrielno/trabalho-terca-feira.git
cd trabalho-terca-feira
npm install
```

---

## 2. Rodar no navegador

```bash
npm run dev
```

Abra `http://localhost:5173`. Use o modo de dispositivo do navegador (F12 › ícone de celular) para ver como no telefone. Alterações no código aparecem na hora.

Para conferir a versão final:

```bash
npm run build      # tsc + vite build + copia o guia para dist/guia
npm run preview    # serve dist/ em http://localhost:4173
```

---

## 3. Testar

```bash
npm run build
npm run testar
```

O script [ferramentas/testar-fluxos.mjs](../ferramentas/testar-fluxos.mjs) abre o app no Chrome em tamanho de celular e faz o que um usuário faria, conferindo 29 pontos:

| Fluxo | O que confere |
|---|---|
| Primeira abertura | Cai nas boas-vindas; "Começar" leva ao Jardim vazio |
| Plantar | Validação do nome; hábito aparece na lista |
| Regar | Grava no Preferences; botão muda de estado; tocar de novo desfaz |
| Persistência | Depois de recarregar, nome, hábito e rega continuam lá |
| Detalhe e edição | Estágio correto; edição salva e preserva as regas |
| Arrancar | Remove do armazenamento e volta ao Jardim |
| Abas, exemplo, tema | Jardim de exemplo com 5 plantas; tema escuro persiste |
| Apagar tudo | Volta às boas-vindas sem hábitos |
| Console | Nenhum erro de JavaScript |

Se o Chrome estiver em outro lugar, informe o caminho: `CHROME_PATH="C:/caminho/chrome.exe" npm run testar`.

---

## Android

O projeto nativo já está em `android/`, com ícones e splash da marca.

```bash
npm run android
```

Isso faz `build`, copia o `dist/` para o Android (`cap sync`) e abre o Android Studio. Lá:

1. Espere o Gradle sincronizar.
2. Conecte um celular com **depuração USB** ligada (ou crie um emulador).
3. Clique em **Run ▶**.

Para gerar o APK: **Build › Build Bundle(s) / APK(s) › Build APK(s)**. O arquivo fica em `android/app/build/outputs/apk/debug/`.

Sempre que mudar o código web, rode `npm run sincronizar` (ou `npm run android`) para o Android receber a versão nova.

| Configuração | Onde |
|---|---|
| Nome do app e id (`br.com.brota.app`) | [capacitor.config.ts](../capacitor.config.ts) e `android/app/src/main/res/values/strings.xml` |
| Cor de fundo do ícone adaptativo | `android/app/src/main/res/values/ic_launcher_background.xml` |
| Ícones e splash | gerados por `npm run imagens` |

---

## 5. Publicação (GitHub Pages)

Cada `git push` na branch `main` dispara o workflow [.github/workflows/publicar.yml](../.github/workflows/publicar.yml), que:

1. instala as dependências (`npm ci`);
2. roda `npm run build`;
3. publica `dist/` na branch `gh-pages`.

O GitHub Pages serve essa branch em:

- **App:** https://lucasgabrielno.github.io/trabalho-terca-feira/
- **Guia visual:** https://lucasgabrielno.github.io/trabalho-terca-feira/guia/

Acompanhe em **GitHub › Actions**. Se precisar configurar de novo: **Settings › Pages › Source: Deploy from a branch › `gh-pages` / root**.

O `vite.config.ts` usa `base: './'` (caminhos relativos), por isso o mesmo build funciona na subpasta do Pages e no Android.

---

## 6. Imagens e capturas

| Comando | Gera | A partir de |
|---|---|---|
| `npm run imagens` | Ícones (PWA e Android), splash, logos, paleta, tipografia, fluxogramas | `public/imagens/marca/logo-simbolo.svg`, `ferramentas/modelos/*.html`, `ferramentas/modelos/diagramas/*.mmd` |
| `npm run capturas` | Capturas de todas as telas, ilustração dos estágios e banner do README | O app compilado em `dist/` com o jardim de exemplo |

**Para mudar um fluxograma:** edite o `.mmd` em `ferramentas/modelos/diagramas/` (sintaxe [Mermaid](https://mermaid.js.org/)) e rode `npm run imagens`.

**Depois de mudar o visual do app:** `npm run build && npm run capturas` atualiza todas as imagens da documentação.

---

## 7. Receita: criar uma tela nova

Exemplo: uma tela "Conquistas".

1. **Crie a pasta** `src/paginas/Conquistas/` com `Conquistas.tsx` e `Conquistas.css`.
2. **Escreva a página** usando o esqueleto do Ionic e as classes do tema:

   ```tsx
   import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
   import { useJardim } from '../../hooks/useJardim';
   import './Conquistas.css';

   export default function Conquistas() {
     const { habitos } = useJardim();
     return (
       <IonPage>
         <IonHeader><IonToolbar><IonTitle>Conquistas</IonTitle></IonToolbar></IonHeader>
         <IonContent>
           <div className="pagina">
             <section className="secao">
               <h2 className="secao__titulo">Você tem {habitos.length} plantas</h2>
             </section>
           </div>
         </IonContent>
       </IonPage>
     );
   }
   ```

3. **Registre a rota** em [src/app/Rotas.tsx](../src/app/Rotas.tsx) (tela empilhada) ou em [src/app/Abas.tsx](../src/app/Abas.tsx) (nova aba, com `IonTabButton`).
4. **Regra de negócio?** Crie a função pura em `src/utilitarios/` e chame-a dentro de um `useMemo` na página.
5. **Precisa salvar algo novo?** Adicione a chave em `src/constantes/armazenamento.ts`, as funções em `src/servicos/habitosServico.ts`, a ação no redutor e um `useEffect` de salvamento no `JardimContexto`.
6. **Cores:** use só `var(--brota-…)`.
7. Rode `npm run build && npm run testar`, depois `npm run capturas` e documente a tela no [GUIA_DO_USUARIO.md](GUIA_DO_USUARIO.md).

---

## 8. Problemas comuns

| Sintoma | Causa provável | Solução |
|---|---|---|
| `Chrome/Edge não encontrado` nos scripts | Navegador em pasta diferente | Defina `CHROME_PATH` |
| Tela branca no Android | `dist/` desatualizado | `npm run sincronizar` |
| Mudei o CSS e nada mudou no app publicado | O workflow ainda está rodando | Veja a aba Actions, aguarde 1 a 2 minutos e recarregue com Ctrl+F5 |
| Quero zerar os dados durante o desenvolvimento | Dados no `localStorage` | Ajustes › Apagar todos os dados, ou F12 › Application › Local Storage |
| Letras somem ao digitar rápido num campo | `IonInput` com `value` controlado | Use o componente `CampoTexto` (motivo explicado no próprio arquivo) |
