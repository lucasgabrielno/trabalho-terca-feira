/**
 * Navegação por abas (barra inferior): Jardim, Estatísticas e Ajustes.
 */
import { IonIcon, IonLabel, IonRouterOutlet, IonTabBar, IonTabButton, IonTabs } from '@ionic/react';
import { barChartOutline, leafOutline, settingsOutline } from 'ionicons/icons';
import { Redirect, Route } from 'react-router-dom';
import Ajustes from '../paginas/Ajustes/Ajustes';
import Estatisticas from '../paginas/Estatisticas/Estatisticas';
import Jardim from '../paginas/Jardim/Jardim';

export default function Abas() {
  return (
    <IonTabs>
      <IonRouterOutlet>
        <Route exact path="/abas/jardim" component={Jardim} />
        <Route exact path="/abas/estatisticas" component={Estatisticas} />
        <Route exact path="/abas/ajustes" component={Ajustes} />
        <Route exact path="/abas">
          <Redirect to="/abas/jardim" />
        </Route>
      </IonRouterOutlet>

      <IonTabBar slot="bottom">
        <IonTabButton tab="jardim" href="/abas/jardim">
          <IonIcon icon={leafOutline} aria-hidden="true" />
          <IonLabel>Jardim</IonLabel>
        </IonTabButton>
        <IonTabButton tab="estatisticas" href="/abas/estatisticas">
          <IonIcon icon={barChartOutline} aria-hidden="true" />
          <IonLabel>Estatísticas</IonLabel>
        </IonTabButton>
        <IonTabButton tab="ajustes" href="/abas/ajustes">
          <IonIcon icon={settingsOutline} aria-hidden="true" />
          <IonLabel>Ajustes</IonLabel>
        </IonTabButton>
      </IonTabBar>
    </IonTabs>
  );
}
