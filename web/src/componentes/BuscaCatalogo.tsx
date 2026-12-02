import './busca-catalogo.css';

interface Props {
  valor: string;
  aoMudar: (valor: string) => void;
}

/** Campo de busca do catálogo (RF04): procura por título ou gênero. */
export function BuscaCatalogo({ valor, aoMudar }: Props) {
  return (
    <div className="busca">
      <svg className="busca__icone" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
        <circle cx="11" cy="11" r="6" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="m16 16 5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
      </svg>

      <input
        className="busca__campo"
        type="search"
        value={valor}
        onChange={(evento) => aoMudar(evento.target.value)}
        placeholder="Buscar por título ou gênero"
        aria-label="Buscar no catálogo por título ou gênero"
        autoComplete="off"
      />

      {valor && (
        <button type="button" className="busca__limpar" onClick={() => aoMudar('')}>
          Limpar
        </button>
      )}
    </div>
  );
}
