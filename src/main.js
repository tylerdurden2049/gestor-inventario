import { productos } from "./datos.js";
import {
  validarProductos,
  agregarProducto,
  buscarProductoPorId,
  actualizarStock,
  eliminarProducto,
  filtrarPorCategoria,
  productosBajoStock,
  calcularValorInventario,
  unidadesPorCategoria,
  hayProductosAgotados,
  todosTienenStock,
  ordenarPorPrecio,
  obtenerNombres,
} from "./inventario.js";

const formatoPesos = (valor) => `$${valor.toLocaleString("es-CO")}`;

validarProductos(productos);

console.log("=== Gestor de inventario ===");

console.log("\nPRODUCTOS REGISTRADOS:");
console.table(productos.map((p) => ({ ...p, precio: formatoPesos(p.precio) })));

// Valor total y unidades por categoría
console.log(`\nValor total del inventario: ${formatoPesos(calcularValorInventario(productos))}`);
console.log("\nUnidades por categoría:");
console.table(unidadesPorCategoria(productos));

// Búsqueda
console.log("\nBúsqueda por ID:");
console.log("ID 3:", buscarProductoPorId(productos, 3));
console.log("ID 99:", buscarProductoPorId(productos, 99));

// Filtros
console.log('\nProductos de la categoría "Lácteos":');
console.table(filtrarPorCategoria(productos, "Lácteos"));

console.log("\nProductos con stock bajo (5 o menos, sin contar agotados):");
console.table(productosBajoStock(productos));

// Verificaciones booleanas
console.log("\n¿Hay productos agotados?:", hayProductosAgotados(productos));
console.log("¿Todos tienen stock?:", todosTienenStock(productos));

// Ordenar
console.log("\nOrdenados por precio (menor a mayor):");
console.table(ordenarPorPrecio(productos));
console.log("Nombres en el orden original:", obtenerNombres(productos));

// Actualizar stock (no modifica el arreglo original)
const reabastecido = actualizarStock(productos, 4, 30);
console.log("\nDespués de reabastecer Lentejas:");
console.table(reabastecido.filter((p) => p.id === 4));
console.log("¿Hay agotados ahora?:", hayProductosAgotados(reabastecido));

// Agregar y eliminar
const conNuevo = agregarProducto(productos, "Aceite", "Aceites", 11500, 18);
console.log("\nCon un producto nuevo:", obtenerNombres(conNuevo));
console.log("Sin el producto 2:", obtenerNombres(eliminarProducto(conNuevo, 2)));

// Errores controlados
console.log("\nErrores capturados:");
try {
  actualizarStock(productos, 1, -5);
} catch (error) {
  console.log("-", error.message);
}
try {
  agregarProducto(productos, "   ", "Aseo", 1000, 5);
} catch (error) {
  console.log("-", error.message);
}
