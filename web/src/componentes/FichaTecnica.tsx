import type { Filme } from '../api/tipos';
import { formatarDuracao } from '../util/formatacao';
import './ficha-tecnica.css';

/** Ficha técnica em lista de termos: direção, elenco e dados do filme (RF03). */
export function FichaTecnica({ filme }: { filme: Filme }) {
  const elenco = filme.elenco.map((artista) => artista.nome);

  return (
    <dl className="ficha-tecnica">
      <div className="ficha-tecnica__linha">
        <dt>Direção</dt>
        <dd>{filme.diretor}</dd>
      </div>

      <div className="ficha-tecnica__linha">
        <dt>Ano</dt>
        <dd>{filme.ano}</dd>
      </div>

      <div className="ficha-tecnica__linha">
        <dt>Duração</dt>
        <dd>{formatarDuracao(filme.duracaoMin)}</dd>
      </div>

      <div className="ficha-tecnica__linha">
        <dt>Classificação</dt>
        <dd>
          <span className="classificacao">{filme.classificacao}</span>
          <span className="ficha-tecnica__nota">anos</span>
        </dd>
      </div>

      <div className="ficha-tecnica__linha">
        <dt>Gênero</dt>
        <dd>{filme.genero}</dd>
      </div>

      <div className="ficha-tecnica__linha ficha-tecnica__linha--elenco">
        <dt>Elenco</dt>
        <dd>
          {elenco.length > 0 ? (
            <ul className="ficha-tecnica__elenco">
              {elenco.map((nome) => (
                <li key={nome}>{nome}</li>
              ))}
            </ul>
          ) : (
            'Elenco não informado'
          )}
        </dd>
      </div>
    </dl>
  );
}
