import { api } from '../api/cliente';
import { CartaoBanner } from '../componentes/CartaoBanner';
import { AvisoErro, AvisoVazio, Esqueleto } from '../componentes/Estados';
import { Trilha } from '../componentes/Trilha';
import { VideoApresentacao } from '../componentes/VideoApresentacao';
import { Vitrine } from '../componentes/Vitrine';
import { useRecurso } from '../ganchos/useRecurso';
import { comBanner } from '../util/trilhas';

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
    </>
  );
}
