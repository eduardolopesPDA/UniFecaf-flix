import './filtro-genero.css';

interface Props {
  generos: string[];
  selecionado: string | null;
  aoSelecionar: (genero: string | null) => void;
}

/** Filtro por gênero a partir do que existe no acervo (RF04). */
export function FiltroGenero({ generos, selecionado, aoSelecionar }: Props) {
  if (generos.length === 0) return null;

  return (
    <div className="filtro" role="group" aria-label="Filtrar por gênero">
      <button
        type="button"
        className={`filtro__chip${selecionado === null ? ' filtro__chip--ativo' : ''}`}
        aria-pressed={selecionado === null}
        onClick={() => aoSelecionar(null)}
      >
        Todos
      </button>

      {generos.map((genero) => (
        <button
          key={genero}
          type="button"
          className={`filtro__chip${selecionado === genero ? ' filtro__chip--ativo' : ''}`}
          aria-pressed={selecionado === genero}
          onClick={() => aoSelecionar(selecionado === genero ? null : genero)}
        >
          {genero}
        </button>
      ))}
    </div>
  );
}
