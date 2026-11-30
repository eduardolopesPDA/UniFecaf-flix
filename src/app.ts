import express from 'express';
import path from 'node:path';
import { apiRouter } from './routes';
import { errorHandler, rotaNaoEncontrada } from './middleware/error-handler';

export const app = express();

app.use(express.json());

app.use('/v1/controle-filmes', apiRouter);

app.use(express.static(path.join(__dirname, '..', 'public')));

app.use(rotaNaoEncontrada);
app.use(errorHandler);
