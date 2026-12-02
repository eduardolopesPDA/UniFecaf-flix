import { useCallback, useEffect, useRef, useState } from 'react';
import { ErroApi, api } from '../api/cliente';
import type { Filme } from '../api/tipos';

export interface ResultadoBusca {
  dados: Filme[] | null;
  carregando: boolean;
  erro: ErroApi | null;
  recarregar: () => void;
}

/**
 * Busca em tempo real (RF04): espera 300 ms parado antes de consultar
 * /filtro/filme, evitando um pedido a cada tecla.
 */
export function useBusca(termo: string): ResultadoBusca {
  const [dados, setDados] = useState<Filme[] | null>(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState<ErroApi | null>(null);
  const [versao, setVersao] = useState(0);
  const ultimaBusca = useRef(0);

  const recarregar = useCallback(() => setVersao((atual) => atual + 1), []);

  useEffect(() => {
    const termoLimpo = termo.trim();

    if (!termoLimpo) {
      setDados(null);
      setErro(null);
      setCarregando(false);
      return;
    }

    setCarregando(true);
    setErro(null);

    const atraso = window.setTimeout(async () => {
      const numero = (ultimaBusca.current += 1);

      try {
        const resultado = await api.buscarFilmes(termoLimpo);
        if (numero === ultimaBusca.current) setDados(resultado);
      } catch (falha) {
        if (numero !== ultimaBusca.current) return;
        setErro(falha instanceof ErroApi ? falha : new ErroApi(500, 'Não consegui concluir a busca.'));
        setDados(null);
      } finally {
        if (numero === ultimaBusca.current) setCarregando(false);
      }
    }, 300);

    return () => window.clearTimeout(atraso);
  }, [termo, versao]);

  return { dados, carregando, erro, recarregar };
}
