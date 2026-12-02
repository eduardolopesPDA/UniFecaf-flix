/** Contrato de resposta da API (RF05): todo retorno vem envelopado. */
export type Envelope<T> =
  | { ok: true; dados: T }
  | { ok: false; erro: { codigo: number; mensagem: string } };

export interface Artista {
  id: number;
  nome: string;
}

export interface Filme {
  id: number;
  titulo: string;
  ano: number;
  sinopse: string;
  duracaoMin: number;
  classificacao: string;
  genero: string;
  diretor: string;
  posterUrl: string;
  bannerUrl: string | null;
  destaque: boolean;
  elenco: Artista[];
}
