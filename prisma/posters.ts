import fs from 'node:fs';
import path from 'node:path';

export function slugify(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const PALETAS: Array<[string, string, string]> = [
  ['#050E1D', '#0A192F', '#0056B3'],
  ['#0A192F', '#0056B3', '#4DA3FF'],
  ['#050E1D', '#0056B3', '#007BFF'],
  ['#011627', '#0A192F', '#007BFF'],
  ['#050E1D', '#002952', '#007BFF'],
  ['#0A192F', '#003A75', '#7FC0FF'],
];

function hash(texto: string): number {
  let h = 0;
  for (let i = 0; i < texto.length; i += 1) {
    h = (h * 31 + texto.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

function esc(texto: string): string {
  const a = '&';
  return texto
    .split(a)
    .join(a + 'amp;')
    .split('<')
    .join(a + 'lt;')
    .split('>')
    .join(a + 'gt;');
}

function quebrar(texto: string, maxPorLinha: number, maxLinhas: number): string[] {
  const palavras = texto.split(' ');
  const linhas: string[] = [];
  let atual = '';

  for (const palavra of palavras) {
    const teste = atual ? `${atual} ${palavra}` : palavra;
    if (teste.length > maxPorLinha && atual) {
      linhas.push(atual);
      atual = palavra;
      if (linhas.length === maxLinhas - 1) break;
    } else {
      atual = teste;
    }
  }

  if (atual && linhas.length < maxLinhas) linhas.push(atual);
  return linhas;
}

export function svgPoster(titulo: string, ano: number, genero: string, slug: string): string {
  const [fundo, meio, destaque] = PALETAS[hash(slug) % PALETAS.length];
  const rotulo = titulo.toUpperCase();
  const linhas = quebrar(rotulo, 15, 3);
  const texto = linhas
    .map(
      (linha, i) =>
        `<text x="32" y="${380 + i * 46}" fill="#FFFFFF" font-family="Segoe UI, Arial, sans-serif" font-size="40" font-weight="700" letter-spacing="1">${esc(linha)}</text>`,
    )
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="600" viewBox="0 0 400 600" role="img" aria-label="${esc(titulo)}">
  <defs>
    <linearGradient id="f${slug}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${fundo}"/>
      <stop offset="55%" stop-color="${meio}"/>
      <stop offset="100%" stop-color="${destaque}"/>
    </linearGradient>
    <linearGradient id="s${slug}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#000000" stop-opacity="0"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0.65"/>
    </linearGradient>
  </defs>
  <rect width="400" height="600" fill="url(#f${slug})"/>
  <circle cx="${300 + (hash(slug) % 60)}" cy="120" r="150" fill="#FFFFFF" opacity="0.06"/>
  <circle cx="60" cy="500" r="110" fill="#FFFFFF" opacity="0.05"/>
  <path d="M0 240 L400 60 L400 160 L0 340 Z" fill="#FFFFFF" opacity="0.05"/>
  <rect x="0" y="300" width="400" height="300" fill="url(#s${slug})"/>
  <g fill="#FFFFFF" opacity="0.35">
    <circle cx="32" cy="32" r="4"/><circle cx="50" cy="32" r="4"/><circle cx="68" cy="32" r="4"/><circle cx="86" cy="32" r="4"/>
  </g>
  <text x="32" y="52" fill="${destaque}" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="700" letter-spacing="3">UNIFECAF FLIX</text>
  ${texto}
  <text x="32" y="${400 + linhas.length * 46}" fill="#CBD5E1" font-family="Segoe UI, Arial, sans-serif" font-size="18" letter-spacing="1">${ano} · ${esc(genero)}</text>
  <rect x="32" y="540" width="60" height="4" fill="${destaque}"/>
</svg>
`;
}

export function svgBanner(titulo: string, ano: number, genero: string, slug: string): string {
  const [fundo, meio, destaque] = PALETAS[hash(slug) % PALETAS.length];

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="640" viewBox="0 0 1600 640" role="img" aria-label="${esc(titulo)}">
  <defs>
    <linearGradient id="bf${slug}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${fundo}"/>
      <stop offset="50%" stop-color="${meio}"/>
      <stop offset="100%" stop-color="${destaque}"/>
    </linearGradient>
    <linearGradient id="bv${slug}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${fundo}" stop-opacity="0.96"/>
      <stop offset="65%" stop-color="${fundo}" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="${fundo}" stop-opacity="0.1"/>
    </linearGradient>
  </defs>
  <rect width="1600" height="640" fill="url(#bf${slug})"/>
  <circle cx="1200" cy="180" r="320" fill="#FFFFFF" opacity="0.06"/>
  <path d="M700 640 L1600 120 L1600 300 L900 640 Z" fill="#FFFFFF" opacity="0.05"/>
  <rect width="1600" height="640" fill="url(#bv${slug})"/>
  <text x="90" y="300" fill="${destaque}" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="700" letter-spacing="6">UNIFECAF FLIX · DESTAQUE</text>
  <text x="90" y="380" fill="#FFFFFF" font-family="Segoe UI, Arial, sans-serif" font-size="64" font-weight="700">${esc(titulo)}</text>
  <text x="90" y="440" fill="#CBD5E1" font-family="Segoe UI, Arial, sans-serif" font-size="24">${ano} · ${esc(genero)}</text>
</svg>
`;
}

export function gerarArquivos(
  raiz: string,
  itens: Array<{ slug: string; titulo: string; ano: number; genero: string }>,
): void {
  const posters = path.join(raiz, 'public', 'posters');
  const banners = path.join(raiz, 'public', 'banners');
  fs.mkdirSync(posters, { recursive: true });
  fs.mkdirSync(banners, { recursive: true });

  for (const item of itens) {
    fs.writeFileSync(path.join(posters, `${item.slug}.svg`), svgPoster(item.titulo, item.ano, item.genero, item.slug), 'utf8');
    fs.writeFileSync(path.join(banners, `${item.slug}.svg`), svgBanner(item.titulo, item.ano, item.genero, item.slug), 'utf8');
  }
}
