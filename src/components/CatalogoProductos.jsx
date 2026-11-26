import { useState, useEffect } from 'react';

const CatalogoProductos = () => {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Petición al endpoint de Spring Boot que cree en la Fase 1
    fetch('http://localhost:8080/api/productos')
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

  if (cargando) return <div style={{ padding: '2rem' }}>Cargando prendas desde el servidor...</div>;
  if (error) return <div style={{ padding: '2rem', color: 'red' }}>Error: {error}. Asegúrate de que Spring Boot esté encendido.</div>;

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <h2>Catálogo de Prendas</h2>
      <p>Mostrando las prendas conectadas directamente desde MySQL vía Spring Boot.</p>

      {productos.length === 0 ? (
        <p>No hay productos registrados en la base de datos todavía.</p>
      ) : (
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
          gap: '2rem', 
          marginTop: '2rem' 
        }}>
          {productos.map((producto) => (
            <div key={producto.idProducto} style={{ 
              border: '1px solid #e0e0e0', 
              padding: '1.5rem', 
              borderRadius: '8px', 
              background: '#fff',
              boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
            }}>
              <span style={{ fontSize: '0.75rem', color: '#888', textTransform: 'uppercase', letterSpacing: '1px' }}>
                SKU: {producto.sku}
              </span>
              <h3 style={{ margin: '0.5rem 0', fontSize: '1.2rem' }}>{producto.nombre}</h3>
              <p style={{ color: '#555', fontSize: '0.9rem', minHeight: '40px' }}>{producto.descripcion}</p>
              <div style={{ fontWeight: 'bold', fontSize: '1.1rem', color: '#111', margin: '1rem 0' }}>
                ${producto.precio}
              </div>
              {producto.categoria && (
                <span style={{ 
                  display: 'inline-block', 
                  background: '#f0f0f0', 
                  padding: '0.2rem 0.6rem', 
                  borderRadius: '4px', 
                  fontSize: '0.75rem',
                  color: '#333'
                }}>
                  {producto.categoria.nombre}
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CatalogoProductos;