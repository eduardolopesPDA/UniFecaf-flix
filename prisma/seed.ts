import path from 'node:path';
import { PrismaClient } from '@prisma/client';
import { gerarArquivos, slugify } from './posters';

const prisma = new PrismaClient();

type FilmeSeed = {
  titulo: string;
  ano: number;
  sinopse: string;
  duracaoMin: number;
  classificacao: string;
  genero: string;
  diretor: string;
  elenco: string[];
  destaque?: boolean;
};

const CATALOGO: FilmeSeed[] = [
  {
    titulo: 'Ainda Estou Aqui',
    ano: 2024,
    sinopse:
      'No auge da ditadura militar brasileira, a prisão arbitrária de Rubens Paiva transforma sua família em símbolo de resistência e de luto.',
    duracaoMin: 135,
    classificacao: '14',
    genero: 'Drama',
    diretor: 'Walter Salles',
    elenco: ['Fernanda Torres', 'Selton Mello', 'Bento Ribeiro', 'Gabriel Leone', 'Maria Manoella'],
    destaque: true,
  },
  {
    titulo: 'Cidade de Deus',
    ano: 2002,
    sinopse:
      'Buscapé, jovem que sonha em ser fotógrafo, cresce em um dos bairros mais violentos do Rio e acompanha a ascensão de um pequeno traficante que toma o controle da comunidade.',
    duracaoMin: 130,
    classificacao: '14',
    genero: 'Drama',
    diretor: 'Fernando Meirelles',
    elenco: ['Alexandre Rodrigues', 'Leandro Firmino', 'Matheus Nachtergaele', 'Seu Jorge', 'Alice Braga'],
  },
  {
    titulo: 'Central do Brasil',
    ano: 1998,
    sinopse:
      'Dona Ana escreve cartas para analfabetos na estação Central do Brasil e passa a cuidar de Josué, menino órfão que parte com ela rumo ao interior em busca do pai.',
    duracaoMin: 110,
    classificacao: '12',
    genero: 'Drama',
    diretor: 'Walter Salles',
    elenco: ['Fernanda Montenegro', 'Marília Pêra', 'Vinícius de Oliveira', 'Soares Moreira'],
  },
  {
    titulo: 'O Auto da Compadecida',
    ano: 2000,
    sinopse:
      'No sertão nordestino, os picaretas Chico e João Grilo sobrevivem de golpes até que uma briga com o beato e o cangaceiro Cobra-Ceca os coloca diante da Lei.',
    duracaoMin: 104,
    classificacao: '12',
    genero: 'Comédia',
    diretor: 'Guel Arraes',
    elenco: ['Matheus Nachtergaele', 'Selton Mello', 'Camila Pitanga', 'Rogério Márcio', 'Fernanda Montenegro'],
  },
  {
    titulo: 'Tropa de Elite',
    ano: 2007,
    sinopse:
      'O capitão Nascimento, comandante de uma tropa de elite do Rio, procura um substituto para sua vaga enquanto tenta conter o tráfico e a pressão da corregedoria.',
    duracaoMin: 115,
    classificacao: '18',
    genero: 'Ação',
    diretor: 'José Padilha',
    elenco: ['Wagner Moura', 'Caio Blat', 'André Ramiro', 'Milhem Cortaz', 'Fernanda de Freitas'],
  },
  {
    titulo: 'Bacurau',
    ano: 2019,
    sinopse:
      'Após a morte da matriarca Carmelita, os moradores da vila de Bacurau descobrem que a cidade sumiu dos mapas e que estranhos visitantes passam a caçar seus habitantes.',
    duracaoMin: 131,
    classificacao: '16',
    genero: 'Suspense',
    diretor: 'Kleber Mendonça Filho, Juliano Dornelles',
    elenco: ['Sônia Braga', 'Bárbara Colen', 'Udo Kier', 'Silvero Pereira', 'Thomas Aquino'],
  },
  {
    titulo: 'Que Horas Ela Volta?',
    ano: 2015,
    sinopse:
      'Val, empregada que criou os filhos da família como se fossem seus, vê sua rotina mudar quando a filha que deixou para trás chega à casa dos patrões em busca de futuro.',
    duracaoMin: 111,
    classificacao: '12',
    genero: 'Drama',
    diretor: 'Anna Muylaert',
    elenco: ['Regina Casé', 'Camila Márdila', 'Michel Joelsas', 'Lorenço'],
  },
  {
    titulo: 'Aquarius',
    ano: 2016,
    sinopse:
      'Clara, viúva de 65 anos, recusa-se a vender seu apartamento para uma construtora e passa a ser pressionada por funcionários contratados para assustá-la.',
    duracaoMin: 132,
    classificacao: '14',
    genero: 'Drama',
    diretor: 'Kleber Mendonça Filho',
    elenco: ['Sônia Braga', 'Maeve Jinkings', 'Michel Joelsas', 'Carla Ribas'],
  },
  {
    titulo: 'Cidade dos Homens',
    ano: 2007,
    sinopse:
      'Douglas e Acerola, amigos de uma comunidade carioca, enfrentam o alistamento militar, a fome e a violência enquanto procuram os pais e um lugar no mundo.',
    duracaoMin: 90,
    classificacao: '14',
    genero: 'Drama',
    diretor: 'Paulo Morelli',
    elenco: ['Lázaro Ramos', 'Seu Jorge', 'Milhem Cortaz', 'Ferrugem'],
  },
];

async function main(): Promise<void> {
  const itens = CATALOGO.map((filme) => ({
    slug: slugify(filme.titulo),
    titulo: filme.titulo,
    ano: filme.ano,
    genero: filme.genero,
  }));

  gerarArquivos(path.join(__dirname, '..'), itens);

  for (const filme of CATALOGO) {
    const slug = slugify(filme.titulo);
    const { elenco, destaque = false, ...dados } = filme;
    const imagens = {
      posterUrl: `/posters/${slug}.svg`,
      bannerUrl: `/banners/${slug}.svg`,
    };

    await prisma.filme.upsert({
      where: { titulo: filme.titulo },
      update: { ...dados, ...imagens, destaque },
      create: {
        ...dados,
        ...imagens,
        destaque,
        elenco: {
          connectOrCreate: elenco.map((nome) => ({
            where: { nome },
            create: { nome },
          })),
        },
      },
    });
  }

  const total = await prisma.filme.count();
  const artistas = await prisma.artista.count();
  console.log(`Seed concluído: ${total} filmes e ${artistas} artistas no catálogo.`);
}

main()
  .catch((erro) => {
    console.error('Falha no seed:', erro);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
