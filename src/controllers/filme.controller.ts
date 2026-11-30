import { RequestHandler } from 'express';
import { filmeModel } from '../models/filme.model';

const ok = (dados: unknown) => ({ ok: true, dados });

export const listarFilmes: RequestHandler = async (_req, res, next) => {
  try {
    res.status(200).json(ok(await filmeModel.listar()));
  } catch (erro) {
    next(erro);
  }
};
