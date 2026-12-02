import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { apiRouter } from './routes';
import { errorHandler, rotaNaoEncontrada } from './middleware/error-handler';

export const app = express();

app.use(express.json());

// Contrato da API (RF02, RF03, RF04 e RF05)
app.use('/v1/controle-filmes', apiRouter);

// Artes geradas pelo seed: banners e posters ficam na raiz
app.use(express.static(path.join(__dirname, '..', 'public')));

// Build do frontend (web/dist), quando existe
const raizWeb = path.join(__dirname, '..', 'web', 'dist');
const indexWeb = path.join(raizWeb, 'index.html');

if (fs.existsSync(indexWeb)) {
  app.use(express.static(raizWeb));

  // SPA: qualquer rota de página devolve o index.html.
  // Excetos: a API (/v1), arquivos com extensão e pedidos que não aceitam HTML.
  app.get('*', (req, res, next) => {
    const aceita = req.headers.accept ?? '';

    if (req.path.startsWith('/v1/')) return next();
    if (path.extname(req.path)) return next();
    if (!aceita.includes('text/html') && !aceita.includes('*/*')) return next();

    res.sendFile(indexWeb);
  });
}

app.use(rotaNaoEncontrada);
app.use(errorHandler);
