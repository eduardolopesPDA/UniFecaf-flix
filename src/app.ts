import express from 'express';
import { apiRouter } from './routes';
import { errorHandler, rotaNaoEncontrada } from './middleware/error-handler';

export const app = express();

app.use(express.json());

app.use('/v1/controle-filmes', apiRouter);

app.use(rotaNaoEncontrada);
app.use(errorHandler);
