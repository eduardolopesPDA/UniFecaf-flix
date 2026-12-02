import { api } from '../api/cliente';
import { CartaoPoster } from '../componentes/CartaoPoster';
import { AvisoErro, AvisoVazio, EsqueletoGrade } from '../componentes/Estados';
import { useRecurso } from '../ganchos/useRecurso';

export function Catalogo() {
  const { dados, carregando, erro, recarregar } = useRecurso(() => api.listarFilmes(), []);

  return (
    <section className="container pagina catalogo">
      <header className="secao__cabecalho">
        <h1 className="secao__titulo">Catálogo</h1>
        <p className="secao__nota" aria-live="polite">
          {dados ? `${dados.length} títulos` : 'carregando acervo'}
        </p>
      </header>

      {carregando && <EsqueletoGrade quantidade={12} />}

      {!carregando && erro && <AvisoErro erro={erro} aoTentarDeNovo={recarregar} />}

      {!carregando && !erro && dados?.length === 0 && (
        <AvisoVazio
          titulo="O acervo está vazio"
          texto="Rode o seed da API para popular o catálogo com os filmes."
        />
      )}

      {!carregando && !erro && dados && dados.length > 0 && (
        <div className="grade">
          {dados.map((filme) => (
            <CartaoPoster key={filme.id} filme={filme} />
          ))}
        </div>
      )}
    </section>
  );
}
