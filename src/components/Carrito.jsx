import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Carrito = () => {
  const [carrito, setCarrito] = useState([]);

  useEffect(() => {
    const carritoGuardado = JSON.parse(localStorage.getItem('kult_carrito')) || [];
    setCarrito(carritoGuardado);
  }, []);

  const eliminarItem = (idProducto) => {
    const nuevoCarrito = carrito.filter(item => item.idProducto !== idProducto);
    setCarrito(nuevoCarrito);
    localStorage.setItem('kult_carrito', JSON.stringify(nuevoCarrito));
  };

  const calcularSubtotal = () => {
    return carrito.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
  };

  const costoEnvio = carrito.length > 0 ? 12000 : 0; // Costo de envío según tu base de datos
  const total = calcularSubtotal() + costoEnvio;

  return (
    <div style={{ padding: '2rem', maxWidth: '900px', margin: '0 auto' }}>
      <h2>Carrito de Compras 🛒</h2>

      {carrito.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem 0' }}>
          <p style={{ color: '#666', fontSize: '1.1rem' }}>Tu carrito está vacío.</p>
          <Link to="/catalogo" style={{ 
            display: 'inline-block', 
            marginTop: '1rem', 
            background: '#111', 
            color: '#fff', 
            padding: '0.8rem 1.5rem', 
            textDecoration: 'none', 
            borderRadius: '4px' 
          }}>
            Ir a ver el Catálogo
          </Link>
        </div>
      ) : (
        <div>
          <div style={{ marginTop: '1.5rem' }}>
            {carrito.map((item) => (
              <div key={item.idProducto} style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center', 
                borderBottom: '1px solid #ddd', 
                padding: '1rem 0' 
              }}>
                <div>
                  <h4 style={{ margin: 0 }}>{item.nombre}</h4>
                  <small style={{ color: '#666' }}>SKU: {item.sku} | Cantidad: {item.cantidad}</small>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 'bold' }}>${(item.precio * item.cantidad).toLocaleString()} COP</div>
                  <button 
                    onClick={() => eliminarItem(item.idProducto)}
                    style={{ background: 'transparent', border: 'none', color: 'red', cursor: 'pointer', fontSize: '0.85rem', marginTop: '0.3rem' }}
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Resumen del pedido */}
          <div style={{ background: '#f9f9f9', padding: '1.5rem', borderRadius: '8px', marginTop: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span>Subtotal:</span>
              <span>${calcularSubtotal().toLocaleString()} COP</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span>Costo de Envío:</span>
              <span>${costoEnvio.toLocaleString()} COP</span>
            </div>
            <hr style={{ border: '0', borderTop: '1px solid #ddd', margin: '1rem 0' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', fontWeight: 'bold' }}>
              <span>Total a Pagar:</span>
              <span>${total.toLocaleString()} COP</span>
            </div>

            <button 
              onClick={() => { alert('¡Pedido realizado con éxito!'); localStorage.removeItem('kult_carrito'); setCarrito([]); }}
              style={{
                width: '100%',
                background: '#111',
                color: '#fff',
                border: 'none',
                padding: '1rem',
                borderRadius: '4px',
                fontWeight: 'bold',
                marginTop: '1.5rem',
                cursor: 'pointer'
              }}
            >
              FINALIZAR COMPRA
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Carrito;