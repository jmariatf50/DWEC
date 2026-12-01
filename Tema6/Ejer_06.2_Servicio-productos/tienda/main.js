// =================================
// IMPORTACIONES
// =================================

import { productos } from './productos.js';

import {
    agregarProducto,
    modificarProducto,
    eliminarProducto,
    actualizarStock,
    venderProducto,
    anadirOferta,
    quitarOferta,
    obtenerFicha,
    buscarPorNombre,
    filtrarPorCategoria,
    filtrarEnOferta,
    filtrarAgotados,
    calcularValorAlmacen,
    productoMasCaro,
    calcularUnidadesTotales,
    calcularPrecioMedio,
    resumenTienda,
    validarProducto
} from './servicio-productos.js';


// =================================
// 1. FUNCIONES PARA CAMBIAR
// =================================


// ---------------------------------
// agregarProducto
// ---------------------------------

console.log('--- agregarProducto ---');

const nuevo = {
    id: 9,
    nombre: 'Micrófono USB',
    categoria: 'Audio',
    precio: 49.99,
    stock: 5,
    enOferta: false
};

// Caso normal. Espero: los 8 productos originales y el nuevo.
console.log(agregarProducto(productos, nuevo));

// Caso límite. Espero: un array que contiene únicamente el producto nuevo.
console.log(agregarProducto([], nuevo));


// ---------------------------------
// modificarProducto
// ---------------------------------

console.log('--- modificarProducto ---');

// Caso normal. Espero: el producto con ID 1 tendrá un precio de 70.
console.log(modificarProducto(productos, 1, { precio: 70 }));

// Caso límite. Espero: los productos originales sin cambios porque el ID 99 no existe.
console.log(modificarProducto(productos, 99, { precio: 70 }));


// ---------------------------------
// eliminarProducto
// ---------------------------------

console.log('--- eliminarProducto ---');

// Caso normal. Espero: un array sin el producto con ID 1.
console.log(eliminarProducto(productos, 1));

// Caso límite. Espero: los 8 productos originales porque el ID 99 no existe.
console.log(eliminarProducto(productos, 99));


// ---------------------------------
// actualizarStock
// ---------------------------------

console.log('--- actualizarStock ---');

// Caso normal. Espero: el producto con ID 1 tendrá stock 20.
console.log(actualizarStock(productos, 1, 20));

// Caso límite. Espero: el array original sin cambios porque el stock es negativo.
console.log(actualizarStock(productos, 1, -5));


// ---------------------------------
// venderProducto
// ---------------------------------

console.log('--- venderProducto ---');

// Caso normal. Espero: el producto con ID 1 tendrá stock 10.
console.log(venderProducto(productos, 1, 2));

// Caso límite. Espero: el array original sin cambios porque no hay stock suficiente.
console.log(venderProducto(productos, 1, 100));


// ---------------------------------
// anadirOferta
// ---------------------------------

console.log('--- anadirOferta ---');

// Caso normal. Espero: el producto con ID 1 tendrá enOferta: true.
console.log(anadirOferta(productos, 1));

// Caso límite. Espero: los productos originales sin cambios porque el ID 99 no existe.
console.log(anadirOferta(productos, 99));


// ---------------------------------
// quitarOferta
// ---------------------------------

console.log('--- quitarOferta ---');

// Caso normal. Espero: el producto con ID 2 tendrá enOferta: false.
console.log(quitarOferta(productos, 2));

// Caso límite. Espero: los productos originales sin cambios porque el ID 99 no existe.
console.log(quitarOferta(productos, 99));


// =================================
// 2. FUNCIONES PARA BUSCAR Y FILTRAR
// =================================


// ---------------------------------
// obtenerFicha
// ---------------------------------

console.log('--- obtenerFicha ---');

// Caso normal. Espero: la ficha del Monitor 27".
console.log(obtenerFicha(productos, '3'));

// Caso límite. Espero: null porque el ID 99 no existe.
console.log(obtenerFicha(productos, 99));


// ---------------------------------
// buscarPorNombre
// ---------------------------------

