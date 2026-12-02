/**
 * TELA 6: Ajustes (aba).
 * Nome, tema, dados (exemplo, backup, apagar), ciclo de crescimento e sobre.
 */
import {
  IonContent,
  IonHeader,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonListHeader,
  IonPage,
  IonTitle,
  IonToggle,
  IonToolbar,
  useIonAlert,
  useIonRouter,
  useIonToast,
} from '@ionic/react';
import { bookOutline, copyOutline, flowerOutline, logoGithub, moonOutline, trashOutline } from 'ionicons/icons';
import CampoTexto from '../../componentes/CampoTexto/CampoTexto';
import MarcaBrota from '../../componentes/MarcaBrota/MarcaBrota';
import Planta from '../../componentes/Planta/Planta';
import { ESTAGIOS } from '../../constantes/estagios';
import { useJardim } from '../../hooks/useJardim';
import './Ajustes.css';

const VERSAO = '1.0.0';
const REPOSITORIO = 'https://github.com/lucasgabrielno/trabalho-terca-feira';

export default function Ajustes() {
  const { perfil, habitos, atualizarPerfil, carregarExemplo, apagarDados } = useJardim();
  const [mostrarAlerta] = useIonAlert();
  const [mostrarToast] = useIonToast();
  const roteador = useIonRouter();

  function avisar(mensagem: string) {
    mostrarToast({ message: mensagem, duration: 2000, position: 'top', color: 'tertiary' });
  }

  function confirmarExemplo() {
    mostrarAlerta({
      header: 'Carregar jardim de exemplo?',
      message:
        habitos.length > 0
          ? `Suas ${habitos.length} plantas atuais serão substituídas por 5 plantas de exemplo.`
          : 'Vamos plantar 5 hábitos de exemplo com histórico de regas.',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Carregar',
          handler: () => {
            carregarExemplo();
            avisar('Jardim de exemplo carregado.');
          },
        },
      ],
    });
  }

  async function copiarBackup() {
    const conteudo = JSON.stringify({ app: 'brota', versao: VERSAO, exportadoEm: new Date().toISOString(), perfil, habitos }, null, 2);
    try {
      await navigator.clipboard.writeText(conteudo);
      avisar('Backup copiado. Cole em um lugar seguro.');
    } catch {
      avisar('Não foi possível copiar neste aparelho.');
    }
  }

  function confirmarApagar() {
    mostrarAlerta({
      header: 'Apagar todos os dados?',
      message: 'Todas as plantas, regas e o seu nome serão apagados deste aparelho. Isso não pode ser desfeito.',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Apagar tudo',
          role: 'destructive',
          handler: () => {
            void apagarDados().then(() => roteador.push('/boas-vindas', 'root', 'replace'));
          },
        },
      ],
    });
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Ajustes</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Ajustes</IonTitle>
          </IonToolbar>
        </IonHeader>

        <div className="ajustes">
          <IonList inset>
            <IonListHeader>
              <IonLabel>Perfil</IonLabel>
            </IonListHeader>
            <IonItem>
              <CampoTexto
                id="ajustes-nome"
                rotulo="Seu nome"
                placeholder="Como podemos te chamar?"
                maximo={24}
                valor={perfil.nome}
                aoMudar={(nome) => atualizarPerfil({ nome })}
              />
            </IonItem>
            <IonItem>
              <IonIcon icon={moonOutline} slot="start" aria-hidden="true" />
              <IonToggle
                checked={perfil.tema === 'escuro'}
                onIonChange={(e) => atualizarPerfil({ tema: e.detail.checked ? 'escuro' : 'claro' })}
              >
                Tema escuro
              </IonToggle>
            </IonItem>
          </IonList>

          <IonList inset>
            <IonListHeader>
              <IonLabel>Seus dados</IonLabel>
            </IonListHeader>
            <IonItem button detail={false} onClick={confirmarExemplo}>
              <IonIcon icon={flowerOutline} slot="start" aria-hidden="true" />
              <IonLabel>
                Carregar jardim de exemplo
                <p>5 plantas com histórico, para conhecer o app</p>
              </IonLabel>
            </IonItem>
            <IonItem button detail={false} onClick={copiarBackup}>
              <IonIcon icon={copyOutline} slot="start" aria-hidden="true" />
              <IonLabel>
                Copiar backup
                <p>Seus dados em JSON, para guardar</p>
              </IonLabel>
            </IonItem>
            <IonItem button detail={false} onClick={confirmarApagar}>
              <IonIcon icon={trashOutline} slot="start" color="danger" aria-hidden="true" />
              <IonLabel color="danger">Apagar todos os dados</IonLabel>
            </IonItem>
          </IonList>

          <section className="ajustes__ciclo">
            <h2 className="secao__titulo">Ciclo de crescimento</h2>
            <p className="texto-ajuda">
              A planta cresce a cada rega e nunca perde o tamanho. Se você faltar em um dia programado, ela fica com sede até a próxima rega.
            </p>
            <ol className="ciclo">
              {ESTAGIOS.map((e) => (
                <li key={e.chave}>
                  <Planta estagio={e.chave} cor="clorofila" tamanho={44} />
                  <strong>{e.nome}</strong>
                  <span>{e.minimoRegas === 0 ? 'início' : `${e.minimoRegas}+ regas`}</span>
                </li>
              ))}
            </ol>
          </section>

          <IonList inset>
            <IonListHeader>
              <IonLabel>Sobre</IonLabel>
            </IonListHeader>
            <IonItem href="./guia/index.html" target="_blank" detail>
              <IonIcon icon={bookOutline} slot="start" aria-hidden="true" />
              <IonLabel>Guia de uso</IonLabel>
            </IonItem>
            <IonItem href={REPOSITORIO} target="_blank" detail>
              <IonIcon icon={logoGithub} slot="start" aria-hidden="true" />
              <IonLabel>Código-fonte</IonLabel>
            </IonItem>
          </IonList>

          <footer className="ajustes__rodape">
            <MarcaBrota tamanho={28} />
            <span>Versão {VERSAO} · seus dados ficam só neste aparelho</span>
          </footer>
        </div>
      </IonContent>
    </IonPage>
  );
}
