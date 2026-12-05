# Gestor de inventario (Módulo II · JavaScript)

Proyecto en consola para practicar funciones, arreglos, objetos y métodos de colecciones.

## Requisitos
- Node.js 20 o superior
- Visual Studio Code

## Ejecución
```
npm start
```

## Pruebas
```
npm test
```

## Estructura
- `src/datos.js`: datos de prueba
- `src/inventario.js`: funciones de negocio
- `src/main.js`: demostración en consola
- `tests/inventario.test.js`: pruebas automatizadas

## Funciones y método usado
| Función | Método |
|---|---|
| agregarProducto | spread |
| buscarProductoPorId | find |
| actualizarStock | map |
| eliminarProducto | filter |
| filtrarPorCategoria | filter |
| productosBajoStock | filter |
| calcularValorInventario | reduce |
| unidadesPorCategoria | reduce |
| hayProductosAgotados | some |
| todosTienenStock | every |
| ordenarPorPrecio | sort (sobre una copia) |
| obtenerNombres | map |
