import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import ListaCategorias from './components/ListaCategorias';
import CatalogoProductos from './components/CatalogoProductos';
import Carrito from './components/Carrito';
import DetalleProducto from './components/DetalleProducto';
import Hero from './components/Hero';
import AdminProductos from './components/AdminProductos';
import './App.css';

const Home = () => (
  <div style={{ backgroundColor: '#09090b', minHeight: '100vh', color: '#ffffff' }}>
    <Hero />
    <section
      id="categorias"
      style={{
        position: 'relative',
        padding: '6rem 2rem',
        maxWidth: '1200px',
        margin: '0 auto',
      }}
    >
      <div style={{ marginBottom: '2.5rem', textAlign: 'center', position: 'relative', zIndex: 10 }}>
        <span
          style={{
            color: '#a3e635',
            fontFamily: 'monospace',
            fontSize: '0.85rem',
            fontWeight: 'bold',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            display: 'block',
            marginBottom: '0.5rem',
          }}
        >
          COLECCIONES EXCLUSIVAS
        </span>
        <h2
          style={{
            margin: 0,
            fontSize: '2.5rem',
            fontWeight: '900',
            textTransform: 'uppercase',
            letterSpacing: '-0.02em',
            color: '#ffffff',
          }}
        >
          Explora por Categoría
        </h2>
      </div>
      
      {/* Contenedor con la imagen macro-det-1.jpg de fondo y texto forzado a blanco */}
      <div 
        style={{
          position: 'relative',
          backgroundColor: '#18181b',
          backgroundImage: `linear-gradient(rgba(9, 9, 11, 0.88), rgba(9, 9, 11, 0.88)), url('/img/macro-det-1.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          border: '1px solid #27272a',
          padding: '3rem 2.5rem',
          borderRadius: '6px',
          boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5)',
          zIndex: 1,
        }}
      >
        {/* Forzamos con un style interno que cualquier texto o enlace dentro sea blanco */}
        <div style={{ color: '#ffffff' }}>
          <style>{`
            #categorias * {
              color: #ffffff !important;
            }
            #categorias a:hover {
              color: #a3e635 !important;
            }
          `}</style>
          <ListaCategorias />
        </div>
      </div>
    </section>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <header
        style={{
          padding: '1.2rem 2rem',
          background: '#09090b',
          color: '#ffffff',
          borderBottom: '1px solid #27272a',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Link
          to="/"
          style={{
            color: '#ffffff',
            textDecoration: 'none',
            fontSize: '1.5rem',
            fontWeight: '900',
            letterSpacing: '0.12em',
          }}
        >
          KULT <span style={{ color: '#a3e635' }}>STUDIO</span>
        </Link>
        <span
          style={{
            fontSize: '0.75rem',
            fontFamily: 'monospace',
            color: '#a1a1aa',
          }}
        >
          EST. 2026 // URBAN ARCHIVE
        </span>
      </header>

      <nav
        style={{
          background: '#18181b',
          color: '#fff',
          padding: '0.85rem 2rem',
          display: 'flex',
          gap: '2rem',
          borderBottom: '2px solid #a3e635',
        }}
      >
        <Link
          to="/"
          style={{
            color: '#fff',
            textDecoration: 'none',
            fontWeight: '600',
            fontSize: '0.95rem',
          }}
        >
          Inicio / Categorías
        </Link>
        <Link
          to="/catalogo"
          style={{
            color: '#fff',
            textDecoration: 'none',
            fontWeight: '600',
            fontSize: '0.95rem',
          }}
        >
          Catálogo
        </Link>
        <Link
          to="/admin/productos"
          style={{ color: '#a1a1aa', textDecoration: 'none', fontSize: '0.85rem' }}
        >
          Administración
        </Link>
        <Link
          to="/carrito"
          style={{
            color: '#a3e635',
            textDecoration: 'none',
            fontWeight: '700',
            fontSize: '0.95rem',
            marginLeft: 'auto',
          }}
        >
          Carrito 🛒
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalogo" element={<CatalogoProductos />} />
        <Route path="/producto/:id" element={<DetalleProducto />} />
        <Route path="/carrito" element={<Carrito />} />
        <Route path="/admin/productos" element={<AdminProductos />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;