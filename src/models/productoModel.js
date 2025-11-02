import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_FILE = path.join(__dirname, '../../data/productos.json');

class ProductoModel {
  // Leer todos los productos
  static async findAll() {
    try {
      const data = await fs.readFile(DB_FILE, 'utf-8');
      return JSON.parse(data);
    } catch (error) {
      if (error.code === 'ENOENT') {
        // Si el archivo no existe, crearlo
        await fs.mkdir(path.dirname(DB_FILE), { recursive: true });
        await fs.writeFile(DB_FILE, JSON.stringify([]));
        return [];
      }
      throw error;
    }
  }

  // Buscar producto por ID
  static async findById(id) {
    const productos = await this.findAll();
    return productos.find(p => p.id === parseInt(id));
  }

  // Buscar productos disponibles
  static async findAvailable() {
    const productos = await this.findAll();
    return productos.filter(p => p.disponible === true);
  }

  // Crear nuevo producto
  static async create(datosProducto) {
    const productos = await this.findAll();
    const nuevoId = productos.length > 0 
      ? Math.max(...productos.map(p => p.id)) + 1 
      : 1;

    const nuevoProducto = {
      id: nuevoId,
      nombre: datosProducto.nombre.trim(),
      precio: datosProducto.precio,
      descripcion: datosProducto.descripcion.trim(),
      disponible: datosProducto.disponible !== undefined 
        ? datosProducto.disponible 
        : true,
      fecha_ingreso: new Date().toISOString()
    };

    productos.push(nuevoProducto);
    await this.save(productos);
    return nuevoProducto;
  }

  // Actualizar producto existente
  static async update(id, datosActualizacion) {
    const productos = await this.findAll();
    const indice = productos.findIndex(p => p.id === parseInt(id));

    if (indice === -1) {
      return null;
    }

    const productoActualizado = {
      ...productos[indice],
      ...(datosActualizacion.nombre && { 
        nombre: datosActualizacion.nombre.trim() 
      }),
      ...(datosActualizacion.precio !== undefined && { 
        precio: datosActualizacion.precio 
      }),
      ...(datosActualizacion.descripcion && { 
        descripcion: datosActualizacion.descripcion.trim() 
      }),
      ...(datosActualizacion.disponible !== undefined && { 
        disponible: datosActualizacion.disponible 
      })
    };

    productos[indice] = productoActualizado;
    await this.save(productos);
    return productoActualizado;
  }

  // Eliminar producto
  static async delete(id) {
    const productos = await this.findAll();
    const indice = productos.findIndex(p => p.id === parseInt(id));

    if (indice === -1) {
      return null;
    }

    const productoEliminado = productos[indice];
    productos.splice(indice, 1);
    await this.save(productos);
    return productoEliminado;
  }

  // Guardar datos en archivo
  static async save(productos) {
    await fs.writeFile(DB_FILE, JSON.stringify(productos, null, 2));
  }
}

export default ProductoModel;