import { Link, useParams } from 'react-router-dom';
import { api } from '../api/cliente';
import { AvisoErro, Esqueleto } from '../componentes/Estados';
import { FichaTecnica } from '../componentes/FichaTecnica';
import { useRecurso } from '../ganchos/useRecurso';
import { formatarDuracao, juntar } from '../util/formatacao';
import './detalhe.css';

function TopoCarregando() {
  return (
    <section className="detalhe" aria-busy="true" aria-label="Carregando a ficha do filme">
      <div className="container detalhe__corpo">
        <div className="detalhe__esqueleto">
          <Esqueleto largura="180px" altura="260px" />
          <div className="detalhe__esqueleto-info">
            <Esqueleto largura="55%" altura="3rem" />
            <Esqueleto largura="40%" altura="1rem" />
            <Esqueleto largura="90%" altura="4.5rem" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Detalhe() {
  const { id } = useParams();
  const { dados: filme, carregando, erro, recarregar } = useRecurso(() => api.filmePorId(Number(id)), [id]);

  if (carregando) return <TopoCarregando />;

  if (erro || !filme) {
    return (
      <div className="container pagina">
        <AvisoErro erro={erro!} aoTentarDeNovo={recarregar} />
        <Link className="botao botao--fantasma detalhe__volta-erro" to="/filmes">
          Voltar ao catálogo
        </Link>
      </div>
    );
  }

  return (
    <article className="detalhe">
      <div className="detalhe__arte" aria-hidden="true">
        {filme.bannerUrl && <img className="detalhe__imagem" src={filme.bannerUrl} alt="" />}
        <span className="detalhe__vela" />
      </div>

      <div className="container detalhe__corpo">
        <Link className="detalhe__voltar" to="/filmes">
          Voltar ao catálogo
        </Link>

        <div className="detalhe__cabecalho">
          <img
            className="detalhe__poster"
            src={filme.posterUrl}
            alt={`Capa de ${filme.titulo}`}
            width={400}
            height={600}
          />

          <div className="detalhe__info">
            <h1 className="detalhe__titulo">{filme.titulo}</h1>

            <p className="meta detalhe__meta">
              <span className="classificacao">{filme.classificacao}</span>
              <span>{juntar(filme.ano, formatarDuracao(filme.duracaoMin), filme.genero)}</span>
              <span className="meta__separador" aria-hidden="true" />
              <span className="meta__diretor">Dir. {filme.diretor}</span>
            </p>

            <p className="detalhe__sinopse">{filme.sinopse}</p>

            <h2 className="detalhe__subtitulo">Ficha técnica</h2>
            <FichaTecnica filme={filme} />
          </div>
        </div>
      </div>
    </article>
  );
}
