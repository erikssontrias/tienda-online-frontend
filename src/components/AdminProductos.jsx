import { useCallback, useEffect, useState } from 'react';
import { apiUrl } from '../config/api.js';
import './AdminProductos.css';

const formularioVacio = {
  sku: '', nombre: '', descripcion: '', precio: '', imagen: '', idCategoria: '',
};

function AdminProductos() {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [formulario, setFormulario] = useState(formularioVacio);
  const [editando, setEditando] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');
  const [claveAdmin, setClaveAdmin] = useState(() => sessionStorage.getItem('kult_admin_key') || '');

  const cargarDatos = useCallback(async () => {
    setCargando(true);
    setError('');
    try {
      const [productosResponse, categoriasResponse] = await Promise.all([
        fetch(apiUrl('/api/productos')),
        fetch(apiUrl('/api/categorias')),
      ]);
      if (!productosResponse.ok || !categoriasResponse.ok) throw new Error('No se pudieron consultar los datos.');
      setProductos(await productosResponse.json());
      setCategorias(await categoriasResponse.json());
    } catch (e) {
      setError(`${e.message} Revisa que el backend esté activo.`);
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => { cargarDatos(); }, [cargarDatos]);

  const cambiar = (e) => setFormulario((actual) => ({ ...actual, [e.target.name]: e.target.value }));
  const limpiar = () => { setFormulario(formularioVacio); setEditando(null); };

  const guardar = async (e) => {
    e.preventDefault();
    setGuardando(true); setError(''); setMensaje('');
    if (!claveAdmin.trim()) { setError('Escribe primero la clave de administración configurada en Render.'); setGuardando(false); return; }
    const producto = {
      sku: formulario.sku.trim(),
      nombre: formulario.nombre.trim(),
      descripcion: formulario.descripcion.trim(),
      precio: Number(formulario.precio),
      imagen: formulario.imagen.trim() || null,
      categoria: { idCategoria: Number(formulario.idCategoria) },
    };
    try {
      const response = await fetch(apiUrl(editando ? `/api/productos/${editando}` : '/api/productos'), {
        method: editando ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Admin-Key': claveAdmin.trim() },
        body: JSON.stringify(producto),
      });
      if (!response.ok) {
        const detalle = response.status === 401 ? 'La clave no coincide con ADMIN_API_KEY en Render.' : response.status === 503 ? 'Falta configurar ADMIN_API_KEY en Render.' : `El servidor respondió ${response.status}. Verifica SKU y categoría.`;
        throw new Error(detalle);
      }
      await response.json();
      setMensaje(editando ? 'Producto actualizado y guardado en la base de datos.' : 'Producto creado y guardado en la base de datos.');
      limpiar();
      await cargarDatos();
    } catch (e) { setError(`No se pudo guardar: ${e.message}`); }
    finally { setGuardando(false); }
  };

  const editar = (producto) => {
    setEditando(producto.idProducto);
    setFormulario({
      sku: producto.sku || '', nombre: producto.nombre || '', descripcion: producto.descripcion || '',
      precio: producto.precio ?? '', imagen: producto.imagen || '', idCategoria: producto.idCategoria ?? '',
    });
    setMensaje('Editando producto. Guarda para enviar la actualización al servidor.');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const eliminar = async (producto) => {
    if (!window.confirm(`¿Eliminar “${producto.nombre}”? Esta acción borra el producto de la base de datos.`)) return;
    setError(''); setMensaje('');
    if (!claveAdmin.trim()) { setError('Escribe primero la clave de administración configurada en Render.'); return; }
    try {
      const response = await fetch(apiUrl(`/api/productos/${producto.idProducto}`), { method: 'DELETE', headers: { 'X-Admin-Key': claveAdmin.trim() } });
      if (!response.ok) {
        const detalle = response.status === 401 ? 'La clave no coincide con ADMIN_API_KEY en Render.' : response.status === 503 ? 'Falta configurar ADMIN_API_KEY en Render.' : `El servidor respondió ${response.status}.`;
        throw new Error(detalle);
      }
      setMensaje('Producto eliminado de la base de datos.');
      await cargarDatos();
    } catch (e) { setError(`No se pudo eliminar: ${e.message}`); }
  };

  return (
    <main className="admin-page">
      <div className="admin-heading">
        <div><p className="admin-kicker">KULT STUDIO · HERRAMIENTA DE DEMOSTRACIÓN</p><h1>Administrar productos</h1>
          <p>Las acciones se envían a la API y se guardan en MySQL.</p></div>
        <button className="admin-refresh" onClick={cargarDatos} disabled={cargando}>Actualizar lista</button>
      </div>
      {mensaje && <p className="admin-message" role="status">{mensaje}</p>}
      {error && <p className="admin-error" role="alert">{error}</p>}

      <section className="admin-card admin-key-card">
        <label>Clave de administración<input type="password" value={claveAdmin} onChange={(e) => { setClaveAdmin(e.target.value); sessionStorage.setItem('kult_admin_key', e.target.value); }} autoComplete="current-password" placeholder="Configúrala primero en Render" /></label>
        <small>Se guarda solo en esta pestaña. La API la exige para crear, editar o borrar.</small>
      </section>

      <section className="admin-card">
        <h2>{editando ? `Editar producto #${editando}` : 'Crear producto'}</h2>
        {categorias.length === 0 && !cargando && <p className="admin-error">Primero debe existir al menos una categoría.</p>}
        <form className="admin-form" onSubmit={guardar}>
          <label>SKU<input name="sku" value={formulario.sku} onChange={cambiar} maxLength="50" required /></label>
          <label>Nombre<input name="nombre" value={formulario.nombre} onChange={cambiar} maxLength="100" required /></label>
          <label>Precio (COP)<input name="precio" type="number" min="0.01" step="0.01" value={formulario.precio} onChange={cambiar} required /></label>
          <label>Categoría<select name="idCategoria" value={formulario.idCategoria} onChange={cambiar} required>
            <option value="">Selecciona una categoría</option>
            {categorias.map((c) => <option key={c.idCategoria} value={c.idCategoria}>{c.nombre}</option>)}
          </select></label>
          <label className="admin-wide">Descripción<textarea name="descripcion" value={formulario.descripcion} onChange={cambiar} rows="3" /></label>
          <label className="admin-wide">URL de imagen (opcional)<input name="imagen" value={formulario.imagen} onChange={cambiar} maxLength="255" placeholder="https://…" /></label>
          <div className="admin-form-actions"><button className="admin-primary" type="submit" disabled={guardando || !categorias.length}>{guardando ? 'Guardando…' : editando ? 'Guardar cambios' : 'Crear producto'}</button>
            {editando && <button type="button" className="admin-secondary" onClick={limpiar}>Cancelar edición</button>}</div>
        </form>
      </section>

      <section className="admin-card">
        <div className="admin-list-heading"><h2>Productos registrados</h2><span>{productos.length} producto(s)</span></div>
        {cargando ? <p>Cargando productos…</p> : productos.length === 0 ? <p>No hay productos todavía.</p> : (
          <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>ID</th><th>Producto</th><th>SKU</th><th>Precio</th><th>Categoría</th><th>Acciones</th></tr></thead>
            <tbody>{productos.map((p) => <tr key={p.idProducto}><td>{p.idProducto}</td><td>{p.nombre}</td><td>{p.sku}</td><td>${Number(p.precio).toLocaleString('es-CO')} COP</td><td>{p.categoriaNombre}</td>
              <td className="admin-actions"><button onClick={() => editar(p)}>Editar</button><button className="admin-delete" onClick={() => eliminar(p)}>Eliminar</button></td></tr>)}</tbody></table></div>
        )}
      </section>
      <aside className="admin-note">Para comprobar persistencia en MySQL usa <code>SELECT * FROM productos ORDER BY id_producto;</code>. Protege la clave: permite modificar los productos.</aside>
    </main>
  );
}

export default AdminProductos;
