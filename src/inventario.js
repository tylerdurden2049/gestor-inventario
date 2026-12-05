// Funciones de negocio del gestor de inventario

export const STOCK_MINIMO = 5;

export function esProductoValido(producto) {
  return (
    producto != null &&
    typeof producto === "object" &&
    !Array.isArray(producto) &&
    Number.isInteger(producto.id) &&
    producto.id > 0 &&
    typeof producto.nombre === "string" &&
    producto.nombre.trim() !== "" &&
    typeof producto.categoria === "string" &&
    producto.categoria.trim() !== "" &&
    typeof producto.precio === "number" &&
    producto.precio > 0 &&
    Number.isInteger(producto.stock) &&
    producto.stock >= 0
  );
}

export function validarProductos(productos) {
  if (!Array.isArray(productos)) {
    throw new TypeError("El parámetro 'productos' debe ser un arreglo");
  }
  if (!productos.every(esProductoValido)) {
    throw new Error("Todos los productos deben ser válidos");
  }
  const ids = productos.map((producto) => producto.id);
  if (new Set(ids).size !== ids.length) {
    throw new Error("Los identificadores de los productos deben ser únicos");
  }
  return true;
}

// spread: devuelve un arreglo nuevo con el producto agregado
export function agregarProducto(productos, nombre, categoria, precio, stock) {
  const maxId = productos.reduce((max, p) => Math.max(max, p.id), 0);
  const nuevo = { id: maxId + 1, nombre: nombre, categoria: categoria, precio: precio, stock: stock };
  if (!esProductoValido(nuevo)) {
    throw new Error("Los datos del producto no son válidos");
  }
  return [...productos, nuevo];
}

// find
export function buscarProductoPorId(productos, id) {
  return productos.find((producto) => producto.id === id) ?? null;
}

// map: cambia el stock de un solo producto sin tocar el original
export function actualizarStock(productos, id, nuevoStock) {
  if (!Number.isInteger(nuevoStock) || nuevoStock < 0) {
    throw new Error("El stock debe ser un entero mayor o igual a 0");
  }
  if (buscarProductoPorId(productos, id) === null) {
    throw new Error(`No existe un producto con id ${id}`);
  }
  return productos.map((producto) =>
    producto.id === id ? { ...producto, stock: nuevoStock } : producto
  );
}

// filter
export function eliminarProducto(productos, id) {
  return productos.filter((producto) => producto.id !== id);
}

// filter
export function filtrarPorCategoria(productos, categoria) {
  return productos.filter((producto) => producto.categoria === categoria);
}

// filter
export function productosBajoStock(productos, minimo = STOCK_MINIMO) {
  return productos.filter((producto) => producto.stock > 0 && producto.stock <= minimo);
}

// reduce: valor total = precio * stock de cada producto
export function calcularValorInventario(productos) {
  return productos.reduce((total, producto) => total + producto.precio * producto.stock, 0);
}

// reduce: cantidad de unidades por categoría
export function unidadesPorCategoria(productos) {
  return productos.reduce((resultado, producto) => {
    resultado[producto.categoria] = (resultado[producto.categoria] ?? 0) + producto.stock;
    return resultado;
  }, {});
}

// some
export function hayProductosAgotados(productos) {
  return productos.some((producto) => producto.stock === 0);
}

// every
export function todosTienenStock(productos) {
  return productos.length > 0 && productos.every((producto) => producto.stock > 0);
}

// sort: ordena una copia, no el original
export function ordenarPorPrecio(productos, descendente = false) {
  const copia = [...productos];
  return copia.sort((a, b) => (descendente ? b.precio - a.precio : a.precio - b.precio));
}

// map
export function obtenerNombres(productos) {
  return productos.map((producto) => producto.nombre);
}
