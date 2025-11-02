import express from 'express';
import productoRoutes from './routes/productoRoutes.js';

const app = express();

// Middleware
app.use(express.json());

// Rutas
app.use('/', productoRoutes);

// Ruta de bienvenida
app.get('/', (req, res) => {
  res.json({
    mensaje: 'API de Gestión de Productos',
    version: '1.0.0',
    endpoints: {
      productos: {
        'GET /productos': 'Obtener todos los productos',
        'GET /productos/disponibles': 'Obtener productos disponibles',
        'GET /productos/:id': 'Obtener un producto por ID',
        'POST /productos': 'Crear un nuevo producto',
        'PUT /productos/:id': 'Actualizar un producto',
        'DELETE /productos/:id': 'Eliminar un producto'
      }
    }
  });
});

// Ruta no encontrada
app.use((req, res) => {
  res.status(404).json({
    success: false,
    mensaje: 'Ruta no encontrada'
  });
});

export default app;