import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { apiUrl } from '../config/api.js';

const ListaCategorias = () => {
  const [categorias, setCategorias] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    // Petición al endpoint de categorías de tu backend en Spring Boot
    fetch(apiUrl('/api/categorias'))
      .then((res) => res.json())
      .then((data) => {
        setCategorias(data);
        setCargando(false);
      })
      .catch((err) => {
        console.error('Error cargando categorías:', err);
        setCargando(false);
      });
  }, []);

  if (cargando) return <p>Cargando categorías...</p>;

  return (
    <div style={{ marginTop: '1rem' }}>
      <h3 style={{ marginBottom: '1rem' }}>Categorías de KULT STUDIO</h3>
      <ul style={{ listStyleType: 'disc', paddingLeft: '20px' }}>
        {categorias.map((cat) => (
          <li key={cat.idCategoria} style={{ margin: '0.5rem 0' }}>
            {/* Convertimos cada categoría en un enlace directo al catálogo con filtro */}
            <Link 
              to={`/catalogo?categoria=${encodeURIComponent(cat.nombre)}`}
              style={{ color: '#111', textDecoration: 'none', fontWeight: '500' }}
            >
              {cat.nombre}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ListaCategorias;