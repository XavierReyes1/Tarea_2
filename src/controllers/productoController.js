import ProductoModel from '../models/productoModel.js';
import { validarProducto } from '../utils/validaciones.js';

class ProductoController {
  // Obtener todos los productos
  static async obtenerTodos(req, res) {
    try {
      const productos = await ProductoModel.findAll();
      res.json({
        success: true,
        cantidad: productos.length,
        data: productos
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        mensaje: 'Error al obtener los productos',
        error: error.message
      });
    }
  }

  // Obtener un producto por ID
  static async obtenerPorId(req, res) {
    try {
      const producto = await ProductoModel.findById(req.params.id);

      if (!producto) {
        return res.status(404).json({
          success: false,
          mensaje: `Producto con ID ${req.params.id} no encontrado`
        });
      }

      res.json({
        success: true,
        data: producto
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        mensaje: 'Error al obtener el producto',
        error: error.message
      });
    }
  }

  // Obtener productos disponibles
  static async obtenerDisponibles(req, res) {
    try {
      const disponibles = await ProductoModel.findAvailable();
      res.json({
        success: true,
        cantidad: disponibles.length,
        data: disponibles
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        mensaje: 'Error al obtener los productos disponibles',
        error: error.message
      });
    }
  }

  // Crear un nuevo producto
  static async crear(req, res) {
    try {
      const errores = validarProducto(req.body);

      if (errores.length > 0) {
        return res.status(400).json({
          success: false,
          mensaje: 'Errores de validación',
          errores
        });
      }

      const nuevoProducto = await ProductoModel.create(req.body);

      res.status(201).json({
        success: true,
        mensaje: 'Producto creado exitosamente',
        data: nuevoProducto
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        mensaje: 'Error al crear el producto',
        error: error.message
      });
    }
  }

  // Actualizar un producto
  static async actualizar(req, res) {
    try {
      const errores = validarProducto(req.body, true);

      if (errores.length > 0) {
        return res.status(400).json({
          success: false,
          mensaje: 'Errores de validación',
          errores
        });
      }

      const productoActualizado = await ProductoModel.update(
        req.params.id, 
        req.body
      );

      if (!productoActualizado) {
        return res.status(404).json({
          success: false,
          mensaje: `Producto con ID ${req.params.id} no encontrado`
        });
      }

      res.json({
        success: true,
        mensaje: 'Producto actualizado exitosamente',
        data: productoActualizado
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        mensaje: 'Error al actualizar el producto',
        error: error.message
      });
    }
  }

  // Eliminar un producto
  static async eliminar(req, res) {
    try {
      const productoEliminado = await ProductoModel.delete(req.params.id);

      if (!productoEliminado) {
        return res.status(404).json({
          success: false,
          mensaje: `Producto con ID ${req.params.id} no encontrado`
        });
      }

      res.json({
        success: true,
        mensaje: 'Producto eliminado exitosamente',
        data: productoEliminado
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        mensaje: 'Error al eliminar el producto',
        error: error.message
      });
    }
  }
}

export default ProductoController;