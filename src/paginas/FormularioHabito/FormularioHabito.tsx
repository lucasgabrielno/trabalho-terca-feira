/**
 * TELA 3: Formulário de hábito.
 * Rota /plantar (criar) e /editar/:id (editar).
 * A prévia da planta no topo atualiza em tempo real conforme o usuário digita.
 */
import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  useIonRouter,
  useIonToast,
} from '@ionic/react';
import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import CampoTexto from '../../componentes/CampoTexto/CampoTexto';
import EstadoVazio from '../../componentes/EstadoVazio/EstadoVazio';
import Planta from '../../componentes/Planta/Planta';
import SeletorCor from '../../componentes/Seletores/SeletorCor';
import SeletorDias from '../../componentes/Seletores/SeletorDias';
import SeletorIcone from '../../componentes/Seletores/SeletorIcone';
import { useJardim } from '../../hooks/useJardim';
import { validarHabito } from '../../servicos/habitosServico';
import type { DadosHabito } from '../../tipos/habito';
import { estagioPorRegas } from '../../utilitarios/crescimento';
import './FormularioHabito.css';

const DADOS_INICIAIS: DadosHabito = {
  nome: '',
  motivo: '',
  icone: 'livro',
  cor: 'clorofila',
  dias: [1, 2, 3, 4, 5],
};

export default function FormularioHabito() {
  const { id } = useParams<{ id?: string }>();
  const { habitos, adicionarHabito, atualizarHabito } = useJardim();
  const roteador = useIonRouter();
  const [mostrarToast] = useIonToast();

  const existente = id ? habitos.find((h) => h.id === id) : undefined;
  const editando = Boolean(id);

  const [dados, setDados] = useState<DadosHabito>(() =>
    existente
      ? { nome: existente.nome, motivo: existente.motivo, icone: existente.icone, cor: existente.cor, dias: existente.dias }
      : DADOS_INICIAIS,
  );
  const [tentouSalvar, setTentouSalvar] = useState(false);

  const erros = useMemo(() => validarHabito(dados), [dados]);
  const valido = Object.keys(erros).length === 0;

  function alterar<K extends keyof DadosHabito>(campo: K, valor: DadosHabito[K]) {
    setDados((anterior) => ({ ...anterior, [campo]: valor }));
  }

  function voltar() {
    if (roteador.canGoBack()) roteador.goBack();
    else roteador.push('/abas/jardim', 'root', 'replace');
  }

  function salvar() {
    setTentouSalvar(true);
    if (!valido) return;
    if (editando && id) {
      atualizarHabito(id, dados);
      mostrarToast({ message: 'Alterações salvas.', duration: 1800, position: 'top', color: 'tertiary' });
    } else {
      adicionarHabito(dados);
      mostrarToast({ message: `"${dados.nome.trim()}" foi plantado.`, duration: 1800, position: 'top', color: 'tertiary' });
    }
    voltar();
  }

  if (editando && !existente) {
    return (
      <IonPage>
        <IonHeader>
          <IonToolbar>
            <IonButtons slot="start">
              <IonBackButton defaultHref="/abas/jardim" text="Voltar" />
            </IonButtons>
          </IonToolbar>
        </IonHeader>
        <IonContent>
          <div className="pagina">
            <EstadoVazio titulo="Hábito não encontrado" texto="Ele pode ter sido removido do jardim." />
          </div>
        </IonContent>
      </IonPage>
    );
  }

  const estagioPrevia = existente ? estagioPorRegas(existente.regas.length).chave : 'broto';

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/abas/jardim" text="Voltar" />
          </IonButtons>
          <IonTitle>{editando ? 'Editar hábito' : 'Plantar hábito'}</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <form
          className="pagina formulario"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            salvar();
          }}
        >
          <div className="formulario__previa" aria-live="polite">
            <Planta estagio={estagioPrevia} cor={dados.cor} tamanho={84} animada />
            <div className="formulario__previa-texto">
              <span className="rotulo-campo">Prévia</span>
              <strong>{dados.nome.trim() || 'Seu novo hábito'}</strong>
              <span>{dados.dias.length === 7 ? 'Todos os dias' : `${dados.dias.length} ${dados.dias.length === 1 ? 'dia' : 'dias'} por semana`}</span>
            </div>
          </div>

          <div className="secao">
            <label className="rotulo-campo" htmlFor="campo-nome-habito">
              Nome do hábito
            </label>
            <CampoTexto
              id="campo-nome-habito"
              placeholder="Ex.: Ler 10 páginas"
              maximo={40}
              contador
              valor={dados.nome}
              aoMudar={(nome) => alterar('nome', nome)}
            />
            {tentouSalvar && erros.nome && <p className="texto-erro">{erros.nome}</p>}
          </div>

          <div className="secao">
            <label className="rotulo-campo" htmlFor="campo-motivo">
              Por que esse hábito? <span className="formulario__opcional">opcional</span>
            </label>
            <CampoTexto
              id="campo-motivo"
              multilinha
              placeholder="Uma frase para lembrar nos dias difíceis"
              maximo={120}
              valor={dados.motivo}
              aoMudar={(motivo) => alterar('motivo', motivo)}
            />
          </div>

          <div className="secao">
            <span className="rotulo-campo">Dias para regar</span>
            <SeletorDias valor={dados.dias} aoMudar={(dias) => alterar('dias', dias)} />
            {tentouSalvar && erros.dias && <p className="texto-erro">{erros.dias}</p>}
          </div>

          <div className="secao">
            <span className="rotulo-campo">Ícone</span>
            <SeletorIcone valor={dados.icone} aoMudar={(icone) => alterar('icone', icone)} />
          </div>

          <div className="secao">
            <span className="rotulo-campo">Cor do vaso</span>
            <SeletorCor valor={dados.cor} aoMudar={(cor) => alterar('cor', cor)} />
          </div>

          <IonButton type="submit" expand="block" size="large">
            {editando ? 'Salvar alterações' : 'Plantar'}
          </IonButton>
        </form>
      </IonContent>
    </IonPage>
  );
}
