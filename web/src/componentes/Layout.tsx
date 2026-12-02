import { useEffect } from 'react';
import { NavLink, Outlet, Link, useLocation } from 'react-router-dom';
import './layout.css';

const LINKS = [
  { para: '/', rotulo: 'Início' },
  { para: '/filmes', rotulo: 'Catálogo' },
];

function Marca() {
  return (
    <Link to="/" className="marca" aria-label="UniFECAF Flix, ir para o início">
      <span className="marca__uni">UniFECAF</span>
      {/* NBSP: espaço visível que não é recortado — o nome acessível precisa
          conter o texto visível ("UniFECAF Flix") */}
      <span className="marca__flix">{'\u00A0'}Flix</span>
    </Link>
  );
}

function Cabecalho() {
  return (
    <header className="cabecalho">
      <div className="container cabecalho__interno">
        <Marca />
        <nav className="cabecalho__nav" aria-label="Navegação principal">
          {LINKS.map((link) => (
            <NavLink
              key={link.para}
              to={link.para}
              end={link.para === '/'}
              className={({ isActive }) => (isActive ? 'cabecalho__link cabecalho__link--ativo' : 'cabecalho__link')}
            >
              {link.rotulo}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Rodape() {
  return (
    <footer className="rodape">
      <div className="container rodape__interno">
        <div>
          <Marca />
          <p className="rodape__nota">
            Catálogo acadêmico da UniFECAF. Títulos, fichas técnicas e imagens vêm da API do projeto.
          </p>
        </div>
        <nav className="rodape__nav" aria-label="Navegação do rodapé">
          {LINKS.map((link) => (
            <Link key={link.para} to={link.para} className="rodape__link">
              {link.rotulo}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}

export function Layout() {
  const { pathname } = useLocation();

  // Toda troca de rota volta para o topo da página.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return (
    <div className="app">
      <a className="pular-conteudo" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Cabecalho />
      <main id="conteudo" className="conteudo">
        <Outlet />
      </main>
      <Rodape />
    </div>
  );
}
