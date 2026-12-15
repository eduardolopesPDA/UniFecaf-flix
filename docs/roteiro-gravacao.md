# Roteiro de gravação — UniFECAF Flix

Material para gravar os três blocos pedidos pela faculdade. Sugestão de duração total: **6 a 8 minutos**.

| Bloco | Tema | Tempo |
| --- | --- | --- |
| 1 | A lógica e arquitetura do projeto | ~2 min |
| 2 | Demonstração da API funcionando via Postman | ~3 min |
| 3 | Principais aprendizados e desafios enfrentados | ~2 min |
| — | Abertura e fechamento | ~30 s |

---

## Antes de gravar (checklist)

- [ ] API no ar: `npm run dev` → `http://localhost:3000`
- [ ] Banco com dados: `npm run seed` (29 filmes) — checar com `npm run prisma:studio` se quiser
- [ ] Frontend no ar: `npm run dev:web` → `http://localhost:5173` (ou abra `http://localhost:3000`, que serve o build)
- [ ] Postman aberto com a coleção **`docs/postman/UniFECAF-Flix.postman_collection.json`** importada (arrastrar o arquivo para a área de trabalho do Postman)
- [ ] Aba **Testes** visível em alguma requisição — os asserts verdes são a prova de que funciona
- [ ] Janela do editor com `src/app.ts`, `src/controllers/filme.controller.ts` e `prisma/schema.prisma` abertos
- [ ] Zoom de navegador em 110–120% para o texto ficar legível no vídeo
- [ ] Grave em 1080p, sem áudio de notificações

---

## Abertura (15 s)

> "Este é o UniFECAF Flix, uma plataforma de streaming com catálogo de filmes que eu desenvolvi com Node.js, Express, TypeScript, Prisma e MySQL. Vou mostrar a arquitetura, demonstrar a API funcionando e depois compartilhar os principais aprendizados do projeto."

---

## Bloco 1 — A lógica e arquitetura (≈2 min)

### O que mostrar na tela

1. A árvore de pastas do projeto (VS Code, barra lateral).
2. `prisma/schema.prisma` — modelos `Filme` e `Artista`.
3. `src/app.ts` — montagem do Express em 15 linhas.
4. Um diagrama simples das camadas (pode ser desenhado no paint ou no editor):

```
        HTTP  /v1/controle-filmes/filme
                     │
              routes/filme.routes.ts      ← declara os 3 caminhos
                     │
         controllers/filme.controller.ts  ← valida, escolhe o status, monta o envelope
                     │
            models/filme.model.ts         ← consultas (Prisma)
                     │
              config/prisma.ts            ← cliente único
                     │
                  MySQL (unifecaf_flix)
```

### Fala sugerida

> "O projeto está dividido em camadas. O **routes** só declara os caminhos; o **controller** é onde fica a regra de HTTP — ele valida a entrada, escolhe o status de resposta e monta o envelope; o **model** concentra as consultas ao banco; e o **Prisma** é a ponte para o MySQL, com um único cliente instanciado em `config/prisma.ts`.

> O **banco** tem duas tabelas: `Filme`, com todos os dados que aparecem no card e no modal, e `Artista`, ligada a `Filme` numa relação muitos-para-muitos, porque o mesmo ator aparece em mais de um filme — isso evita repetição e permite buscar por elenco no futuro.

> Toda resposta usa o mesmo formato: `ok: true` com `dados` no sucesso, e `ok: false` com `erro.codigo` e `erro.mensagem` no fracasso. Essa decisão centraliza o tratamento de erro num único middleware, que devolve 400 para entrada inválida, 404 para recurso inexistente e 500 para falha inesperada, sem vazar detalhe interno para o cliente.

> A base tem **29 filmes** e **116 artistas**, todos inseridos por um **seed idempotente** — rodar de novo não duplica nada, porque ele usa `upsert` por título e `connectOrCreate` por artista."

### Ponto de transição

> "Agora vou mostrar a API de verdade, respondendo no Postman."

---

## Bloco 2 — Demonstração da API via Postman (≈3 min)

Abra a coleção importada e execute na ordem abaixo. Deixe o painel **Testes** aberto para o espectador ver os asserts verdes.

