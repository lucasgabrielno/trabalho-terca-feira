/**
 * Ponto de entrada: importa estilos (Ionic + fontes + tema) e monta o React.
 */
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

/* CSS obrigatório do Ionic */
import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
/* Utilitários do Ionic */
import '@ionic/react/css/padding.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';
/* Paleta escura do Ionic (ativada pela classe .ion-palette-dark) */
import '@ionic/react/css/palettes/dark.class.css';

/* Fontes da marca (embutidas no app, funcionam offline) */
import '@fontsource/figtree/400.css';
import '@fontsource/figtree/500.css';
import '@fontsource/figtree/600.css';
import '@fontsource/figtree/700.css';
import '@fontsource/bricolage-grotesque/600.css';
import '@fontsource/bricolage-grotesque/700.css';
import '@fontsource/bricolage-grotesque/800.css';

/* Tema do Brota (sempre por último para sobrescrever o Ionic) */
import './tema/variaveis.css';
import './tema/global.css';

import App from './app/App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
