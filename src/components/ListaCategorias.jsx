/**
 * Componente: ListaCategorias
 * Propósito: Actúa como puente entre el backend (Spring Boot) y la interfaz visual.
 * Consulta la API (/api/categorias) al cargar la página, obtiene los registros 
 *           de la base de datos MySQL y los renderiza como una lista en pantalla.
 */

import { useEffect, useState } from 'react';
import api from '../services/api';

function ListaCategorias() {
  const [categorias, setCategorias] = useState([]);

  useEffect(() => {
    api.get('/api/categorias')
      .then((respuesta) => {
        setCategorias(respuesta.data);
      })
      .catch((error) => {
        console.error('Error al cargar las categorías:', error);
      });
  }, []);

  return (
    <div>
      <h2>Categorías de KULT STUDIO</h2>
      <ul>
        {categorias.map((categoria) => (
          <li key={categoria.idCategoria || categoria.id}>{categoria.nombre}</li>
        ))}
      </ul>
    </div>
  );
}

export default ListaCategorias;