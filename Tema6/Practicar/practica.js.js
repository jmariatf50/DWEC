// 1. forEach() · Recorrer y mostrar
libros.forEach(libro => {
    console.log(libro.titulo);
});


// 2. map() · Crear un array nuevo
const titulos = libros.map(libro => {
    return libro.titulo;
});


// 3. map() · Crear objetos nuevos
const librosReducidos = libros.map(libro => {
    return {
        titulo: libro.titulo,
        autor: libro.autor
    };
});


// 4. filter() · Filtrar varios elementos
const librosCaros = libros.filter(libro => {
    return libro.precio > 20;
});


// 5. find() · Encontrar el primero
const libroBarato = libros.find(libro => {
    return libro.precio < 15;
});


// 6. reduce() · Sumar
const totalPaginas = libros.reduce((total, libro) => {
    return total + libro.paginas;
}, 0);


// 7. every() · Comprobar si TODOS cumplen
const todosSonLargos = libros.every(libro => {
    return libro.paginas > 200;
});


// 8. some() · Comprobar si ALGUNO cumple
const algunoEsCaro = libros.some(libro => {
    return libro.precio > 28;
});


// 9. join() · Unir textos
const nombres = ["Ana", "Carlos", "Lucía"];

const resultado = nombres.join(" - ");

//Encadenamiento

const resultadoCadena = libros
    .filter(libro => {
        return libro.paginas > 400;
    })
    .map(libro => {
        return libro.titulo;
    })
    .join(" | ");
// CRUD e Inmutabilidad

// CREATE · Añadir
const nuevoArray = [...array, nuevoElemento];


// READ · Buscar uno
const encontrado = array.find(elemento => {
    return elemento.id === id;
}) ?? null;


// READ · Buscar varios
const encontrados = array.filter(elemento => {
    return elemento.stock > 0;
});


// UPDATE · Modificar
const actualizados = array.map(elemento => {
    if (elemento.id === 2) {
        return {
            ...elemento,
            stock: 20
        };
    } else {
        return elemento;
    }
});


// DELETE · Eliminar
const restantes = array.filter(elemento => {
    return elemento.id !== 2;
});

// CRUD encadenado

const pendientesUrgentes = tareas
    .map(tarea => {
        if (tarea.completada === false) {
            return {
                ...tarea,
                urgente: true
            };
        } else {
            return tarea;
        }
    })
    .filter(tarea => {
        return tarea.completada === false;
    });

 //Ordenación con sort()

 // Números: menor a mayor
const ascendente = [...numeros].sort((a, b) => {
    return a - b;
});

// Números: mayor a menor
const descendente = [...numeros].sort((a, b) => {
    return b - a;
});

// Textos: A a Z
const alfabetico = [...nombres].sort((a, b) => {
    return a.localeCompare(b, "es");
});

// Textos: Z a A
const inverso = [...nombres].sort((a, b) => {
    return b.localeCompare(a, "es");
});

// Objetos: ordenar por precio
const ordenados = [...productos].sort((a, b) => {
    return a.precio - b.precio;
});ç

//Filtrar y ordenar datos mezclados

const datos = ["A", 1, 8, -5, 0];

const datosOrdenados = datos
    .filter(valor => {
        return typeof valor === "number" &&
               valor >= 0;
    })
    .sort((a, b) => {
        return a - b;
    });

// A. Plantilla de función pura
export const nombreFuncion1 = (parametros) => {
    return resultado;
};

// B. Las cinco familias y sus estructuras

//1. CAMBIAR

return [...productos, nuevoProducto];

// Modificar
return productos.map(producto => {
    if (producto.id === id) {
        return { ...producto, stock: 10 };
    }
    return producto;
});

// Eliminar
return productos.filter(producto => {
    return producto.id !== id;
});

//2. BUSCAR Y FILTRAR

// Buscar uno
return productos.find(producto => {
    return producto.id === Number(id);
}) ?? null;

// Buscar varios
return productos.filter(producto => {
    return producto.categoria === categoria;
});

//3. ORDENAR

return [...productos].sort((a, b) => {
    return a[campo] - b[campo];
});


//Esta comparación sirve para campos numéricos. Para nombres se utiliza localeCompare().

//4. RESUMIR

return productos.reduce((total, producto) => {
    return total + producto.stock;
}, 0);

//5. VALIDAR

const errores = [];

if (producto.nombre.trim() === "") {
    errores.push("El nombre es obligatorio");
}

return errores;

//C. Funciones importantes del servicio

// BUSCAR UN PRODUCTO POR ID

export const obtenerProductoPorId = (productos, id) => {
    return productos.find(producto => {
        return producto.id === Number(id);
    }) ?? null;
};


// OBTENER PRODUCTOS AGOTADOS

export const obtenerProductosAgotados = (productos) => {
    return productos.filter(producto => {
        return producto.stock === 0;
    });
};


// OBTENER PRODUCTOS EN OFERTA

export const obtenerProductosEnOferta = (productos) => {
    return productos.filter(producto => {
        return producto.enOferta === true;
    });
};


// FILTRAR POR CATEGORÍA

export const filtrarPorCategoria = (
    productos,
    categoria = "todas"
) => {
    if (categoria === "todas") {
        return [...productos];
    }

    return productos.filter(producto => {
        return producto.categoria === categoria;
    });
};


// CALCULAR STOCK TOTAL

export const calcularStockTotal = (productos) => {
    return productos.reduce((total, producto) => {
        return total + producto.stock;
    }, 0);
};


// CALCULAR VALOR DEL ALMACÉN

export const calcularValorAlmacen = (productos) => {
    return productos.reduce((total, producto) => {
        return total + producto.precio * producto.stock;
    }, 0);
};


// OBTENER PRODUCTO MÁS CARO

export const obtenerProductoMasCaro = (productos) => {
    return productos.reduce((masCaro, producto) => {
        if (masCaro === null || producto.precio > masCaro.precio) {
            return producto;
        }
        return masCaro;
    }, null);
};

// D. JSDoc: cómo diseñar las funciones

/**
 * Explicación de lo que hace.
 * @param {TIPO} parametro
 * @returns {TIPO} Resultado.
 */
export const nombreFuncion = (parametro) => {
    // Se programa después
};

// E. Validaciones del producto

export const validarPrecio = (precio) => {
    const errores = [];

    if (typeof precio !== "number" || !Number.isFinite(precio)) {
        errores.push("El precio debe ser un número válido");
    } else {
        if (precio < 0) {
            errores.push("El precio no puede ser negativo");
        }

        if (Math.abs(precio * 100 - Math.round(precio * 100)) > 1e-8) {
            errores.push("Máximo dos decimales");
        }
    }

    return errores;
};