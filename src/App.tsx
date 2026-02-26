import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Footer from './components/footer/Footer';
import Navbar from './components/navbar/Navbar';
import Home from './pages/home/Home';
import DeletarCategorias from './components/categorias/deletarcategoria/DeletarCategorias';
import FormularioCategoria from './components/categorias/formulariocategoria/FormularioCategorias';
import ListaCategoria from './components/categorias/listacategoria/ListaCategorias';
import CardCategorias from './components/categorias/cardcategoria/CardCategorias';

function App() {
  
  return (
    <BrowserRouter>
      <Navbar />
      <div className="min-h-[80vh]">
        <Routes>
         
          <Route path="/" element={<Home />} />
          <Route path="/categorias" element={<ListaCategoria />} />
          <Route path="/categorias/nova" element={<FormularioCategoria />} />
          <Route path="/categorias/editar/:id" element={<FormularioCategoria />} />
          <Route path="/cardcategorias/:id" element={<CardCategorias />} />
          <Route path="/deletarcategoria/:id" element={<DeletarCategorias />} />

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
      <Footer />
    </BrowserRouter>
  );
}

export default App;