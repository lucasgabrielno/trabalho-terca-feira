/**
 * TELA 4: Detalhe da planta (rota /habito/:id).
 * Estágio, progresso para o próximo estágio, números e calendário de regas.
 */
import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonPage,
  IonTitle,
  IonToolbar,
  useIonAlert,
  useIonRouter,
} from '@ionic/react';
import { checkmarkCircle, createOutline, flame, moonOutline, ribbonOutline, trashOutline, waterOutline } from 'ionicons/icons';
import { useRef } from 'react';
import { useParams } from 'react-router-dom';
import BlocoEstatistica from '../../componentes/BlocoEstatistica/BlocoEstatistica';
import CalendarioRegas from '../../componentes/CalendarioRegas/CalendarioRegas';
import EstadoVazio from '../../componentes/EstadoVazio/EstadoVazio';
import Planta from '../../componentes/Planta/Planta';
import { obterCor } from '../../constantes/cores';
import { DIAS_SEMANA_NOME } from '../../constantes/estagios';
import { useInfoPlanta } from '../../hooks/useInfoPlanta';
import { useJardim } from '../../hooks/useJardim';
import type { Habito } from '../../tipos/habito';
import { deISO, formatarDataCurta } from '../../utilitarios/datas';
import './DetalheHabito.css';

function descreverDias(dias: Habito['dias']): string {
  if (dias.length === 7) return 'Todos os dias';
  if (dias.length === 5 && [1, 2, 3, 4, 5].every((d) => dias.includes(d as Habito['dias'][number]))) return 'Dias úteis';
  if (dias.length === 2 && dias.includes(0) && dias.includes(6)) return 'Fim de semana';
  return dias.map((d) => DIAS_SEMANA_NOME[d].slice(0, 3).toLowerCase()).join(', ');
}

function ConteudoDetalhe({ habito }: { habito: Habito }) {
  const { regarHoje, removerHabito } = useJardim();
  const roteador = useIonRouter();
  const [mostrarAlerta] = useIonAlert();
  const info = useInfoPlanta(habito);
  const cor = obterCor(habito.cor);
  const { atual, proximo, faltam, fracao } = info.progresso;

  function confirmarRemocao() {
    mostrarAlerta({
      header: 'Arrancar esta planta?',
      message: `"${habito.nome}" e todo o histórico de regas serão apagados. Isso não pode ser desfeito.`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Arrancar',
          role: 'destructive',
          handler: () => {
            // Sai da página empilhada primeiro; a tela de baixo (Jardim ou
            // Estatísticas) volta com a animação normal de "voltar".
            if (roteador.canGoBack()) roteador.goBack();
            else roteador.push('/abas/jardim', 'root', 'replace');
            removerHabito(habito.id);
          },
        },
      ],
    });
  }

  return (
    <IonContent>
      <div className="detalhe" style={{ ['--cor-habito' as string]: cor.base }}>
        <section className="detalhe__palco">
          <Planta estagio={atual.chave} cor={habito.cor} tamanho={170} comSede={info.comSede} animada />
          <span className="detalhe__estagio">
            {atual.nome}
            {info.comSede && <em> · com sede</em>}
          </span>
          <h1 className="detalhe__nome">{habito.nome}</h1>
          {habito.motivo && <p className="detalhe__motivo">“{habito.motivo}”</p>}
        </section>

        <div className="pagina">
          <div className="detalhe__progresso painel">
            <div className="detalhe__progresso-texto">
              <strong>{atual.descricao}</strong>
              <span>
                {proximo
                  ? `Faltam ${faltam} ${faltam === 1 ? 'rega' : 'regas'} para virar ${proximo.nome.toLowerCase()}.`
                  : 'Estágio máximo alcançado.'}
              </span>
            </div>
            <div
              className="detalhe__barra"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(fracao * 100)}
              aria-label="Progresso até o próximo estágio"
            >
              <div style={{ width: `${fracao * 100}%` }} />
            </div>
          </div>

          {info.programadoHoje ? (
            <IonButton
              expand="block"
              size="large"
              color={info.regadoHoje ? 'tertiary' : 'primary'}
              onClick={() => regarHoje(habito.id)}
              aria-pressed={info.regadoHoje}
            >
              <IonIcon slot="start" icon={info.regadoHoje ? checkmarkCircle : waterOutline} />
              {info.regadoHoje ? 'Regado hoje · toque para desfazer' : 'Regar hoje'}
            </IonButton>
          ) : (
            <div className="detalhe__folga">
              <IonIcon icon={moonOutline} aria-hidden="true" />
              Hoje é dia de folga para esta planta.
            </div>
          )}

          <div className="detalhe__numeros">
            <BlocoEstatistica rotulo="Sequência" valor={info.sequencia} unidade={info.sequencia === 1 ? 'dia' : 'dias'} icone={flame} />
            <BlocoEstatistica rotulo="Recorde" valor={info.melhor} unidade={info.melhor === 1 ? 'dia' : 'dias'} icone={ribbonOutline} />
            <BlocoEstatistica rotulo="Regas" valor={info.totalRegas} icone={waterOutline} />
          </div>

          <section className="secao">
            <h2 className="secao__titulo">
              Últimas semanas <small>{descreverDias(habito.dias)}</small>
            </h2>
            <div className="painel">
              <CalendarioRegas habito={habito} />
            </div>
            <p className="texto-ajuda">Plantado em {formatarDataCurta(deISO(habito.criadoEm))}.</p>
          </section>

          <div className="detalhe__acoes">
            <IonButton fill="outline" expand="block" routerLink={`/editar/${habito.id}`}>
              <IonIcon slot="start" icon={createOutline} />
              Editar
            </IonButton>
            <IonButton fill="clear" color="danger" expand="block" onClick={confirmarRemocao}>
              <IonIcon slot="start" icon={trashOutline} />
              Arrancar planta
            </IonButton>
          </div>
        </div>
      </div>
    </IonContent>
  );
}

export default function DetalheHabito() {
  const { id } = useParams<{ id: string }>();
  const { habitos } = useJardim();
  const habito = habitos.find((h) => h.id === id);

  // Mantém o último hábito visível durante a animação de saída após remover.
  const ultimo = useRef<Habito | undefined>(habito);
  if (habito) ultimo.current = habito;
  const exibido = habito ?? ultimo.current;

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar className="detalhe__barra-topo">
          <IonButtons slot="start">
            <IonBackButton defaultHref="/abas/jardim" text="Jardim" />
          </IonButtons>
          <IonTitle>Planta</IonTitle>
          {habito && (
            <IonButtons slot="end">
              <IonButton routerLink={`/editar/${habito.id}`} aria-label="Editar hábito">
                <IonIcon slot="icon-only" icon={createOutline} />
              </IonButton>
            </IonButtons>
          )}
        </IonToolbar>
      </IonHeader>
      {exibido ? (
        <ConteudoDetalhe habito={exibido} />
      ) : (
        <IonContent>
          <div className="pagina">
            <EstadoVazio titulo="Planta não encontrada" texto="Ela pode ter sido removida do jardim.">
              <IonButton routerLink="/abas/jardim" routerDirection="back">
                Voltar ao jardim
              </IonButton>
            </EstadoVazio>
          </div>
        </IonContent>
      )}
    </IonPage>
  );
}
