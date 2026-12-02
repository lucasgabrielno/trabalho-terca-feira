/**
 * TELA 2: Jardim (aba inicial).
 * Mostra o progresso do dia e a lista de plantas para regar hoje.
 */
import { IonButton, IonContent, IonFab, IonFabButton, IonIcon, IonPage, useIonRouter } from '@ionic/react';
import { add } from 'ionicons/icons';
import { useMemo } from 'react';
import AnelProgresso from '../../componentes/AnelProgresso/AnelProgresso';
import CartaoHabito from '../../componentes/CartaoHabito/CartaoHabito';
import EstadoVazio from '../../componentes/EstadoVazio/EstadoVazio';
import { useJardim } from '../../hooks/useJardim';
import { estaProgramado, foiRegado } from '../../utilitarios/crescimento';
import { formatarDataLonga, saudacao } from '../../utilitarios/datas';
import './Jardim.css';

export default function Jardim() {
  const { habitos, perfil, regarHoje, carregarExemplo } = useJardim();
  const roteador = useIonRouter();

  // Separa as plantas de hoje e as de folga. Recalcula só quando os hábitos mudam.
  const { deHoje, deFolga, feitas } = useMemo(() => {
    const hoje = new Date();
    const deHoje = habitos.filter((h) => estaProgramado(h, hoje));
    const deFolga = habitos.filter((h) => !estaProgramado(h, hoje));
    const feitas = deHoje.filter((h) => foiRegado(h, hoje)).length;
    return { deHoje, deFolga, feitas };
  }, [habitos]);

  const faltam = deHoje.length - feitas;
  const abrir = (id: string) => roteador.push(`/habito/${id}`);

  let mensagem = 'Nenhuma planta para regar hoje. Aproveite a folga.';
  if (deHoje.length > 0 && faltam === 0) mensagem = 'Jardim todo regado hoje. Até amanhã!';
  else if (faltam === 1) mensagem = 'Falta 1 planta para regar hoje.';
  else if (faltam > 1) mensagem = `Faltam ${faltam} plantas para regar hoje.`;

  return (
    <IonPage>
      <IonContent fullscreen>
        <header className="jardim__faixa">
          <div className="jardim__faixa-conteudo">
            <div className="jardim__boas-vindas">
              <span className="jardim__data">{formatarDataLonga()}</span>
              <h1 className="jardim__saudacao">
                {saudacao()}
                {perfil.nome ? `, ${perfil.nome}` : ''}.
              </h1>
              <p className="jardim__mensagem">{habitos.length === 0 ? 'Seu jardim ainda está vazio.' : mensagem}</p>
            </div>
            <AnelProgresso feitas={feitas} total={deHoje.length} tamanho={104} />
          </div>
        </header>

        <div className="pagina jardim__lista">
          {habitos.length === 0 ? (
            <EstadoVazio titulo="Plante seu primeiro hábito" texto="Escolha algo pequeno que você quer fazer com frequência, como ler 10 páginas.">
              <IonButton expand="block" routerLink="/plantar">
                Plantar hábito
              </IonButton>
              <IonButton expand="block" fill="clear" onClick={carregarExemplo}>
                Ver um jardim de exemplo
              </IonButton>
            </EstadoVazio>
          ) : (
            <>
              <section className="secao">
                <h2 className="secao__titulo">
                  Para regar hoje <small>{deHoje.length} {deHoje.length === 1 ? 'planta' : 'plantas'}</small>
                </h2>
                {deHoje.length === 0 ? (
                  <p className="texto-ajuda">Hoje nenhum hábito está programado.</p>
                ) : (
                  <div className="lista-cartoes">
                    {deHoje.map((h) => (
                      <CartaoHabito key={h.id} habito={h} aoAbrir={abrir} aoRegar={regarHoje} />
                    ))}
                  </div>
                )}
              </section>

              {deFolga.length > 0 && (
                <section className="secao">
                  <h2 className="secao__titulo">
                    De folga hoje <small>{deFolga.length}</small>
                  </h2>
                  <div className="lista-cartoes">
                    {deFolga.map((h) => (
                      <CartaoHabito key={h.id} habito={h} aoAbrir={abrir} aoRegar={regarHoje} />
                    ))}
                  </div>
                </section>
              )}
            </>
          )}
        </div>

        {habitos.length > 0 && (
          <IonFab slot="fixed" vertical="bottom" horizontal="end">
            <IonFabButton routerLink="/plantar" aria-label="Plantar novo hábito">
              <IonIcon icon={add} />
            </IonFabButton>
          </IonFab>
        )}
      </IonContent>
    </IonPage>
  );
}
