import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { apiUrl } from '../config/api.js';

const CatalogoProductos = () => {
  const [productos, setProductos] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  
  const [searchParams] = useSearchParams();
  const categoriaSeleccionada = searchParams.get('categoria');

  useEffect(() => {
    fetch(apiUrl('/api/productos'))
      .then((response) => {
        if (!response.ok) {
          throw new Error('No se pudo conectar con el servidor backend');
        }
        return response.json();
      })
      .then((data) => {
        setProductos(data);
        setCargando(false);
      })
      .catch((err) => {
        setError(err.message);
        setCargando(false);
      });
  }, []);

  const agregarAlCarrito = (producto) => {
    const carritoActual = JSON.parse(localStorage.getItem('kult_carrito')) || [];
    const index = carritoActual.findIndex(item => item.idProducto === producto.idProducto);
    
    if (index >= 0) {
      carritoActual[index].cantidad = (carritoActual[index].cantidad || 1) + 1;
    } else {
      carritoActual.push({ ...producto, cantidad: 1 });
    }

    localStorage.setItem('kult_carrito', JSON.stringify(carritoActual));
    alert(`¡"${producto.nombre}" agregado al carrito con éxito! 🛒`);
  };

  const productosFiltrados = productos.filter((producto) => {
    const coincideBusqueda = 
      producto.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      producto.sku.toLowerCase().includes(busqueda.toLowerCase());

    const coincideCategoria = categoriaSeleccionada 
      ? producto.categoriaNombre && producto.categoriaNombre.toLowerCase() === categoriaSeleccionada.toLowerCase()
      : true;

    return coincideBusqueda && coincideCategoria;
  });

  if (cargando) return <div style={{ padding: '2rem' }}>Cargando prendas desde el servidor...</div>;
  if (error) return <div style={{ padding: '2rem', color: 'red' }}>Error: {error}. Asegúrate de que Spring Boot esté encendido.</div>;

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <h2>Catálogo de Prendas</h2>
      
      {categoriaSeleccionada && (
        <p style={{ color: '#555', fontStyle: 'italic' }}>
          Filtrando por categoría: <strong>{categoriaSeleccionada}</strong>{' '}
          (<Link to="/catalogo" style={{ color: '#111' }}>Ver todas</Link>)
        </p>
      )}

      <div style={{ margin: '1.5rem 0' }}>
        <input
          type="text"
          placeholder="🔍 Buscar por nombre o SKU..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          style={{
            width: '100%',
            maxWidth: '400px',
            padding: '0.8rem 1rem',
            borderRadius: '4px',
            border: '1px solid #ccc',
            fontSize: '1rem'
          }}
        />
      </div>

      {productosFiltrados.length === 0 ? (
        <p style={{ marginTop: '2rem', color: '#666' }}>No se encontraron prendas para esta selección.</p>
      ) : (
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
          gap: '2rem', 
          marginTop: '2rem' 
        }}>
          {productosFiltrados.map((producto) => (
            <div key={producto.idProducto} style={{ 
              border: '1px solid #e0e0e0', 
              borderRadius: '8px', 
              background: '#fff',
              boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              overflow: 'hidden'
            }}>
              <Link to={`/producto/${producto.idProducto}`} style={{ display: 'block', width: '100%', height: '300px', background: '#f5f5f5' }}>
                <img 
                  src={producto.imagen || 'https://via.placeholder.com/300x300?text=KULT+STUDIO'} 
                  alt={producto.nombre} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </Link>

              <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1, justifyContent: 'space-between' }}>
                <div>
                  <span style={{ fontSize: '0.75rem', color: '#888', textTransform: 'uppercase', letterSpacing: '1px' }}>
                    SKU: {producto.sku}
                  </span>
                  <Link to={`/producto/${producto.idProducto}`} style={{ textDecoration: 'none', color: '#111' }}>
                    <h3 style={{ margin: '0.5rem 0', fontSize: '1.2rem' }}>{producto.nombre}</h3>
                  </Link>
                  <p style={{ color: '#555', fontSize: '0.9rem', minHeight: '40px' }}>{producto.descripcion}</p>
                  <div style={{ fontWeight: 'bold', fontSize: '1.1rem', color: '#111', margin: '1rem 0' }}>
                    ${producto.precio} COP
                  </div>
                </div>

                <div>
                  {producto.categoriaNombre && (
                    <span style={{ 
                      display: 'inline-block', 
                      background: '#f0f0f0', 
                      padding: '0.2rem 0.6rem', 
                      borderRadius: '4px', 
                      fontSize: '0.75rem',
                      color: '#333',
                      marginBottom: '1rem'
                    }}>
                      {producto.categoriaNombre}
                    </span>
                  )}
                  
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <Link
                      to={`/producto/${producto.idProducto}`}
                      style={{
                        flex: 1,
                        textAlign: 'center',
                        border: '1px solid #111',
                        color: '#111',
                        textDecoration: 'none',
                        padding: '0.8rem 0.5rem',
                        borderRadius: '4px',
                        fontWeight: 'bold',
                        fontSize: '0.85rem'
                      }}
                    >
                      VER DETALLE
                    </Link>

                    <button
                      onClick={() => agregarAlCarrito(producto)}
                      style={{
                        flex: 1,
                        background: '#111',
                        color: '#fff',
                        border: 'none',
                        padding: '0.8rem 0.5rem',
                        borderRadius: '4px',
                        fontWeight: 'bold',
                        fontSize: '0.85rem',
                        cursor: 'pointer'
                      }}
                    >
                      + CARRITO
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CatalogoProductos;