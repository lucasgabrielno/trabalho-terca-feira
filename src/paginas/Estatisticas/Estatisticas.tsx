/**
 * TELA 5: Estatísticas (aba).
 * Números gerais, gráfico da semana, ranking de sequências e jardim por estágio.
 */
import { IonButton, IonContent, IonHeader, IonPage, IonTitle, IonToolbar, useIonRouter } from '@ionic/react';
import { flame, leafOutline, pieChartOutline, waterOutline } from 'ionicons/icons';
import { useMemo } from 'react';
import BlocoEstatistica from '../../componentes/BlocoEstatistica/BlocoEstatistica';
import EstadoVazio from '../../componentes/EstadoVazio/EstadoVazio';
import GraficoSemana from '../../componentes/GraficoSemana/GraficoSemana';
import Planta from '../../componentes/Planta/Planta';
import { ESTAGIOS } from '../../constantes/estagios';
import { useJardim } from '../../hooks/useJardim';
import { estagioPorRegas, resumoPorDia, sequenciaAtual, taxaDeConclusao } from '../../utilitarios/crescimento';
import './Estatisticas.css';

export default function Estatisticas() {
  const { habitos } = useJardim();
  const roteador = useIonRouter();

  const dados = useMemo(() => {
    const hoje = new Date();
    const resumo = resumoPorDia(habitos, 7, hoje);
    const ranking = habitos
      .map((h) => ({ habito: h, sequencia: sequenciaAtual(h, hoje), estagio: estagioPorRegas(h.regas.length) }))
      .sort((a, b) => b.sequencia - a.sequencia || b.habito.regas.length - a.habito.regas.length);
    const porEstagio = ESTAGIOS.map((e) => ({ estagio: e, quantidade: ranking.filter((r) => r.estagio.chave === e.chave).length }));
    return {
      resumo,
      taxa: taxaDeConclusao(resumo),
      totalRegas: habitos.reduce((s, h) => s + h.regas.length, 0),
      maiorSequencia: ranking[0]?.sequencia ?? 0,
      ranking,
      porEstagio,
    };
  }, [habitos]);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Estatísticas</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Estatísticas</IonTitle>
          </IonToolbar>
        </IonHeader>

        <div className="pagina">
          {habitos.length === 0 ? (
            <EstadoVazio titulo="Sem números por enquanto" texto="Plante e regue seus hábitos para ver como o jardim evolui.">
              <IonButton expand="block" routerLink="/plantar">
                Plantar hábito
              </IonButton>
            </EstadoVazio>
          ) : (
            <>
              <div className="grade-2">
                <BlocoEstatistica rotulo="Conclusão 7 dias" valor={dados.taxa} unidade="%" icone={pieChartOutline} />
                <BlocoEstatistica rotulo="Regas no total" valor={dados.totalRegas} icone={waterOutline} />
                <BlocoEstatistica rotulo="Maior sequência" valor={dados.maiorSequencia} unidade="dias" icone={flame} />
                <BlocoEstatistica rotulo="Plantas" valor={habitos.length} icone={leafOutline} />
              </div>

              <section className="secao">
                <h2 className="secao__titulo">
                  Últimos 7 dias <small>regadas / programadas</small>
                </h2>
                <div className="painel">
                  <GraficoSemana resumo={dados.resumo} />
                </div>
              </section>

              <section className="secao">
                <h2 className="secao__titulo">Ranking de sequências</h2>
                <ol className="ranking painel">
                  {dados.ranking.map(({ habito, sequencia, estagio }, i) => (
                    <li key={habito.id}>
                      <button type="button" onClick={() => roteador.push(`/habito/${habito.id}`)}>
                        <span className="ranking__posicao">{i + 1}</span>
                        <Planta estagio={estagio.chave} cor={habito.cor} tamanho={30} />
                        <span className="ranking__nome">{habito.nome}</span>
                        <span className="ranking__valor">
                          {sequencia}
                          <small> {sequencia === 1 ? 'dia' : 'dias'}</small>
                        </span>
                      </button>
                    </li>
                  ))}
                </ol>
              </section>

              <section className="secao">
                <h2 className="secao__titulo">Seu jardim por estágio</h2>
                <div className="por-estagio painel">
                  {dados.porEstagio.map(({ estagio, quantidade }) => (
                    <div key={estagio.chave} className={`por-estagio__item ${quantidade === 0 ? 'vazio' : ''}`}>
                      <Planta estagio={estagio.chave} cor="clorofila" tamanho={40} />
                      <strong>{quantidade}</strong>
                      <span>{estagio.nome}</span>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}
        </div>
      </IonContent>
    </IonPage>
  );
}
