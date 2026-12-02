import { Link } from 'react-router-dom';
import type { Filme } from '../api/tipos';
import { formatarDuracao, juntar } from '../util/formatacao';
import './cartao-banner.css';

/**
 * Cartão de banner (arte 1600×640). Assim como na capa, a ficha rápida só
 * aparece sobre a arte no hover/foco, para não repetir o que já está desenhado.
 */
export function CartaoBanner({ filme }: { filme: Filme }) {
  if (!filme.bannerUrl) return null;

  return (
    <Link className="cartao-largo" to={`/filmes/${filme.id}`} aria-label={`Ver ficha de ${filme.titulo}`}>
      <img
        className="cartao-largo__arte"
        src={filme.bannerUrl}
        alt={`Banner de ${filme.titulo}`}
        width={1600}
        height={640}
        loading="lazy"
        decoding="async"
      />
      <span className="cartao-largo__ficha" aria-hidden="true">
        <span className="cartao-largo__linha">
          <span className="classificacao">{filme.classificacao}</span>
          <span>{juntar(formatarDuracao(filme.duracaoMin), filme.genero)}</span>
        </span>
        <span className="cartao-largo__acao">Ver ficha</span>
      </span>
    </Link>
  );
}
