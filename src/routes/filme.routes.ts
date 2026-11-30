import { Router } from 'express';
import { detalharFilme, filtrarFilmes, listarFilmes } from '../controllers/filme.controller';

export const filmeRouter = Router();

// GET /v1/controle-filmes/filme
filmeRouter.get('/filme', listarFilmes);

// GET /v1/controle-filmes/filme/:id
filmeRouter.get('/filme/:id', detalharFilme);

// GET /v1/controle-filmes/filtro/filme?nome=xxx
filmeRouter.get('/filtro/filme', filtrarFilmes);
