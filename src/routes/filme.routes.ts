import { Router } from 'express';
import { listarFilmes } from '../controllers/filme.controller';

export const filmeRouter = Router();

// GET /v1/controle-filmes/filme
filmeRouter.get('/filme', listarFilmes);
