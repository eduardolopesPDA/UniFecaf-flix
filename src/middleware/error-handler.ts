import { ErrorRequestHandler, RequestHandler } from 'express';
import { Prisma } from '@prisma/client';
import { ApiError } from '../errors/api-error';

const padrao = (codigo: number, mensagem: string) => ({ ok: false, erro: { codigo, mensagem } });

export const rotaNaoEncontrada: RequestHandler = (_req, res) => {
  res.status(404).json(padrao(404, 'Rota não encontrada.'));
};

export const errorHandler: ErrorRequestHandler = (erro, _req, res, _next) => {
  if (erro instanceof ApiError) {
    res.status(erro.status).json(padrao(erro.status, erro.message));
    return;
  }

  if (erro instanceof Prisma.PrismaClientKnownRequestError && erro.code === 'P2025') {
    res.status(404).json(padrao(404, 'Registro não encontrado.'));
    return;
  }

  console.error(erro);
  res.status(500).json(padrao(500, 'Erro interno ao processar a requisição.'));
};