| # | Requisição | O que falar enquanto executa |
| --- | --- | --- |
| 1 | `GET /filme` | "Listagem do catálogo — RF02. 200, 29 filmes, e os testes confirmam que cada item traz título, ano e capa. O destaque vem primeiro, que é o que vira o banner da home." |
| 2 | `GET /filme/1` | "Detalhe — RF03. É o que o modal consome: sinopse, gênero, duração, classificação indicativa, direção e o elenco completo." |
| 3 | `GET /filtro/filme?nome=drama` | "Busca — RF04. Filtra por gênero, devolve 8 resultados, e funciona com maiúscula ou acento porque a colação do MySQL não diferencia maiúscula de minúscula." |
| 4 | `GET /filtro/filme?nome=tropa` | "A mesma rota filtrando por título: um resultado — Tropa de Elite." |
| 5 | `GET /filtro/filme?nome=zzzz` | "Busca sem resultado devolve 200 com lista vazia, e não 404: é uma consulta, não um recurso. A interface usa isso para exibir o estado 'nenhum filme encontrado'." |
| 6 | `GET /filme/99999` | "Agora os erros. Id inexistente → 404, no mesmo formato de envelope." |
| 7 | `GET /filme/abc` | "Id não numérico → 400, antes de qualquer consulta ao banco." |
| 8 | `GET /filtro/filme` (sem parâmetro) | "Busca sem termo → 400, em vez de devolver o catálogo inteiro por engano." |
| 9 | `GET /rota-inexistente` | "Caminho fora do contrato cai no middleware global e devolve 404 padronizado — nada de HTML de erro do Express." |

### Fechamento do bloco

> "Todos os casos passaram: 9 requisições, 26 asserções, nenhuma falha — a média de resposta ficou em torno de 40 ms."

---

## Bloco 3 — Principais aprendizados e desafios (≈2 min)

Escolha 3 dos 5 abaixo (os dois primeiros são os mais fortes).

### 1. Recuperar o acesso ao MySQL sem perder dados

> "A primeira barreira foi que eu não lembrava a senha do root. Pelo procedimento oficial da MySQL, subi o servidor com `--skip-grant-tables`, dei `FLUSH PRIVILEGES` seguido de `ALTER USER` para definir uma nova senha e reiniciei o serviço — nenhum dado foi perdido, e o serviço voltou normal."

**Detalhe técnico que impressiona se citar:** com `--skip-grant-tables` o servidor desativa o TCP, e o `ALTER USER` é bloqueado com `ERROR 1290` até o `FLUSH PRIVILEGES` ser executado **na mesma sessão** — rodar o FLUSH numa conexão e o ALTER em outra derruba com `Access denied`. A saída foi conectar pelo *named pipe*.

### 2. Capas dos filmes sem depender de serviço externo

> "A spec pedia destaque visual para as capas, mas usar API de terceiros significaria chave, cota e link quebrado na hora da avaliação. Escrevi um gerador que cria um SVG por filme a partir do hash do título: gradiente na paleta azul-marinho da spec, quebra automática do título e o rótulo de ano e gênero. Hoje o projeto tem 58 artes versionadas no repositório e funciona offline."

### 3. Uma resposta de erro padronizada vale mais que try/catch espalhado

> "No começo cada rota tratava erro do seu jeito. Centralizei numa `ApiError` com o status junto da mensagem e num middleware que só é registrado depois das rotas — assim ele alcança qualquer exceção, inclusive as do Prisma, e o front lê sempre o mesmo envelope."

### 4. Decidir entre 200 e 404

> "Dúvida clássica: busca sem resultado é 404 ou 200? Concluí que é 200 com lista vazia, porque é uma consulta e não um recurso que exista ou não. O 404 ficou para recurso inexistente de verdade, como um id que não existe."

### 5. Ferramenta que exige terminal interativo

> "O `prisma migrate dev` recusa rodar em ambiente não interativo quando detecta mudança que exige confirmação. Recriei as migrations do zero num banco novo — é um dos motivos para versionar a migration junto do schema."

### 6. Histórico de commits que conta a história do projeto

> "Cada commit é atômico e compilável, com prefixo `feat`, `chore` ou `docs` e escopo. O histórico mostra a evolução na ordem em que o projeto foi feito — modelagem do banco, depois as rotas uma a uma, depois o tratamento de erro e por fim o seed."

---

## Fechamento (20 s)

> "O catálogo está completo e documentado no README, com os requisitos funcionais RF01 a RF05 cobertos pela API e pela interface: o vídeo de apresentação fixado na home, a grade e as trilhas do catálogo, o modal de detalhes e a busca em tempo real. Obrigado."

### Bônus, se sobrar tempo (30 s)

Abra `http://localhost:3000` e mostre em 30 segundos: o banner do destaque, uma trilha rolando, o clique abrindo o detalhe com elenco, e a busca filtrando o catálogo — tudo consumindo as mesmas três rotas que você acabou de demonstrar no Postman.

---

## Dicas de gravação

- Grave os blocos **separados** e junte na edição — é muito mais fácil repetir um bloco do que o vídeo inteiro.
- Fale **mostrando**: execute a requisição primeiro, deixe os testes verdes aparecerem, e só depois explique.
- Evite citar a senha do banco ou qualquer valor do `.env` no vídeo.
- Se algo travar, não delete a tomada: `npm run dev` em outra janela resolve quase tudo.
