import { Link } from 'react-router-dom';
import type { Filme } from '../api/tipos';
import { formatarDuracao, juntar } from '../util/formatacao';
import './cartao-poster.css';

/**
 * Capa do filme. A arte já traz título e ano desenhados, então o texto da
 * interface só aparece por cima (no hover/foco) com a ficha rápida.
 */
export function CartaoPoster({ filme }: { filme: Filme }) {
  return (
    <Link className="cartao" to={`/filmes/${filme.id}`} aria-label={`Ver ficha de ${filme.titulo}`}>
      <img
        className="cartao__arte"
        src={filme.posterUrl}
        alt={`Capa de ${filme.titulo}`}
        width={400}
        height={600}
        loading="lazy"
        decoding="async"
      />
      <span className="cartao__ficha" aria-hidden="true">
        <span className="cartao__linha">
          <span className="classificacao">{filme.classificacao}</span>
          <span>{juntar(filme.ano, formatarDuracao(filme.duracaoMin), filme.genero)}</span>
        </span>
        <span className="cartao__acao">Ver ficha</span>
      </span>
    </Link>
  );
}
