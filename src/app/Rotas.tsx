/**
 * MAPA DE ROTAS DO APP (ver docs/ARQUITETURA.md para o fluxograma)
 *
 *  /                    -> redireciona para /boas-vindas ou /abas/jardim
 *  /boas-vindas         -> primeira abertura
 *  /abas/jardim         -> lista do dia (aba)
 *  /abas/estatisticas   -> números e gráficos (aba)
 *  /abas/ajustes        -> preferências (aba)
 *  /plantar             -> formulário de criação
 *  /habito/:id          -> detalhe da planta
 *  /editar/:id          -> formulário de edição
 *
 * Usamos o roteador com hash (#/rota) para funcionar no GitHub Pages
 * e no Android sem configuração de servidor.
 */
import { IonRouterOutlet } from '@ionic/react';
import { IonReactHashRouter } from '@ionic/react-router';
import { Redirect, Route } from 'react-router-dom';
import { useJardim } from '../hooks/useJardim';
import BoasVindas from '../paginas/BoasVindas/BoasVindas';
import DetalheHabito from '../paginas/DetalheHabito/DetalheHabito';
import FormularioHabito from '../paginas/FormularioHabito/FormularioHabito';
import Abas from './Abas';

export default function Rotas() {
  const { perfil } = useJardim();

  return (
    <IonReactHashRouter>
      <IonRouterOutlet>
        <Route exact path="/boas-vindas" component={BoasVindas} />
        <Route exact path="/plantar" component={FormularioHabito} />
        <Route exact path="/editar/:id" component={FormularioHabito} />
        <Route exact path="/habito/:id" component={DetalheHabito} />
        <Route path="/abas" render={() => <Abas />} />
        <Route exact path="/">
          <Redirect to={perfil.boasVindasConcluidas ? '/abas/jardim' : '/boas-vindas'} />
        </Route>
      </IonRouterOutlet>
    </IonReactHashRouter>
  );
}
