import express from 'express';
import ProductoController from '../controllers/productoController.js';

const router = express.Router();

// Rutas de productos
router.get('/productos', ProductoController.obtenerTodos);
router.get('/productos/disponibles', ProductoController.obtenerDisponibles);
router.get('/productos/:id', ProductoController.obtenerPorId);
router.post('/productos', ProductoController.crear);
router.put('/productos/:id', ProductoController.actualizar);
router.delete('/productos/:id', ProductoController.eliminar);

export default router;