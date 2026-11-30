import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { apiUrl } from '../config/api.js';

const DetalleProducto = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(apiUrl(`/api/productos/${id}`))
      .then((res) => {
        if (!res.ok) throw new Error('No se pudo cargar el detalle del producto');
        return res.json();
      })
      .then((data) => {
        setProducto(data);
        setCargando(false);
      })
      .catch((err) => {
        setError(err.message);
        setCargando(false);
      });
  }, [id]);

  const agregarAlCarrito = () => {
    const carritoActual = JSON.parse(localStorage.getItem('kult_carrito')) || [];
    const index = carritoActual.findIndex(item => item.idProducto === producto.idProducto);
    
    if (index >= 0) {
      carritoActual[index].cantidad = (carritoActual[index].cantidad || 1) + 1;
    } else {
      carritoActual.push({ ...producto, cantidad: 1 });
    }

    localStorage.setItem('kult_carrito', JSON.stringify(carritoActual));
    alert(`¡"${producto.nombre}" agregado al carrito con éxito! 🛒`);
    navigate('/carrito');
  };

  if (cargando) return <div style={{ padding: '2rem' }}>Cargando detalles de la prenda...</div>;
  if (error) return <div style={{ padding: '2rem', color: 'red' }}>Error: {error}</div>;
  if (!producto) return <div style={{ padding: '2rem' }}>Prenda no encontrada</div>;

  const imagenProducto = producto.imagen
    ? (/^(https?:)?\/\//i.test(producto.imagen)
        ? producto.imagen
        : `/${producto.imagen.replace(/^\/+/, '')}`)
    : '/img/prod-main.jpg';

  return (
    <div style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto', display: 'flex', gap: '3rem', flexWrap: 'wrap' }}>
      <div style={{ flex: '1 1 400px', background: '#f5f5f5', borderRadius: '8px', overflow: 'hidden', height: '450px' }}>
        <img 
          src={imagenProducto}
          onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = '/img/prod-main.jpg'; }}
          alt={producto.nombre} 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      <div style={{ flex: '1 1 400px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <span style={{ fontSize: '0.8rem', color: '#888', textTransform: 'uppercase', letterSpacing: '1px' }}>
            SKU: {producto.sku}
          </span>
          <h2 style={{ fontSize: '2rem', margin: '0.5rem 0' }}>{producto.nombre}</h2>
          
          {producto.categoriaNombre && (
            <span style={{ 
              display: 'inline-block', 
              background: '#f0f0f0', 
              padding: '0.3rem 0.8rem', 
              borderRadius: '4px', 
              fontSize: '0.8rem',
              color: '#333',
              marginBottom: '1rem'
            }}>
              {producto.categoriaNombre}
            </span>
          )}

          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#111', margin: '1rem 0' }}>
            ${producto.precio} COP
          </div>

          <p style={{ color: '#555', lineHeight: '1.6', fontSize: '1rem' }}>{producto.descripcion}</p>
        </div>

        <button
          onClick={agregarAlCarrito}
          style={{
            background: '#111',
            color: '#fff',
            border: 'none',
            padding: '1rem',
            borderRadius: '4px',
            fontWeight: 'bold',
            fontSize: '1rem',
            cursor: 'pointer',
            marginTop: '2rem',
            width: '100%'
          }}
        >
          AÑADIR AL CARRITO Y COMPRAR 🛒
        </button>
      </div>
    </div>
  );
};

export default DetalleProducto;