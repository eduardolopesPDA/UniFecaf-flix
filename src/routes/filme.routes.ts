import { Router } from 'express';
import { detalharFilme, listarFilmes } from '../controllers/filme.controller';

export const filmeRouter = Router();

// GET /v1/controle-filmes/filme
filmeRouter.get('/filme', listarFilmes);

// GET /v1/controle-filmes/filme/:id
filmeRouter.get('/filme/:id', detalharFilme);