console.log('--- buscarPorNombre ---');

// Caso normal. Espero: los dos monitores.
console.log(buscarPorNombre(productos, 'monitor'));

// Caso límite. Espero: todos los productos porque el texto está vacío.
console.log(buscarPorNombre(productos, ''));


// ---------------------------------
// filtrarPorCategoria
// ---------------------------------

console.log('--- filtrarPorCategoria ---');

// Caso normal. Espero: los productos de la categoría Audio.
console.log(filtrarPorCategoria(productos, 'Audio'));

// Caso límite. Espero: un array vacío porque no existe esa categoría.
console.log(filtrarPorCategoria(productos, 'Ropa'));


// ---------------------------------
// filtrarEnOferta
// ---------------------------------

console.log('--- filtrarEnOferta ---');

// Caso normal. Espero: Ratón inalámbrico, Auriculares Bluetooth y Monitor 24".
console.log(filtrarEnOferta(productos));

// Caso límite. Espero: un array vacío.
console.log(filtrarEnOferta([]));


// ---------------------------------
// filtrarAgotados
// ---------------------------------

console.log('--- filtrarAgotados ---');

// Caso normal. Espero: Ratón inalámbrico y Webcam HD.
console.log(filtrarAgotados(productos));

// Caso límite. Espero: un array vacío.
console.log(filtrarAgotados([]));


// =================================
// 3. FUNCIONES PARA RESUMIR
// =================================


// ---------------------------------
// calcularValorAlmacen
// ---------------------------------

console.log('--- calcularValorAlmacen ---');

// Caso normal. Espero: 4435.73.
console.log(calcularValorAlmacen(productos));

// Caso límite. Espero: 0 porque no hay productos.
console.log(calcularValorAlmacen([]));


// ---------------------------------
// productoMasCaro
// ---------------------------------

console.log('--- productoMasCaro ---');

// Caso normal. Espero: Monitor 27", cuyo precio es 289.
console.log(productoMasCaro(productos));

// Caso límite. Espero: null porque el array está vacío.
console.log(productoMasCaro([]));


// ---------------------------------
// calcularUnidadesTotales
// ---------------------------------

console.log('--- calcularUnidadesTotales ---');

// Caso normal. Espero: 60 unidades.
console.log(calcularUnidadesTotales(productos));

// Caso límite. Espero: 0 porque no hay productos.
console.log(calcularUnidadesTotales([]));


// ---------------------------------
// calcularPrecioMedio
// ---------------------------------

console.log('--- calcularPrecioMedio ---');

// Caso normal. Espero: 91.42375.
console.log(calcularPrecioMedio(productos));

// Caso límite. Espero: 0 porque no hay productos.
console.log(calcularPrecioMedio([]));


// ---------------------------------
// resumenTienda
// ---------------------------------

console.log('--- resumenTienda ---');

// Caso normal. Espero: un objeto con las estadísticas generales de la tienda.
console.log(resumenTienda(productos));

// Caso límite. Espero: todos los contadores y cálculos a cero.
console.log(resumenTienda([]));


// =================================
// 4. FUNCIONES PARA VALIDAR
// =================================


// ---------------------------------
// validarProducto
// ---------------------------------

console.log('--- validarProducto ---');

// Caso normal. Espero: un array vacío porque todos los datos son correctos.
const productoCorrecto = {
    nombre: 'Teclado',
    categoria: 'Periféricos',
    precio: 50,
    stock: 10,
    enOferta: false
};

console.log(validarProducto(productoCorrecto));


// Caso límite. Espero: varios mensajes de error porque los datos son incorrectos.
const productoIncorrecto = {
    nombre: '',
    categoria: 'Ropa',
    precio: -10,
    stock: -5,
    enOferta: 'no'
};

console.log(validarProducto(productoIncorrecto));


// =================================
// 5. COMPROBACIÓN FINAL
// =================================

console.log('--- ¿Datos originales intactos? ---');

// Mostramos los productos originales.
// Deben aparecer exactamente igual que en productos.js.
console.table(productos);