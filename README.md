# UniFECAF Flix

API do catálogo da plataforma de streaming **UniFECAF Flix** — Node.js + Express + TypeScript + Prisma + MySQL.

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
```

| Script | O que faz |
| --- | --- |
| `npm run dev` | API em modo watch (tsx) |
| `npm run build` / `start` | Compila e roda o build em `dist/` |
| `npm run typecheck` | Checagem de tipos sem emitir arquivo |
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

## Estrutura

```
prisma/
  schema.prisma    modelos Filme e Artista (m-n para o elenco)
  migrations/      migration inicial do MySQL
  seed.ts          acervo de 29 filmes (idempotente)
  posters.ts       gerador das artes SVG
public/            capas e banners versionados
src/
  config/          cliente Prisma centralizado
  controllers/     regra HTTP (status, envelope, validação)
  models/          consultas ao banco
  routes/          rotas montadas em /v1/controle-filmes
  errors/          ApiError (status + mensagem)
  middleware/      404 e tratador global de erros
  app.ts           montagem do Express
  server.ts        bootstrap
```

## Requisitos funcionais

| RF | Escopo | Situação |
| --- | --- | --- |
| RF01 | Vídeo de apresentação fixado na home | Depende do frontend |
| RF02 | Listagem do catálogo | API pronta |
| RF03 | Detalhes do filme | API pronta |
| RF04 | Busca e filtragem | API pronta |
| RF05 | Estados e feedback de erro | API pronta |
