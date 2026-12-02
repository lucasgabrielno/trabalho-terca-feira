/**
 * TELA 1: Boas-vindas.
 * Aparece só na primeira vez. Pede o nome e explica a ideia do app.
 */
import { IonButton, IonContent, IonPage, useIonRouter } from '@ionic/react';
import { useState } from 'react';
import CampoTexto from '../../componentes/CampoTexto/CampoTexto';
import MarcaBrota from '../../componentes/MarcaBrota/MarcaBrota';
import Planta from '../../componentes/Planta/Planta';
import { useJardim } from '../../hooks/useJardim';
import type { EstagioPlanta } from '../../tipos/habito';
import './BoasVindas.css';

const VITRINE: EstagioPlanta[] = ['semente', 'broto', 'muda', 'arbusto', 'florida'];

const PASSOS = [
  { titulo: 'Plante', texto: 'Cada hábito vira um vaso. Escolha os dias da semana em que ele deve acontecer.' },
  { titulo: 'Regue', texto: 'Cumpriu o hábito hoje? Toque em regar. Nos outros dias a planta descansa.' },
  { titulo: 'Colha', texto: 'A cada rega a planta cresce, de semente até florir com 50 regas.' },
];

export default function BoasVindas() {
  const { atualizarPerfil, carregarExemplo, perfil } = useJardim();
  const roteador = useIonRouter();
  const [nome, setNome] = useState(perfil.nome);

  function comecar(comExemplo: boolean) {
    if (comExemplo) carregarExemplo();
    atualizarPerfil({ nome: nome.trim(), boasVindasConcluidas: true });
    roteador.push('/abas/jardim', 'root', 'replace');
  }

  return (
    <IonPage>
      <IonContent className="boas-vindas" fullscreen>
        <div className="boas-vindas__conteudo">
          <MarcaBrota tamanho={40} variante="claro" />

          <h1 className="boas-vindas__titulo">
            Seus hábitos, <em>crescendo</em> como plantas.
          </h1>

          <div className="boas-vindas__vitrine" aria-hidden="true">
            {VITRINE.map((estagio, i) => (
              <div key={estagio} className="boas-vindas__vaso" style={{ animationDelay: `${i * 90}ms` }}>
                <Planta estagio={estagio} cor={(['argila', 'polen', 'lago', 'lavanda', 'amora'] as const)[i]} tamanho={58} />
              </div>
            ))}
          </div>

          <ol className="boas-vindas__passos">
            {PASSOS.map((passo) => (
              <li key={passo.titulo}>
                <strong>{passo.titulo}</strong>
                <span>{passo.texto}</span>
              </li>
            ))}
          </ol>

          <form
            className="boas-vindas__formulario"
            onSubmit={(e) => {
              e.preventDefault();
              comecar(false);
            }}
          >
            <label htmlFor="campo-nome" className="boas-vindas__rotulo">
              Como podemos te chamar?
            </label>
            <CampoTexto
              id="campo-nome"
              className="campo boas-vindas__campo"
              placeholder="Seu primeiro nome"
              maximo={24}
              valor={nome}
              aoMudar={setNome}
            />
            <IonButton type="submit" expand="block" color="secondary" size="large">
              Começar meu jardim
            </IonButton>
            <IonButton type="button" expand="block" fill="clear" className="boas-vindas__exemplo" onClick={() => comecar(true)}>
              Explorar com um jardim de exemplo
            </IonButton>
          </form>
        </div>
      </IonContent>
    </IonPage>
  );
}
