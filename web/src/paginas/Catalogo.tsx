import { useState } from 'react';
import { api } from '../api/cliente';
import { BuscaCatalogo } from '../componentes/BuscaCatalogo';
import { CartaoPoster } from '../componentes/CartaoPoster';
import { AvisoErro, AvisoVazio, EsqueletoGrade } from '../componentes/Estados';
import { useBusca } from '../ganchos/useBusca';
import { useRecurso } from '../ganchos/useRecurso';

export function Catalogo() {
  const { dados, carregando, erro, recarregar } = useRecurso(() => api.listarFilmes(), []);
  const [termo, setTermo] = useState('');
  const busca = useBusca(termo);

  const filtrando = termo.trim() !== '';
  const lista = filtrando ? busca.dados : dados;
  const carregandoAgora = filtrando ? busca.carregando : carregando;
  const erroAgora = filtrando ? busca.erro : erro;
  const tentarDeNovo = filtrando ? busca.recarregar : recarregar;

  return (
    <section className="container pagina catalogo">
      <header className="secao__cabecalho">
        <h1 className="secao__titulo">Catálogo</h1>
        <p className="secao__nota" aria-live="polite">
          {lista ? `${lista.length} títulos` : 'carregando acervo'}
        </p>
      </header>

      <BuscaCatalogo valor={termo} aoMudar={setTermo} />

      {carregandoAgora && <EsqueletoGrade quantidade={12} />}

      {!carregandoAgora && erroAgora && <AvisoErro erro={erroAgora} aoTentarDeNovo={tentarDeNovo} />}

      {!carregandoAgora && !erroAgora && lista?.length === 0 && filtrando && (
        <AvisoVazio
          titulo={`Nada encontrado para “${termo.trim()}”`}
          texto="Tente outro título ou gênero — a busca olha para o acervo inteiro."
        />
      )}

      {!carregandoAgora && !erroAgora && lista?.length === 0 && !filtrando && (
        <AvisoVazio
          titulo="O acervo está vazio"
          texto="Rode o seed da API para popular o catálogo com os filmes."
        />
      )}

      {!carregandoAgora && !erroAgora && lista && lista.length > 0 && (
        <div className="grade">
          {lista.map((filme) => (
            <CartaoPoster key={filme.id} filme={filme} />
          ))}
        </div>
      )}
    </section>
  );
}
