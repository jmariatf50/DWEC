import { CATEGORIAS } from './productos.js';

/* =================================
   1. FUNCIONES PARA CAMBIAR
================================= */

/**
 * Añade un producto nuevo al catálogo.
 * @param {Object[]} productos
 * @param {Object} nuevo
 * @returns {Object[]} Array con el producto añadido.
 */
export const agregarProducto = (productos, nuevo) => {

    // Creamos un array nuevo copiando los productos anteriores y añadiendo el nuevo.
    // El spread (...) permite mantener el array original sin modificarlo.
    return [...productos, nuevo];

};

/**
 * Modifica los datos de un producto.
 * @param {Object[]} productos
 * @param {number|string} id
 * @param {Object} cambios
 * @returns {Object[]} Array con el producto modificado.
 */
export const modificarProducto = (productos, id, cambios) => {

    // Recorremos todos los productos y creamos un array nuevo.
    return productos.map(p =>

        // Comprobamos si el ID del producto coincide con el ID recibido.
        p.id === Number(id)

            // Si coincide, copiamos el producto y aplicamos los cambios.
            ? { ...p, ...cambios }

            // Si no coincide, dejamos el producto como estaba.
            : p
    );

};

/**
 * Elimina un producto del catálogo.
 * @param {Object[]} productos
 * @param {number|string} id
 * @returns {Object[]} Array sin el producto eliminado.
 */
export const eliminarProducto = (productos, id) => {
    // Se programa en el paso 4

    // filter crea un array nuevo manteniendo los productos que cumplen la condición.
    // En este caso, conservamos los que tienen un ID diferente al recibido.
    return productos.filter(p => p.id !== Number(id));
};

/**
 * Actualiza el stock de un producto.
 * @param {Object[]} productos
 * @param {number|string} id
 * @param {number} stock
 * @returns {Object[]} Array con el stock actualizado.
 */
export const actualizarStock = (productos, id, stock) => {
    // Se programa en el paso 4

    // Comprobamos que el stock no sea negativo.
    // Si lo es, devolvemos el array original sin modificarlo.
    if (stock < 0) return productos;

    // Recorremos los productos para encontrar el que queremos modificar.
    return productos.map(p => {

        // Comprobamos si el ID coincide con el producto buscado.
        if (p.id === Number(id)) {

            // Creamos una copia del producto cambiando únicamente su stock.
            return { ...p, stock: Number(stock) };
        }

        // Si no coincide, devolvemos el producto sin cambios.
        return p;
    });
};

/**
 * Vende una cantidad de unidades de un producto.
 * No permite que el stock sea negativo.
 * @param {Object[]} productos
 * @param {number|string} id
 * @param {number} cantidad
 * @returns {Object[]} Array con el stock actualizado.
 */
export const venderProducto = (productos, id, cantidad) => {
    // Se programa en el paso 4

    // No permitimos vender cantidades iguales o inferiores a cero.
    if (cantidad <= 0) return productos;

    // Recorremos los productos para localizar el que queremos vender.
    return productos.map(p => {

        // Comprobamos que coincida el ID y que haya stock suficiente.
        if (p.id === Number(id) && p.stock >= cantidad) {

            // Creamos una copia del producto restando las unidades vendidas.
            return { ...p, stock: p.stock - cantidad };
        }

        // Si no coincide o no hay stock suficiente, lo dejamos igual.
        return p;
    });
};

/**
 * Añade un producto a las ofertas.
 * @param {Object[]} productos
 * @param {number|string} id
 * @returns {Object[]} Array con la oferta activada.
 */
export const anadirOferta = (productos, id) => {
    // Se programa en el paso 4

    // Recorremos todos los productos y creamos un array nuevo.
    return productos.map(p => {

        // Si encontramos el producto con ese ID...
        if (p.id === Number(id)) {

            // ...creamos una copia activando su propiedad enOferta.
            return { ...p, enOferta: true };
        }

        // Si no coincide, devolvemos el producto sin modificar.
        return p;
    });
};

/**
 * Quita un producto de las ofertas.
 * @param {Object[]} productos
 * @param {number|string} id
 * @returns {Object[]} Array con la oferta desactivada.
 */
export const quitarOferta = (productos, id) => {
    // Se programa en el paso 4

    // Recorremos los productos para encontrar el que queremos modificar.
    return productos.map(p => {

        // Comprobamos si el ID coincide.
        if (p.id === Number(id)) {

            // Creamos una copia desactivando la oferta.
            return { ...p, enOferta: false };
        }

        // Si no coincide, lo dejamos igual.
        return p;
    });
};


/* =================================
   2. FUNCIONES PARA BUSCAR Y FILTRAR
================================= */

/**
 * Obtiene la ficha de un producto por su ID.
 * @param {Object[]} productos
 * @param {number|string} id
 * @returns {Object|null} Producto encontrado o null.
 */
export const obtenerFicha = (productos, id) => {
    // Se programa en el paso 4

    // find busca el primer producto cuyo ID coincida.
    // Number convierte el ID a número por si llega como texto.
    // Si no encuentra ninguno, ?? devuelve null.
    return productos.find(p => p.id === Number(id)) ?? null;
};

/**
 * Busca productos por su nombre.
 * @param {Object[]} productos
 * @param {string} texto
 * @returns {Object[]} Array de productos encontrados.
 */
export const buscarPorNombre = (productos, texto) => {
    // Se programa en el paso 4

    // Quitamos los espacios del principio y del final.
    // toLowerCase permite buscar sin distinguir mayúsculas y minúsculas.
    const busqueda = texto.trim().toLowerCase();

    // filter devuelve todos los productos cuyo nombre contiene el texto buscado.
    return productos.filter(p => p.nombre.toLowerCase().includes(busqueda));
};

