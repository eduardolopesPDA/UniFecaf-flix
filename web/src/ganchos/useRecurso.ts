import { useCallback, useEffect, useState } from 'react';
import { ErroApi } from '../api/cliente';

export interface EstadoRecurso<T> {
  dados: T | null;
  carregando: boolean;
  erro: ErroApi | null;
  recarregar: () => void;
}

/**
 * Carrega um recurso da API e expõe os três estados que a interface precisa
 * desenhar (RF05): carregando, erro com opção de tentar de novo, e dados.
 */
export function useRecurso<T>(carregar: () => Promise<T>, dependencias: readonly unknown[]): EstadoRecurso<T> {
  const [dados, setDados] = useState<T | null>(null);
  const [erro, setErro] = useState<ErroApi | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [versao, setVersao] = useState(0);

  const recarregar = useCallback(() => setVersao((atual) => atual + 1), []);

  useEffect(() => {
    let ativo = true;

    setCarregando(true);
    setErro(null);

    carregar()
      .then((resultado) => {
        if (!ativo) return;
        setDados(resultado);
        setErro(null);
      })
      .catch((falha: unknown) => {
        if (!ativo) return;
        setErro(falha instanceof ErroApi ? falha : new ErroApi(500, 'Algo deu errado ao carregar o conteúdo.'));
      })
      .finally(() => {
        if (!ativo) return;
        setCarregando(false);
      });

    return () => {
      ativo = false;
    };
  }, [...dependencias, versao]);

  return { dados, carregando, erro, recarregar };
}
