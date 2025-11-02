## ▶️ Ejecución

### Modo Desarrollo (con recarga automática)
```bash
npm run dev
```

El servidor se iniciará en `http://localhost:3000`

## 📡 Endpoints Disponibles

### 1. Obtener todos los productos
**GET** `/productos`

Retorna un listado con todos los productos registrados.

**Ejemplo de uso:**
```bash
curl http://localhost:3000/productos
```

**Respuesta exitosa (200):**
```json
{
  "success": true,
  "cantidad": 3,
  "data": [
    {
      "id": 1,
      "nombre": "Laptop HP Pavilion",
      "precio": 899.99,
      "descripcion": "Laptop con procesador Intel Core i5, 8GB RAM y 256GB SSD",
      "disponible": true,
      "fecha_ingreso": "2025-01-15T10:30:00.000Z"
    }
  ]
}
```

---

### 2. Obtener un producto por ID
**GET** `/productos/:id`

Retorna la información de un producto específico.

**Ejemplo de uso:**
```bash
curl http://localhost:3000/productos/1
```

**Respuesta exitosa (200):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "nombre": "Laptop HP Pavilion",
    "precio": 899.99,
    "descripcion": "Laptop con procesador Intel Core i5, 8GB RAM y 256GB SSD",
    "disponible": true,
    "fecha_ingreso": "2025-01-15T10:30:00.000Z"
  }
}
```

**Error (404):**
```json
{
  "success": false,
  "mensaje": "Producto con ID 999 no encontrado"
}
```

---

### 3. Obtener productos disponibles
**GET** `/productos/disponibles`

Retorna únicamente los productos marcados como disponibles (`disponible: true`).

**Ejemplo de uso:**
```bash
curl http://localhost:3000/productos/disponibles
```

**Respuesta exitosa (200):**
```json
{
  "success": true,
  "cantidad": 2,
  "data": [...]
}
```

---

### 4. Crear un nuevo producto
**POST** `/productos`

Permite agregar un nuevo producto al inventario.

**Ejemplo de uso:**
```bash
curl -X POST http://localhost:3000/productos \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Monitor LG 27 pulgadas",
    "precio": 299.99,
    "descripcion": "Monitor Full HD con tecnología IPS y frecuencia de 75Hz",
    "disponible": true
  }'
```

**Body (JSON):**
```json
{
  "nombre": "Monitor LG 27 pulgadas",
  "precio": 299.99,
  "descripcion": "Monitor Full HD con tecnología IPS y frecuencia de 75Hz",
  "disponible": true
}
```

**Validaciones:**
- `nombre`: Obligatorio, no puede estar vacío
- `precio`: Obligatorio, debe ser un número mayor a 0
- `descripcion`: Obligatoria, mínimo 10 caracteres
- `disponible`: Opcional, por defecto es `true`
- `fecha_ingreso`: Se genera automáticamente

**Respuesta exitosa (201):**
```json
{
  "success": true,
  "mensaje": "Producto creado exitosamente",
  "data": {
    "id": 4,
    "nombre": "Monitor LG 27 pulgadas",
    "precio": 299.99,
    "descripcion": "Monitor Full HD con tecnología IPS y frecuencia de 75Hz",
    "disponible": true,
    "fecha_ingreso": "2025-11-01T15:30:45.123Z"
  }
}
```

**Error de validación (400):**
```json
{
  "success": false,
  "mensaje": "Errores de validación",
  "errores": [
    "El campo \"nombre\" es obligatorio",
    "El campo \"descripcion\" debe tener un mínimo de 10 caracteres"
  ]
}
```

---

### 5. Actualizar un producto
**PUT** `/productos/:id`

Permite modificar los datos de un producto existente.

**Ejemplo de uso:**
```bash
curl -X PUT http://localhost:3000/productos/1 \
  -H "Content-Type: application/json" \
  -d '{
    "precio": 849.99,
    "disponible": false
  }'
```

**Body (JSON):**
```json
{
  "precio": 849.99,
  "disponible": false
}
```

**Nota:** Solo se actualizan los campos enviados en el body. Los demás permanecen sin cambios.

**Respuesta exitosa (200):**
```json
{
  "success": true,
  "mensaje": "Producto actualizado exitosamente",
  "data": {
    "id": 1,
    "nombre": "Laptop HP Pavilion",
    "precio": 849.99,
    "descripcion": "Laptop con procesador Intel Core i5, 8GB RAM y 256GB SSD",
    "disponible": false,
    "fecha_ingreso": "2025-01-15T10:30:00.000Z"
  }
}
```

---

### 6. Eliminar un producto
**DELETE** `/productos/:id`

Elimina un producto del inventario.

**Ejemplo de uso:**
```bash
curl -X DELETE http://localhost:3000/productos/3
```

**Respuesta exitosa (200):**
```json
{
  "success": true,
  "mensaje": "Producto eliminado exitosamente",
  "data": {
    "id": 3,
    "nombre": "Teclado Mecánico RGB",
    "precio": 129.99,
    "descripcion": "Teclado mecánico con switches Cherry MX e iluminación RGB personalizable",
    "disponible": false,
    "fecha_ingreso": "2025-01-17T09:15:00.000Z"
  }
}
```

**Error (404):**
```json
{
  "success": false,
  "mensaje": "Producto con ID 999 no encontrado"
}
```