/**
 * Filtra los productos por categoría.
 * @param {Object[]} productos
 * @param {string} categoria
 * @returns {Object[]} Array de productos de esa categoría.
 */
export const filtrarPorCategoria = (productos, categoria) => {
    // Se programa en el paso 4

    // Conservamos únicamente los productos cuya categoría coincide.
    return productos.filter(p => p.categoria === categoria);
};

/**
 * Obtiene los productos que están en oferta.
 * @param {Object[]} productos
 * @returns {Object[]} Array de productos en oferta.
 */
export const filtrarEnOferta = (productos) => {
    // Se programa en el paso 4

    // Devolvemos únicamente los productos que tienen enOferta en true.
    return productos.filter(p => p.enOferta === true);
};

/**
 * Obtiene los productos que están agotados.
 * @param {Object[]} productos
 * @returns {Object[]} Array de productos agotados.
 */
export const filtrarAgotados = (productos) => {
    // Se programa en el paso 4

    // Conservamos los productos cuyo stock es exactamente cero.
    return productos.filter(p => p.stock === 0);
};


/* =================================
   3. FUNCIONES PARA RESUMIR
================================= */

/**
 * Calcula el valor total del almacén.
 * @param {Object[]} productos
 * @returns {number} Valor total del inventario.
 */
export const calcularValorAlmacen = (productos) => {
    // Se programa en el paso 4

    // reduce acumula un resultado recorriendo todos los productos.
    // total comienza en 0.
    return productos.reduce((total, p) =>

        // Sumamos el precio multiplicado por las unidades disponibles.
        total + p.precio * p.stock

    , 0); // Valor inicial del acumulador.
};

/**
 * Obtiene el producto con el precio más alto.
 * @param {Object[]} productos
 * @returns {Object|null} Producto más caro o null.
 */
export const productoMasCaro = (productos) => {
    // Se programa en el paso 4

    // Si el array está vacío, no existe ningún producto más caro.
    if (productos.length === 0) return null;

    // reduce compara los productos y guarda el que tenga el precio más alto.
    return productos.reduce((masCaro, p) => {

        // Si el producto actual es más caro que el guardado...
        if (p.precio > masCaro.precio) return p;

        // ...mantenemos el producto que ya teníamos.
        return masCaro;

    });
};

/**
 * Calcula el número total de unidades disponibles.
 * @param {Object[]} productos
 * @returns {number} Total de unidades.
 */
export const calcularUnidadesTotales = (productos) => {
    // Se programa en el paso 4

    // reduce suma el stock de todos los productos.
    // El acumulador empieza en cero.
    return productos.reduce((total, p) => total + p.stock, 0);
};

/**
 * Calcula el precio medio de los productos.
 * @param {Object[]} productos
 * @returns {number} Precio medio.
 */
export const calcularPrecioMedio = (productos) => {
    // Se programa en el paso 4

    // Evitamos dividir entre cero si no hay productos.
    if (productos.length === 0) return 0;

    // Sumamos los precios de todos los productos.
    const suma = productos.reduce((total, p) => total + p.precio, 0);

    // Dividimos la suma entre el número de productos.
    return suma / productos.length;
};

/**
 * Obtiene un resumen general de la tienda.
 * @param {Object[]} productos
 * @returns {Object} Resumen general de la tienda.
 */
export const resumenTienda = (productos) => {
    // Se programa en el paso 4

    // Creamos un objeto con diferentes estadísticas de la tienda.
    return {

        // Número de productos que hay en el catálogo.
        totalProductos: productos.length,

        // Número total de unidades disponibles.
        unidadesTotales: calcularUnidadesTotales(productos),

        // Valor económico de todo el stock.
        valorAlmacen: calcularValorAlmacen(productos),

        // Cantidad de productos cuyo stock es cero.
        productosAgotados: filtrarAgotados(productos).length,

        // Cantidad de productos que están en oferta.
        productosEnOferta: filtrarEnOferta(productos).length,

        // Precio medio de todos los productos.
        precioMedio: calcularPrecioMedio(productos)
    };
};


/* =================================
   4. FUNCIONES PARA VALIDAR
================================= */

/**
 * Comprueba que los datos de un producto sean correctos.
 * @param {Object} producto
 * @returns {string[]} Array con los mensajes de error.
 */
export const validarProducto = (producto) => {
    // Se programa en el paso 4

    // Creamos un array con todas las reglas que debe cumplir el producto.
    const reglas = [
        {
            // Comprobamos que el nombre sea un texto y no esté vacío.
            correcto: typeof producto.nombre === 'string' && producto.nombre.trim() !== '',
            mensaje: 'El nombre es obligatorio'
        },
        {
            // Comprobamos que la categoría exista dentro de CATEGORIAS.
            correcto: CATEGORIAS.includes(producto.categoria),
            mensaje: 'La categoría no es válida'
        },
        {
            // Comprobamos que el precio sea un número válido mayor que cero.
            correcto: typeof producto.precio === 'number' && Number.isFinite(producto.precio) && producto.precio > 0,
            mensaje: 'El precio debe ser un número mayor que 0'
        },
        {
            // Comprobamos que el stock sea un número entero y no sea negativo.
            correcto: Number.isInteger(producto.stock) && producto.stock >= 0,
            mensaje: 'El stock debe ser un número entero igual o mayor que 0'
        },
        {
            // Comprobamos que enOferta sea un valor booleano: true o false.
            correcto: typeof producto.enOferta === 'boolean',
            mensaje: 'El campo enOferta debe ser true o false'
        }
    ];

    // filter selecciona las reglas que NO se han cumplido.
    // map transforma esas reglas en sus correspondientes mensajes de error.
    return reglas
        .filter(regla => !regla.correcto)
        .map(regla => regla.mensaje);
};