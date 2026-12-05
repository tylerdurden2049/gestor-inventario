import test from "node:test";
import assert from "node:assert/strict";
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
} from "../src/inventario.js";

const crearBase = () => [
  { id: 1, nombre: "Arroz", categoria: "Granos", precio: 4000, stock: 10 },
  { id: 2, nombre: "Leche", categoria: "Lácteos", precio: 3000, stock: 0 },
  { id: 3, nombre: "Queso", categoria: "Lácteos", precio: 10000, stock: 4 },
];

test("validarProductos acepta datos correctos", () => {
  assert.equal(validarProductos(crearBase()), true);
});

test("validarProductos rechaza ids repetidos", () => {
  const base = crearBase();
  base[1].id = 1;
  assert.throws(() => validarProductos(base), /únicos/);
});

test("validarProductos rechaza lo que no es arreglo", () => {
  assert.throws(() => validarProductos(null), TypeError);
});

test("agregarProducto agrega con id nuevo sin mutar el original", () => {
  const original = crearBase();
  const resultado = agregarProducto(original, "Aceite", "Aceites", 9000, 7);
  assert.equal(resultado.length, 4);
  assert.equal(resultado[3].id, 4);
  assert.equal(original.length, 3);
});

test("agregarProducto rechaza nombre vacío y precio inválido", () => {
  assert.throws(() => agregarProducto([], "  ", "Aseo", 1000, 5));
  assert.throws(() => agregarProducto([], "Jabón", "Aseo", -1, 5));
});

test("buscarProductoPorId devuelve el producto o null", () => {
  assert.equal(buscarProductoPorId(crearBase(), 3).nombre, "Queso");
  assert.equal(buscarProductoPorId(crearBase(), 99), null);
});

test("actualizarStock cambia solo ese producto", () => {
  const original = crearBase();
  const resultado = actualizarStock(original, 2, 20);
  assert.equal(resultado[1].stock, 20);
  assert.equal(original[1].stock, 0);
  assert.deepEqual(resultado[0], original[0]);
});

test("actualizarStock rechaza stock negativo e id inexistente", () => {
  assert.throws(() => actualizarStock(crearBase(), 1, -1), /stock/i);
  assert.throws(() => actualizarStock(crearBase(), 99, 5), /No existe/);
});

test("eliminarProducto quita el producto indicado", () => {
  const resultado = eliminarProducto(crearBase(), 2);
  assert.deepEqual(resultado.map((p) => p.id), [1, 3]);
});

test("filtrarPorCategoria devuelve solo esa categoría", () => {
  const resultado = filtrarPorCategoria(crearBase(), "Lácteos");
  assert.equal(resultado.length, 2);
  assert.deepEqual(filtrarPorCategoria(crearBase(), "Aseo"), []);
});

test("productosBajoStock no incluye agotados", () => {
  const resultado = productosBajoStock(crearBase());
  assert.deepEqual(resultado.map((p) => p.nombre), ["Queso"]);
});

test("calcularValorInventario suma precio por stock", () => {
  assert.equal(calcularValorInventario(crearBase()), 4000 * 10 + 10000 * 4);
  assert.equal(calcularValorInventario([]), 0);
});

test("unidadesPorCategoria agrupa el stock", () => {
  assert.deepEqual(unidadesPorCategoria(crearBase()), { Granos: 10, Lácteos: 4 });
});

test("hayProductosAgotados y todosTienenStock", () => {
  assert.equal(hayProductosAgotados(crearBase()), true);
  assert.equal(todosTienenStock(crearBase()), false);
  assert.equal(todosTienenStock([]), false);
});

test("ordenarPorPrecio no muta el original", () => {
  const original = crearBase();
  const asc = ordenarPorPrecio(original);
  const desc = ordenarPorPrecio(original, true);
  assert.deepEqual(asc.map((p) => p.id), [2, 1, 3]);
  assert.deepEqual(desc.map((p) => p.id), [3, 1, 2]);
  assert.deepEqual(original.map((p) => p.id), [1, 2, 3]);
});

test("obtenerNombres respeta el orden recibido", () => {
  assert.deepEqual(obtenerNombres(crearBase()), ["Arroz", "Leche", "Queso"]);
});
