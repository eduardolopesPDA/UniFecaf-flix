# UniFECAF Flix — Front end

Interface do catálogo: **Vite + React + TypeScript**, em `web/`.

## Como rodar

Na raiz do projeto (precisa da API no ar):

```bash
npm run dev       # API em http://localhost:3000
npm run dev:web   # front em http://localhost:5173
```

O Vite faz o proxy de `/v1`, `/posters`, `/banners` e `/videos` para a API, então
não existe CORS e as artes aparecem em desenvolvimento sem cópia manual.

```bash
npm run typecheck:web   # checagem de tipos
npm run build:web       # gera web/dist
npm run build && npm run start  # em produção, a API serve web/dist
```

## Requisitos e onde estão

| RF | O que é | Onde |
| --- | --- | --- |
| RF01 | Vídeo de apresentação fixado na home | `src/componentes/VideoApresentacao.tsx` |
| RF02 | Listagem do catálogo em grade de capas | `src/paginas/Catalogo.tsx` + `CartaoPoster` |
| RF03 | Detalhe do filme (banner, sinopse, ficha, elenco) | `src/paginas/Detalhe.tsx` + `FichaTecnica` |
| RF04 | Busca em tempo real e filtro por gênero | `src/ganchos/useBusca.ts` + `BuscaCatalogo` + `FiltroGenero` |
| RF05 | Estados de carregando, vazio e erro com retentativa | `src/ganchos/useRecurso.ts` + `componentes/Estados.tsx` |

## Estrutura

```
web/
  src/
    api/        envelope da API, tipos do DTO e cliente HTTP
    ganchos/    useRecurso (carregar/retry) e useBusca (debounce de 300 ms)
    componentes/Layout, Vitrine, CartaoPoster, CartaoBanner, Trilha,
                  VideoApresentacao, BuscaCatalogo, FiltroGenero,
                  FichaTecnica, Estados
    paginas/    Home, Catalogo, Detalhe, NaoEncontrada
    estilos/    tokens (cor, tipo, espaço), base e botões
    util/       formatação de duração e montagem das trilhas
  public/videos/  vídeos servidos pela API em /videos
```

## Decisões de design

- **As artes mandam.** Capas e banners já vêm coloridos do seed, então a
  interface usa fundo azul-marinho (`--tinta`), texto claro e um único acento
  cobalto (`--cobalto`); âmbar (`--brasa`) só aparece na classificação etária.
- **Texto sobreposto sem duplicar.** Título e ano já estão desenhados nos SVGs.
  No herói e no detalhe a arte é ampliada e ancorada à direita, deixando o
  texto desenhado fora do quadro; nos cartões, a ficha rápida só aparece por
  cima no hover/foco.
- **Tipografia:** `Instrument Serif` nos títulos (catálogo editorial) e
  `Archivo` no texto de interface, com fallback de sistema se a fonte não carregar.
- **Movimento contido:** só transições curtas de hover e rolagem suave, todas
  desligadas em `prefers-reduced-motion: reduce`.
