/**
 * Componente raiz: provê o estado global e só mostra as rotas depois que os
 * dados salvos no aparelho terminam de carregar.
 */
import { IonApp, setupIonicReact } from '@ionic/react';
import { SimboloBrota } from '../componentes/MarcaBrota/MarcaBrota';
import { JardimProvedor } from '../contexto/JardimContexto';
import { useJardim } from '../hooks/useJardim';
import Rotas from './Rotas';
import './App.css';

setupIonicReact({ mode: 'ios' });

function Conteudo() {
  const { carregado } = useJardim();

  if (!carregado) {
    return (
      <div className="carregando" role="status" aria-label="Carregando o jardim">
        <SimboloBrota tamanho={72} />
      </div>
    );
  }
  return <Rotas />;
}

export default function App() {
  return (
    <IonApp>
      <JardimProvedor>
        <Conteudo />
      </JardimProvedor>
    </IonApp>
  );
}
