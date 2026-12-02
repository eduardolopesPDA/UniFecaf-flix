import { Link } from 'react-router-dom';
import './nao-encontrada.css';

export function NaoEncontrada() {
  return (
    <div className="container perdidos">
      <p className="perdidos__codigo">404</p>
      <h1 className="perdidos__titulo">Esse filme não está no acervo</h1>
      <p className="texto-corrido perdidos__texto">
        O endereço que você abriu não existe na UniFECAF Flix. Volte para a home e escolha um dos títulos em cartaz.
      </p>
      <Link className="botao botao--solido" to="/">
        Voltar para o início
      </Link>
    </div>
  );
}
