import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import ListaCategorias from './components/ListaCategorias';
import CatalogoProductos from './components/CatalogoProductos'; // <--- Importo el catálogo
import './App.css';

// Componente para la pagina de inicio (Home) que ya tenia
const Home = () => (
  <div style={{ padding: '2rem' }}>
    <h2>Bienvenido a la Tienda</h2>
    <ListaCategorias />
  </div>
);

// Componente para el carrito
const Carrito = () => (
  <div style={{ padding: '2rem' }}>
    <h2>Carrito de Compras</h2>
    <p>Tus prendas seleccionadas aparecerán aquí.</p>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <header style={{ padding: '1rem 2rem', background: '#fff', borderBottom: '1px solid #ddd' }}>
        <h1 style={{ margin: 0 }}>KULT STUDIO</h1>
      </header>

      <nav style={{ background: '#111', color: '#fff', padding: '1rem 2rem', display: 'flex', gap: '2rem' }}>
        <Link to="/" style={{ color: '#fff', textDecoration: 'none' }}>Inicio / Categorías</Link>
        <Link to="/catalogo" style={{ color: '#fff', textDecoration: 'none' }}>Catálogo</Link>
        <Link to="/carrito" style={{ color: '#fff', textDecoration: 'none' }}>Carrito 🛒</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalogo" element={<CatalogoProductos />} /> {/* <--- Usamos el componente aquí */}
        <Route path="/carrito" element={<Carrito />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;