import type { Envelope, Filme } from './tipos';

const BASE = '/v1/controle-filmes';

/** Erro de leitura do contrato: tem código HTTP e mensagem pronta para a tela. */
export class ErroApi extends Error {
  readonly codigo: number;

  constructor(codigo: number, mensagem: string) {
    super(mensagem);
    this.name = 'ErroApi';
    this.codigo = codigo;
  }
}

async function pedir<T>(caminho: string): Promise<T> {
  let resposta: Response;

  try {
    resposta = await fetch(caminho, { headers: { Accept: 'application/json' } });
  } catch {
    // Falha de rede: a API não respondeu.
    throw new ErroApi(0, 'Não consegui falar com a API. Confira se o servidor está rodando em localhost:3000.');
  }

  let corpo: Envelope<T> | null = null;

  try {
    corpo = (await resposta.json()) as Envelope<T>;
  } catch {
    // Sem envelope: API fora do ar ou resposta que não é JSON.
    if (!resposta.ok) {
      throw new ErroApi(0, 'Não consegui falar com a API. Confira se o servidor está rodando em localhost:3000.');
    }
    throw new ErroApi(resposta.status, 'A API respondeu em um formato que não consegui ler.');
  }

  if (!corpo.ok) {
    throw new ErroApi(corpo.erro.codigo, corpo.erro.mensagem);
  }

  if (!resposta.ok) {
    throw new ErroApi(resposta.status, 'Não foi possível carregar o conteúdo solicitado.');
  }

  return corpo.dados;
}

export const api = {
  listarFilmes: () => pedir<Filme[]>(`${BASE}/filme`),

  filmePorId: (id: number) => pedir<Filme>(`${BASE}/filme/${id}`),

  buscarFilmes: (termo: string) => pedir<Filme[]>(`${BASE}/filtro/filme?nome=${encodeURIComponent(termo)}`),
};
