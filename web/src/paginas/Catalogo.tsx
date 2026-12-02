import { useMemo, useState } from 'react';
import { api } from '../api/cliente';
import { BuscaCatalogo } from '../componentes/BuscaCatalogo';
import { CartaoPoster } from '../componentes/CartaoPoster';
import { AvisoErro, AvisoVazio, EsqueletoGrade } from '../componentes/Estados';
import { FiltroGenero } from '../componentes/FiltroGenero';
import { useBusca } from '../ganchos/useBusca';
import { useRecurso } from '../ganchos/useRecurso';

export function Catalogo() {
  const { dados, carregando, erro, recarregar } = useRecurso(() => api.listarFilmes(), []);
  const [termo, setTermo] = useState('');
  const [genero, setGenero] = useState<string | null>(null);
  const busca = useBusca(termo);

  const filtrando = termo.trim() !== '';
  const lista = filtrando ? busca.dados : dados;
  const carregandoAgora = filtrando ? busca.carregando : carregando;
  const erroAgora = filtrando ? busca.erro : erro;
  const tentarDeNovo = filtrando ? busca.recarregar : recarregar;

  // o filtro olha o acervo inteiro, não só o resultado da busca
  const generos = useMemo(() => {
    if (!dados) return [];
    return [...new Set(dados.map((filme) => filme.genero))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  }, [dados]);

  const visiveis = useMemo(() => {
    if (!lista) return null;
    return genero ? lista.filter((filme) => filme.genero === genero) : lista;
  }, [lista, genero]);

  const semResultado = visiveis !== null && visiveis.length === 0;

  return (
    <section className="container pagina catalogo">
      <header className="secao__cabecalho">
        <h1 className="secao__titulo">Catálogo</h1>
        <p className="secao__nota" aria-live="polite">
          {visiveis ? `${visiveis.length} títulos` : 'carregando acervo'}
        </p>
      </header>

      <div className="catalogo__controles">
        <BuscaCatalogo valor={termo} aoMudar={setTermo} />
        <FiltroGenero generos={generos} selecionado={genero} aoSelecionar={setGenero} />
      </div>

      {carregandoAgora && <EsqueletoGrade quantidade={12} />}

      {!carregandoAgora && erroAgora && <AvisoErro erro={erroAgora} aoTentarDeNovo={tentarDeNovo} />}

      {!carregandoAgora && !erroAgora && semResultado && filtrando && (
        <AvisoVazio
          titulo={`Nada encontrado para “${termo.trim()}”${genero ? ` em ${genero}` : ''}`}
          texto="Tente outro título ou gênero — a busca olha para o acervo inteiro."
        />
      )}

      {!carregandoAgora && !erroAgora && semResultado && !filtrando && genero && (
        <AvisoVazio
          titulo={`Nenhum título de ${genero}`}
          texto="Escolha outro gênero para ver o acervo."
        />
      )}

      {!carregandoAgora && !erroAgora && semResultado && !filtrando && !genero && (
        <AvisoVazio
          titulo="O acervo está vazio"
          texto="Rode o seed da API para popular o catálogo com os filmes."
        />
      )}

      {!carregandoAgora && !erroAgora && visiveis && visiveis.length > 0 && (
        <div className="grade">
          {visiveis.map((filme) => (
            <CartaoPoster key={filme.id} filme={filme} />
          ))}
        </div>
      )}
    </section>
  );
}
