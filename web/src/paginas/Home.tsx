import { Link } from 'react-router-dom';
import { api } from '../api/cliente';
import { CartaoBanner } from '../componentes/CartaoBanner';
import { CartaoPoster } from '../componentes/CartaoPoster';
import { AvisoErro, AvisoVazio, Esqueleto } from '../componentes/Estados';
import { Trilha } from '../componentes/Trilha';
import { VideoApresentacao } from '../componentes/VideoApresentacao';
import { Vitrine } from '../componentes/Vitrine';
import { useRecurso } from '../ganchos/useRecurso';
import { comBanner, trilhasDeGenero } from '../util/trilhas';

function VitrineCarregando() {
  return (
    <section className="vitrine" aria-busy="true" aria-label="Carregando o destaque">
      <div className="container vitrine__conteudo">
        <div className="vitrine__esqueleto">
          <Esqueleto largura="65%" altura="3.4rem" />
          <Esqueleto largura="40%" altura="1rem" />
          <Esqueleto largura="90%" altura="2.6rem" />
          <Esqueleto largura="280px" altura="44px" />
        </div>
      </div>
    </section>
  );
}

export function Home() {
  const { dados, carregando, erro, recarregar } = useRecurso(() => api.listarFilmes(), []);

  const destaque = dados?.find((filme) => filme.destaque) ?? dados?.[0] ?? null;

  if (carregando) return <VitrineCarregando />;

  if (erro) {
    return (
      <div className="container pagina">
        <AvisoErro erro={erro} aoTentarDeNovo={recarregar} />
      </div>
    );
  }

  if (!dados || !destaque) {
    return (
      <div className="container pagina">
        <AvisoVazio
          titulo="O acervo ainda está vazio"
          texto="Rode o seed da API para popular o catálogo com os filmes."
          acao={
            <button type="button" className="botao botao--fantasma" onClick={recarregar}>
              Verificar de novo
            </button>
          }
        />
      </div>
    );
  }

  const emCartaz = comBanner(dados);
  const porGenero = trilhasDeGenero(dados);

  return (
    <>
      <Vitrine filme={destaque} />
      <VideoApresentacao poster={destaque.bannerUrl} />

      <Trilha
        titulo="Em cartaz"
        rotulo="Títulos com banner em tela larga"
        nota={`${emCartaz.length} títulos`}
        variante="banners"
      >
        {emCartaz.map((filme) => (
          <CartaoBanner key={filme.id} filme={filme} />
        ))}
      </Trilha>

      {porGenero.map((trilha) => (
        <Trilha
          key={trilha.genero}
          titulo={trilha.genero}
          rotulo={`Filmes do gênero ${trilha.genero}`}
          nota={`${trilha.filmes.length} títulos`}
        >
          {trilha.filmes.map((filme) => (
            <CartaoPoster key={filme.id} filme={filme} />
          ))}
        </Trilha>
      ))}

      <section className="secao container chamada">
        <div>
          <h2 className="secao__titulo">O acervo completo</h2>
          <p className="texto-corrido chamada__texto">
            Todos os títulos do UniFECAF Flix estão no catálogo, com sinopse, ficha técnica e elenco de cada filme.
          </p>
        </div>
        <Link className="botao botao--solido" to="/filmes">
          Abrir catálogo
        </Link>
      </section>
    </>
  );
}
