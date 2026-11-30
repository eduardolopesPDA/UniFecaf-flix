import { prisma } from '../config/prisma';

const comElenco = {
  include: {
    elenco: {
      select: { id: true, nome: true },
      orderBy: { id: 'asc' as const },
    },
  },
};

export const filmeModel = {
  listar: () => prisma.filme.findMany({ ...comElenco, orderBy: [{ destaque: 'desc' }, { titulo: 'asc' }] }),

  porId: (id: number) => prisma.filme.findUnique({ where: { id }, ...comElenco }),
};
