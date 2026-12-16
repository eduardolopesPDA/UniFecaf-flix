# UniFECAF Flix

API e interface do catálogo da plataforma de streaming **UniFECAF Flix**.

- **API:** Node.js + Express + TypeScript + Prisma + MySQL
- **Front:** Vite + React + TypeScript, em [`web/`](web/README.md)
- **Site publicado:** https://unifecaf-flix.vercel.app

## Requisitos

- Node.js 20+
- MySQL 8 rodando em `localhost:3306`

## Como rodar

```bash
cp .env.example .env      # ajuste o DATABASE_URL
npm install
npm run prisma:migrate    # cria as tabelas (use prisma:reset para recriar do zero)
npm run seed              # popula o acervo e gera as capas/banners SVG
npm run dev               # API em http://localhost:3000
npm run dev:web           # front em http://localhost:5173 (precisa da API no ar)
```

O Vite faz o proxy de `/v1`, `/posters`, `/banners` e `/videos` para a API, então
não existe CORS em desenvolvimento.

```bash
npm run build:web         # gera web/dist
npm run build && npm run start   # produção: a API serve web/dist em http://localhost:3000
```

| Script | O que faz |
| --- | --- |
| `npm run dev` | API em modo watch (tsx) |
| `npm run dev:web` | Front em modo watch (Vite, porta 5173) |
| `npm run build` / `start` | Compila e roda o build em `dist/` |
| `npm run build:web` | Compila o front em `web/dist` |
| `npm run typecheck` | Checagem de tipos sem emitir arquivo |
| `npm run typecheck:web` | Checagem de tipos do front |
| `npm run prisma:migrate` | Cria/aplica migrations |
| `npm run prisma:reset` | Recria o banco e roda o seed |
| `npm run prisma:studio` | Interface gráfica do banco |
| `npm run seed` | Popula o acervo (idempotente) |

## Endpoints

Base: `http://localhost:3000/v1/controle-filmes`

| Método | Rota | RF | Descrição | Status |
| --- | --- | --- | --- | --- |
| GET | `/filme` | RF02 | Catálogo completo, com elenco, ordenado por destaque e título | `200` |
| GET | `/filme/:id` | RF03 | Detalhe: sinopse, gênero, duração, classificação indicativa, direção e elenco | `200` · `400` · `404` |
| GET | `/filtro/filme?nome=xxx` | RF04 | Busca em tempo real por **título** ou **gênero** | `200` · `400` |

```bash
curl http://localhost:3000/v1/controle-filmes/filme
curl http://localhost:3000/v1/controle-filmes/filme/1
curl "http://localhost:3000/v1/controle-filmes/filtro/filme?nome=drama"
```

### Formato de resposta

Toda resposta usa o mesmo envelope (RF05):

```json
{ "ok": true, "dados": [ { "id": 1, "titulo": "Ainda Estou Aqui" } ] }
```

```json
{ "ok": false, "erro": { "codigo": 404, "mensagem": "Filme não encontrado." } }
```

Rota fora do contrato devolve `404` e falha inesperada devolve `500`, sem expor detalhe interno.

### Assets

`public/` é servido na raiz:

- `GET /posters/<slug>.svg` — capa 400×600
- `GET /banners/<slug>.svg` — banner 1600×640

Ambos são gerados pelo seed, então o projeto não depende de serviço externo de imagem.

## Interface

O front é uma SPA em `web/` com três rotas: `/` (home), `/filmes` (catálogo)
e `/filmes/:id` (detalhe). Em produção a própria API entrega o `web/dist`.

- **RF01** vídeo de apresentação fixado na home, com o poster como fallback
  enquanto `public/videos/apresentacao.mp4` não existir;
- **RF02** catálogo em grade de capas, com ficha rápida no hover/foco;
- **RF03** detalhe com banner de fundo, sinopse, ficha técnica e elenco;
- **RF04** busca em tempo real (debounce de 300 ms) e filtro por gênero;
- **RF05** estados de carregando, vazio e erro com botão de tentar de novo.

Direção visual e decisões de projeto: [`web/README.md`](web/README.md).

## Publicação

O projeto está publicado na Vercel (https://unifecaf-flix.vercel.app), que
executa o Express inteiro numa única serverless function ([`api/index.ts`](api/index.ts))
e serve o build do frontend estaticamente — o [`vercel.json`](vercel.json)
define o build (`prisma generate` + `vite build`) e as rewrites de `/v1`,
`/posters`, `/banners` e da SPA.

- **Banco em produção:** TiDB Cloud Starter (compatível com MySQL), populado
  com o mesmo `npm run seed` do ambiente local.
- **Variável `DATABASE_URL`:** configurada como secret na Vercel, fora do
  repositório (o `.env` local continua apontando para o MySQL de
  `localhost`).
- **Deploy automático:** a Vercel está conectada ao GitHub; cada push em
  `main` publica uma nova versão.

## Estrutura

```
prisma/
  schema.prisma    modelos Filme e Artista (m-n para o elenco)
  migrations/      migration inicial do MySQL
  seed.ts          acervo de 29 filmes (idempotente)
  posters.ts       gerador das artes SVG
public/            capas e banners versionados (+ videos/)
src/
  config/          cliente Prisma centralizado
  controllers/     regra HTTP (status, envelope, validação)
  models/          consultas ao banco
  routes/          rotas montadas em /v1/controle-filmes
  errors/          ApiError (status + mensagem)
  middleware/      404 e tratador global de erros
  app.ts           montagem do Express + estáticos + fallback da SPA
  server.ts        bootstrap
web/               front (Vite + React + TypeScript) — ver web/README.md
  src/
    api/           envelope, tipos do DTO e cliente HTTP
    ganchos/       useRecurso (carregar/retry) e useBusca (debounce)
    componentes/   Layout, Vitrine, CartaoPoster, CartaoBanner, Trilha,
                   VideoApresentacao, BuscaCatalogo, FiltroGenero,
                   FichaTecnica, Estados
    paginas/       Home, Catalogo, Detalhe, NaoEncontrada
    estilos/       tokens, base e botões
```

## Requisitos funcionais

| RF | Escopo | Situação |
| --- | --- | --- |
| RF01 | Vídeo de apresentação fixado na home | Pronto — `web/src/componentes/VideoApresentacao.tsx` (usa `public/videos/apresentacao.mp4`) |
| RF02 | Listagem do catálogo | Pronto — `web/src/paginas/Catalogo.tsx` + `CartaoPoster` |
| RF03 | Detalhes do filme | Pronto — `web/src/paginas/Detalhe.tsx` + `FichaTecnica` |
| RF04 | Busca e filtragem | Pronto — `useBusca`, `BuscaCatalogo` e `FiltroGenero` |
| RF05 | Estados e feedback de erro | Pronto — `useRecurso` + `componentes/Estados.tsx` |
