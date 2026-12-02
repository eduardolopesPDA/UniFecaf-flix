import { useRef, type ReactNode } from 'react';
import './trilha.css';

interface Props {
  titulo: string;
  nota?: string;
  rotulo: string;
  /** Largura de cada item: capas (retrato) ou banners (paisagem). */
  variante?: 'capas' | 'banners';
  children: ReactNode;
}

/** Fileira rolável de itens, com botões de deslocamento (também no teclado). */
export function Trilha({ titulo, nota, rotulo, variante = 'capas', children }: Props) {
  const trilho = useRef<HTMLDivElement>(null);

  const deslizar = (direcao: 1 | -1) => {
    const caixa = trilho.current;
    if (!caixa) return;
    const suave = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    caixa.scrollBy({ left: direcao * Math.round(caixa.clientWidth * 0.8), behavior: suave ? 'smooth' : 'auto' });
  };

  return (
    <section className="secao container" aria-label={rotulo}>
      <header className="secao__cabecalho">
        <div>
          <h2 className="secao__titulo">{titulo}</h2>
          {nota && <p className="secao__nota">{nota}</p>}
        </div>

        <div className="trilha__controles">
          <button type="button" className="trilha__botao" onClick={() => deslizar(-1)}>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
              <path d="M15 5 8 12l7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
            </svg>
            <span className="trilha__escondido">Ver anteriores</span>
          </button>
          <button type="button" className="trilha__botao" onClick={() => deslizar(1)}>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
              <path d="m9 5 7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
            </svg>
            <span className="trilha__escondido">Ver próximos</span>
          </button>
        </div>
      </header>

      <div
        className={`trilha trilha--${variante}`}
        ref={trilho}
        tabIndex={0}
        aria-label={rotulo}
      >
        {children}
      </div>
    </section>
  );
}
