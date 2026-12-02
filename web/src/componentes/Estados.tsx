import type { ReactNode } from 'react';
import type { ErroApi } from '../api/cliente';
import './estados.css';

/** Retângulos no lugar do conteúdo enquanto a API responde. */
export function Esqueleto({ largura = '100%', altura = '1rem' }: { largura?: string; altura?: string }) {
  return <span className="esqueleto" style={{ width: largura, height: altura }} aria-hidden="true" />;
}

export function EsqueletoGrade({ quantidade = 8 }: { quantidade?: number }) {
  return (
    <div className="grade" role="status" aria-live="polite" aria-label="Carregando o catálogo">
      {Array.from({ length: quantidade }, (_, indice) => (
        <div className="grade__item grade__item--esqueleto" key={indice}>
          <Esqueleto altura="100%" />
        </div>
      ))}
    </div>
  );
}

/** Erro de leitura da API, com o caminho de volta (RF05). */
export function AvisoErro({ erro, aoTentarDeNovo }: { erro: ErroApi; aoTentarDeNovo?: () => void }) {
  const semApi = erro.codigo === 0;

  return (
    <div className="aviso aviso--erro" role="alert">
      <p className="aviso__titulo">
        {semApi ? 'A API não respondeu' : erro.codigo === 404 ? 'Não achei esse conteúdo' : 'Não consegui carregar'}
      </p>
      <p className="aviso__texto">{erro.message}</p>
      {aoTentarDeNovo && (
        <button type="button" className="botao botao--fantasma" onClick={aoTentarDeNovo}>
          Tentar de novo
        </button>
      )}
    </div>
  );
}

/** Estado vazio: diz o que houve e o que a pessoa pode fazer. */
export function AvisoVazio({ titulo, texto, acao }: { titulo: string; texto: string; acao?: ReactNode }) {
  return (
    <div className="aviso aviso--vazio">
      <p className="aviso__titulo">{titulo}</p>
      <p className="aviso__texto">{texto}</p>
      {acao}
    </div>
  );
}
