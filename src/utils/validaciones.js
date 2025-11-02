// Función de validación de productos
export function validarProducto(producto, esActualizacion = false) {
  const errores = [];

  // Validación del nombre
  if (!esActualizacion && !producto.nombre) {
    errores.push('El campo "nombre" es obligatorio');
  }

  if (producto.nombre !== undefined && (!producto.nombre || producto.nombre.trim() === '')) {
    errores.push('El campo "nombre" no puede estar vacío');
  }

  // Validación del precio
  if (producto.precio !== undefined) {
    if (typeof producto.precio !== 'number' || producto.precio <= 0) {
      errores.push('El campo "precio" debe ser un número positivo mayor a cero');
    }
  } else if (!esActualizacion) {
    errores.push('El campo "precio" es obligatorio');
  }

  // Validación de la descripción
  if (producto.descripcion !== undefined) {
    if (!producto.descripcion || producto.descripcion.trim().length < 10) {
      errores.push('El campo "descripcion" debe tener un mínimo de 10 caracteres');
    }
  } else if (!esActualizacion) {
    errores.push('El campo "descripcion" es obligatorio');
  }

  // Validación del campo disponible
  if (producto.disponible !== undefined && typeof producto.disponible !== 'boolean') {
    errores.push('El campo "disponible" debe ser un valor booleano (true o false)');
  }

  return errores;
}