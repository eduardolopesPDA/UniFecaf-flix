import { Link } from 'react-router-dom';
import type { Filme } from '../api/tipos';
import { formatarDuracao, juntar } from '../util/formatacao';
import './vitrine.css';

/**
 * Abertura da home: banner do filme em destaque com o texto da interface
 * sobreposto. A arte é ancorada à direita e ampliada, para que o título já
 * desenhado no SVG fique fora do quadro e não duplique com o título aqui.
 */
export function Vitrine({ filme }: { filme: Filme }) {
  return (
    <section className="vitrine" aria-label={`Destaque da semana: ${filme.titulo}`}>
      <div className="vitrine__arte" aria-hidden="true">
        {filme.bannerUrl && <img className="vitrine__imagem" src={filme.bannerUrl} alt="" />}
        <span className="vitrine__vela" />
      </div>

      <div className="container vitrine__conteudo">
        <h1 className="vitrine__titulo">{filme.titulo}</h1>

        <p className="meta vitrine__meta">
          <span className="classificacao">{filme.classificacao}</span>
          <span>{juntar(filme.ano, formatarDuracao(filme.duracaoMin), filme.genero)}</span>
          <span className="meta__separador" aria-hidden="true" />
          <span className="meta__diretor">Dir. {filme.diretor}</span>
        </p>

        <p className="vitrine__sinopse">{filme.sinopse}</p>

        <div className="vitrine__acoes">
          <Link className="botao botao--solido" to={`/filmes/${filme.id}`}>
            Ver ficha completa
          </Link>
          <Link className="botao botao--fantasma" to="/filmes">
            Abrir catálogo
          </Link>
        </div>
      </div>
    </section>
  );
}
