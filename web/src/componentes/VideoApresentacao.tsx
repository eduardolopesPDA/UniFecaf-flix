import { useState } from 'react';
import './video-apresentacao.css';

/** Caminho do arquivo fixado na home (RF01). */
export const VIDEO_APRESENTACAO = '/videos/apresentacao.mp4';

interface Props {
  poster: string | null;
}

/**
 * Vídeo de apresentação fixado na home (RF01).
 * Enquanto o arquivo não existe, o quadro mostra o poster e o caminho onde ele
 * deve ser publicado — em vez de deixar um player quebrado na página.
 */
export function VideoApresentacao({ poster }: Props) {
  const [falhou, setFalhou] = useState(false);

  return (
    <section className="secao container" aria-labelledby="titulo-apresentacao">
      <header className="secao__cabecalho">
        <h2 className="secao__titulo" id="titulo-apresentacao">
          A UniFECAF Flix em dois minutos
        </h2>
        <p className="secao__nota">vídeo de apresentação</p>
      </header>

      <div className="apresentacao">
        {falhou ? (
          <>
            {poster && <img className="apresentacao__poster" src={poster} alt="" />}
            <div className="apresentacao__recado">
              <svg
                className="apresentacao__icone"
                viewBox="0 0 48 48"
                width="44"
                height="44"
                aria-hidden="true"
                focusable="false"
              >
                <circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <path d="M19 15.5v17l14-8.5z" fill="currentColor" />
              </svg>
              <p className="apresentacao__recado-titulo">O vídeo ainda não foi publicado.</p>
              <p className="apresentacao__recado-texto">
                Coloque o arquivo em <code>public/videos/apresentacao.mp4</code> para que ele apareça aqui.
              </p>
            </div>
          </>
        ) : (
          <video
            className="apresentacao__video"
            controls
            preload="metadata"
            poster={poster ?? undefined}
            src={VIDEO_APRESENTACAO}
            onError={() => setFalhou(true)}
          >
            Seu navegador não reproduz vídeo HTML5.
          </video>
        )}
      </div>
    </section>
  );
}
