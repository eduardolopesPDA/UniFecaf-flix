import { RequestHandler } from 'express';
import { filmeModel } from '../models/filme.model';
import { ApiError } from '../errors/api-error';

const ok = (dados: unknown) => ({ ok: true, dados });

export const listarFilmes: RequestHandler = async (_req, res, next) => {
  try {
    res.status(200).json(ok(await filmeModel.listar()));
  } catch (erro) {
    next(erro);
  }
};

export const detalharFilme: RequestHandler = async (req, res, next) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      throw new ApiError(400, 'Identificador de filme inválido.');
    }

    const filme = await filmeModel.porId(id);

    if (!filme) {
      throw new ApiError(404, 'Filme não encontrado.');
    }

    res.status(200).json(ok(filme));
  } catch (erro) {
    next(erro);
  }
};
