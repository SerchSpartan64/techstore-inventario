const API = 'http://localhost:3000/productos';
let editandoId = null;

async function cargarProductos(filtro = '') {
  const res = await fetch(API);
  const productos = await res.json();
  const tbody = document.getElementById('tabla-productos');
  tbody.innerHTML = '';

  const filtrados = productos.filter(p =>
    p.nombre.toLowerCase().includes(filtro.toLowerCase()) ||
    p.categoria.toLowerCase().includes(filtro.toLowerCase())
  );

  filtrados.forEach(p => {
    tbody.innerHTML += `
      <tr>
        <td>${p.nombre}</td>
        <td>$${p.precio}</td>
        <td>${p.stock}</td>
        <td>${p.categoria}</td>
        <td>
          <button onclick="editarProducto('${p._id}','${p.nombre}',${p.precio},${p.stock},'${p.categoria}')">Editar</button>
          <button onclick="eliminarProducto('${p._id}')">Eliminar</button>
        </td>
      </tr>`;
  });
}

async function guardarProducto() {
  const producto = {
    nombre: document.getElementById('nombre').value,
    precio: document.getElementById('precio').value,
    stock: document.getElementById('stock').value,
    categoria: document.getElementById('categoria').value
  };

  if (editandoId) {
    await fetch(`${API}/${editandoId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(producto)
    });
    editandoId = null;
    document.getElementById('btn-guardar').textContent = 'Agregar';
    document.getElementById('btn-cancelar').style.display = 'none';
  } else {
    await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(producto)
    });
  }

  limpiarFormulario();
  cargarProductos();
}

function editarProducto(id, nombre, precio, stock, categoria) {
  editandoId = id;
  document.getElementById('nombre').value = nombre;
  document.getElementById('precio').value = precio;
  document.getElementById('stock').value = stock;
  document.getElementById('categoria').value = categoria;
  document.getElementById('btn-guardar').textContent = 'Guardar cambios';
  document.getElementById('btn-cancelar').style.display = 'inline-block';
}

function cancelarEdicion() {
  editandoId = null;
  limpiarFormulario();
  document.getElementById('btn-guardar').textContent = 'Agregar';
  document.getElementById('btn-cancelar').style.display = 'none';
}

function limpiarFormulario() {
  document.getElementById('nombre').value = '';
  document.getElementById('precio').value = '';
  document.getElementById('stock').value = '';
  document.getElementById('categoria').value = '';
}

async function eliminarProducto(id) {
  if (!confirm('¿Seguro que quieres eliminar este producto?')) return;
  await fetch(`${API}/${id}`, { method: 'DELETE' });
  cargarProductos();
}

document.getElementById('buscador').addEventListener('input', function() {
  cargarProductos(this.value);
});

cargarProductos();