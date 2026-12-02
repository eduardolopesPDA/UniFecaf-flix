import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './componentes/Layout';
import { Home } from './paginas/Home';
import { Catalogo } from './paginas/Catalogo';
import { Detalhe } from './paginas/Detalhe';
import { NaoEncontrada } from './paginas/NaoEncontrada';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/filmes" element={<Catalogo />} />
          <Route path="/filmes/:id" element={<Detalhe />} />
          <Route path="*" element={<NaoEncontrada />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
