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
  {
    titulo: 'Titanic',
    ano: 1997,
    sinopse:
      'Um pintor boêmio e a herdeira de uma família rica se apaixonam a bordo do transatlântico, que parte para sua viagem inaugural direto para um encontro com o destino.',
    duracaoMin: 195,
    classificacao: '14',
    genero: 'Romance',
    diretor: 'James Cameron',
    elenco: ['Leonardo DiCaprio', 'Kate Winslet', 'Billy Zane', 'Gloria Stuart'],
  },
  {
    titulo: 'Inception',
    ano: 2010,
    sinopse:
      'Um ladrão que rouba segredos subindo para a mente alheia é convencido a executar a tarefa inversa: plantar uma ideia na cabeça de um alvo.',
    duracaoMin: 148,
    classificacao: '14',
    genero: 'Ficção Científica',
    diretor: 'Christopher Nolan',
    elenco: ['Leonardo DiCaprio', 'Joseph Gordon-Levitt', 'Elliot Page', 'Tom Hardy', 'Cillian Murphy'],
  },
  {
    titulo: 'O Cavaleiro das Trevas',
    ano: 2008,
    sinopse:
      'Batman precisa colocar para fora os criminosos de Gotham com a ajuda do tenente Gordon, enquanto um criminoso sem qualquer código moral espalha o caos na cidade.',
    duracaoMin: 152,
    classificacao: '14',
    genero: 'Ação',
    diretor: 'Christopher Nolan',
    elenco: ['Christian Bale', 'Heath Ledger', 'Aaron Eckhart', 'Gary Oldman', 'Maggie Gyllenhaal'],
  },
  {
    titulo: 'Pulp Fiction',
    ano: 1994,
    sinopse:
      'As vidas de dois assassinos de aluguel, a esposa de um gângster e um lutador se entrelaçam em quatro histórias de violência e humor negro em Los Angeles.',
    duracaoMin: 154,
    classificacao: '18',
    genero: 'Crime',
    diretor: 'Quentin Tarantino',
    elenco: ['John Travolta', 'Uma Thurman', 'Samuel L. Jackson', 'Bruce Willis'],
  },
  {
    titulo: 'Parasita',
    ano: 2019,
    sinopse:
      'A família pobre Kim se infiltra, um membro por vez, na casa dos ricos Park até que um segredo enterrado no subsolo muda o plano de todos.',
    duracaoMin: 132,
    classificacao: '16',
    genero: 'Suspense',
    diretor: 'Bong Joon-ho',
    elenco: ['Song Kang-ho', 'Lee Sun-kyun', 'Cho Yeo-jeong', 'Choi Woo-shik', 'Park So-dam'],
  },
  {
    titulo: 'Interstellar',
    ano: 2014,
    sinopse:
      'Com a Terra esgotada, um ex-piloto deixa a filha para trás e atravessa um buraco de minhoca em busca de um novo lar para a humanidade.',
    duracaoMin: 169,
    classificacao: '14',
    genero: 'Ficção Científica',
    diretor: 'Christopher Nolan',
    elenco: ['Matthew McConaughey', 'Anne Hathaway', 'Jessica Chastain', 'Michael Caine'],
  },
  {
    titulo: 'O Senhor dos Anéis: A Sociedade do Anel',
    ano: 2001,
    sinopse:
      'Um hobbit recebe a missão de levar um anel capaz de dominar a Terra-média até a Montanha da Perdição, escoltado por uma frágil sociedade de aliados.',
    duracaoMin: 178,
    classificacao: '14',
    genero: 'Fantasia',
    diretor: 'Peter Jackson',
    elenco: ['Elijah Wood', 'Ian McKellen', 'Viggo Mortensen', 'Cate Blanchett', 'Orlando Bloom'],
  },
  {
    titulo: 'Forrest Gump',
    ano: 1994,
    sinopse:
      'Um homem simples do Alabama testemunha e influencia acontecimentos históricos dos Estados Unidos, sem nunca deixar de esperar pelo amor de sua infância.',
    duracaoMin: 142,
    classificacao: '12',
    genero: 'Drama',
    diretor: 'Robert Zemeckis',
    elenco: ['Tom Hanks', 'Robin Wright', 'Gary Sinise', 'Mykelti Williamson'],
  },
  {
    titulo: 'O Clube da Luta',
    ano: 1999,
    sinopse:
      'Um funcionário insone e um vendedor de sabonetes fundam um clube clandestino de lutas que escapa do controle e se transforma em algo muito maior.',
    duracaoMin: 139,
    classificacao: '18',
    genero: 'Drama',
    diretor: 'David Fincher',
    elenco: ['Brad Pitt', 'Edward Norton', 'Helena Bonham Carter', 'Meat Loaf'],
  },
  {
    titulo: 'Toy Story',
    ano: 1995,
    sinopse:
      'Os brinquedos do quarto de Andy vivem em paz até que um novo favorito chega e ameaça a posição de Woody entre os colegas de estante.',
    duracaoMin: 81,
    classificacao: 'L',
    genero: 'Animação',
    diretor: 'John Lasseter',
    elenco: ['Tom Hanks', 'Tim Allen', 'Don Rickles', 'John Ratzenberger'],
  },
  {
    titulo: 'Harry Potter e a Pedra Filosofal',
    ano: 2001,
    sinopse:
      'Ao completar 11 anos, um órfão descobre que é bruxo e entra na Escola de Magia e Bruxaria de Hogwarts, onde uma pedra lendária esconde um grande perigo.',
    duracaoMin: 152,
    classificacao: '10',
    genero: 'Fantasia',
    diretor: 'Chris Columbus',
    elenco: ['Daniel Radcliffe', 'Rupert Grint', 'Emma Watson', 'Alan Rickman', 'Maggie Smith'],
  },
  {
    titulo: 'Joker',
    ano: 2019,
    sinopse:
      'Um comediante de stand-up fracassado, entregue ao caos de Gotham, se transforma no criminoso mais temido da cidade enquanto questiona a ordem social.',
    duracaoMin: 122,
    classificacao: '16',
    genero: 'Crime',
    diretor: 'Todd Phillips',
    elenco: ['Joaquin Phoenix', 'Robert De Niro', 'Zazie Beetz', 'Frances Conroy'],
  },
  {
    titulo: 'Matrix',
    ano: 1999,
    sinopse:
      'Um programador descobre que a realidade que conhece é uma simulação criada por máquinas e passa a lutar ao lado de rebeldes para libertar a humanidade.',
    duracaoMin: 136,
    classificacao: '14',
    genero: 'Ficção Científica',
    diretor: 'Lana Wachowski, Lilly Wachowski',
    elenco: ['Keanu Reeves', 'Laurence Fishburne', 'Carrie-Anne Moss', 'Hugo Weaving'],
  },
  {
    titulo: 'Gladiador',
    ano: 2000,
    sinopse:
      'Um general romano traído e vendido como escravo luta no Coliseu para retornar a Roma e vingar a família assassinada pelo imperador.',
    duracaoMin: 155,
    classificacao: '16',
    genero: 'Ação',
    diretor: 'Ridley Scott',
    elenco: ['Russell Crowe', 'Joaquin Phoenix', 'Connie Nielsen', 'Oliver Reed'],
  },
  {
    titulo: 'Duna',
    ano: 2021,
    sinopse:
      'Herdeiro de uma casa nobre, Paul Atreides viaja para o deserto de Arrakis, mundo da especiaria mais valiosa do universo, onde conspirações cercam sua família.',
    duracaoMin: 155,
    classificacao: '14',
    genero: 'Ficção Científica',
    diretor: 'Denis Villeneuve',
    elenco: ['Timothée Chalamet', 'Rebecca Ferguson', 'Oscar Isaac', 'Zendaya', 'Jason Momoa'],
  },
  {
    titulo: 'Oppenheimer',
    ano: 2023,
    sinopse:
      'A trajetória do físico que liderou o projeto que construiu a primeira bomba atômica e depois teve de enfrentar as consequências de sua criação.',
    duracaoMin: 180,
    classificacao: '16',
    genero: 'Biografia',
    diretor: 'Christopher Nolan',
    elenco: ['Cillian Murphy', 'Emily Blunt', 'Robert Downey Jr.', 'Matt Damon', 'Florence Pugh'],
  },
  {
    titulo: 'Os Vingadores',
    ano: 2012,
    sinopse:
      'Super-heróis muito diferentes são convocados pela S.H.I.E.L.D. para impedir que um grupo terrorista consiga uma arma capaz de destruir o mundo.',
    duracaoMin: 143,
    classificacao: '12',
    genero: 'Ação',
    diretor: 'Joss Whedon',
    elenco: ['Robert Downey Jr.', 'Chris Evans', 'Scarlett Johansson', 'Mark Ruffalo', 'Jeremy Renner'],
  },
  {
    titulo: 'Shrek',
    ano: 2001,
    sinopse:
      'Um ogro de vida tranquila vê seu pântano invadido por criaturas descartadas pelo rei e parte em uma missão para resgatar a princesa Fiona.',
    duracaoMin: 90,
    classificacao: '10',
    genero: 'Animação',
    diretor: 'Andrew Adamson, Vicky Jenson',
    elenco: ['Mike Myers', 'Eddie Murphy', 'Cameron Diaz', 'John Lithgow'],
  },
  {
    titulo: 'Up: Um Balão de Aventuras',
    ano: 2009,
    sinopse:
      'Um viúvo de 78 anos enche milhares de balões para voar até a selva sul-americana, descobrindo que um escoteiro embarcou junto na aventura.',
    duracaoMin: 96,
    classificacao: 'L',
    genero: 'Animação',
    diretor: 'Pete Docter',
    elenco: ['Edward Asner', 'Jordan Nagai', 'Christopher Plummer'],
  },
  {
    titulo: 'A Viagem de Chihiro',
    ano: 2001,
    sinopse:
      'Uma menina de 10 anos fica presa em um mundo de espíritos e precisa trabalhar em uma casa de banhos mágica para salvar os pais transformados em porcos.',
    duracaoMin: 125,
    classificacao: '10',
    genero: 'Animação',
    diretor: 'Hayao Miyazaki',
    elenco: ['Rumi Hiiragi', 'Miyu Irino', 'Mari Natsuki', 'Takashi Naito'],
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
