const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Conexión a MongoDB local
mongoose.connect('mongodb://localhost:27017/inventario')
  .then(() => console.log('Conectado a MongoDB'))
  .catch(err => console.log('Error:', err));

// Modelo de producto
const Producto = mongoose.model('Producto', {
  nombre: String,
  precio: Number,
  stock: Number,
  categoria: String
});

// CRUD
app.get('/productos', async (req, res) => {
  const productos = await Producto.find();
  res.json(productos);
});

app.post('/productos', async (req, res) => {
  const nuevo = new Producto(req.body);
  await nuevo.save();
  res.json(nuevo);
});

app.put('/productos/:id', async (req, res) => {
  const actualizado = await Producto.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(actualizado);
});

app.delete('/productos/:id', async (req, res) => {
  await Producto.findByIdAndDelete(req.params.id);
  res.json({ mensaje: 'Eliminado correctamente' });
});

app.listen(3000, () => console.log('Servidor corriendo en http://localhost:3000'));