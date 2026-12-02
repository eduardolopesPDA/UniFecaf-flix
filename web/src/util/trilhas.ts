import type { Filme } from '../api/tipos';

export interface TrilhaDeGenero {
  genero: string;
  filmes: Filme[];
}

/**
 * Monta as trilhas da home a partir do que existe no acervo: pega os gêneros
 * com mais títulos, na ordem do catálogo. Nada é fixado no código — se o seed
 * mudar, a home muda junto.
 */
export function trilhasDeGenero(filmes: Filme[], quantidade = 2, minimo = 4): TrilhaDeGenero[] {
  const porGenero = new Map<string, Filme[]>();

  for (const filme of filmes) {
    const lista = porGenero.get(filme.genero) ?? [];
    lista.push(filme);
    porGenero.set(filme.genero, lista);
  }

  return [...porGenero.entries()]
    .filter(([, itens]) => itens.length >= minimo)
    .sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0], 'pt-BR'))
    .slice(0, quantidade)
    .map(([genero, itens]) => ({ genero, filmes: itens }));
}

/** Títulos com arte em banner (1600×640) para as trilhas largas. */
export function comBanner(filmes: Filme[]): Filme[] {
  return filmes.filter((filme) => Boolean(filme.bannerUrl));
}
