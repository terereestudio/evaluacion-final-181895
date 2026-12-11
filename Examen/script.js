// =====================================================
// Evaluación Final: Trabajo Integrador - JavaScript
// =====================================================


// =====================================================
// 1. Diccionario
// =====================================================

let diccionario = [{
    palabra: "peregrino",
    definicion: "Persona Que anda o viaja por tierras extrañas que presentan dificultades.",
}, {
    palabra: "berenjena",
    definicion: "planta de fruto comestible, generalmente anual, del género Solanum dentro de la familia de las solanáceas",
}, {
    palabra: "bucle",
    definicion: "secuencia de instrucciones de código que se ejecuta repetidas veces.//Curva en forma de rizo que se forma en determinadas cosas. ",
}, {
    palabra: "estetoscopio",
    definicion: "Instrumento médico que sirve para explorar los sonidos producidos por los órganos de las cavidades del pecho y del abdomen.",
}, {
    palabra: "recoleccion",
    definicion: "Acción o actividad de recolectar los frutos de la tierra.Conjunto de frutos recolectados.",
}];

const inputPalabra = document.getElementById("palabra");
const btnDefinicion = document.getElementById("btnDefinicion");
const recuadroCeleste = document.getElementById("recuadroCeleste");

function buscarDefinicion() {
    // Pasamos a minúsculas y quitamos espacios para que "Peregrino " también funcione
    const palabraIngresada = inputPalabra.value.trim().toLowerCase();

    const resultado = diccionario.find(function (item) {
        return item.palabra === palabraIngresada;
    });

    if (resultado) {
        recuadroCeleste.innerText = resultado.definicion;
    } else {
        recuadroCeleste.innerText = "lo sentimos, nuestro diccionario no dispone de esta esta definición por el momento";
    }
}

btnDefinicion.addEventListener("click", buscarDefinicion);

// Evitamos que el formulario recargue la página si se presiona Enter
document.getElementById("formDiccionario").addEventListener("submit", function (e) {
    e.preventDefault();
    buscarDefinicion();
});


// =====================================================
// 2. Comprando muebles
// =====================================================

const contador = document.getElementById("contador");
const total = document.getElementById("total");
const btnComprar = document.getElementById("btnComprar");
const btnSacarItem = document.getElementById("sacarItem");
const precioSilla = Number(document.getElementById("precioSilla").innerText);

let cantidadProductos = 0;

function actualizarCanasto() {
    contador.innerText = cantidadProductos;
    total.innerText = "TOTAL: $" + cantidadProductos * precioSilla;
}

function comprar() {
    cantidadProductos++;
    actualizarCanasto();
}

function sacarProducto() {
    // No podemos tener menos de 0 productos
    if (cantidadProductos > 0) {
        cantidadProductos--;
        actualizarCanasto();
    }
}

btnComprar.addEventListener("click", comprar);
btnSacarItem.addEventListener("click", sacarProducto);


// =====================================================
// 3. Sumando productos al stock
// =====================================================

let usuarioAdministrador = "Cosme Fulanito";
let password = "Admin123";

// Se renombra a "productosStock" para no chocar con la lista del ejercicio 9
let productosStock = [{
    nombre: "remera",
    precio: 2500,
    stock: 40
}, {
    nombre: "buzo",
    precio: 5750,
    stock: 32
}];

function agregarProducto() {
    const usuario = prompt("Ingrese su usuario:");
    const pass = prompt("Ingrese su contraseña:");

    if (usuario !== usuarioAdministrador || pass !== password) {
        alert("Usuario o contraseña incorrectos. Solo el administrador puede agregar productos.");
        return;
    }

    // El administrador ingresa los datos de a uno por vez
    const nombreProducto = prompt("Ingrese el nombre del producto:");
    const precio = Number(prompt("Ingrese el precio del producto:"));
    const stock = Number(prompt("Ingrese el stock del producto:"));

    if (!nombreProducto || isNaN(precio) || isNaN(stock)) {
        alert("Datos inválidos, no se agregó el producto.");
        return;
    }

    const nuevoProducto = {
        nombreProducto: nombreProducto,
        precio: precio,
        stock: stock
    };

    productosStock.push(nuevoProducto);
    alert("Producto agregado: " + nombreProducto);
    console.log("Ejercicio 3 - Lista de productos actualizada:", productosStock);
}

document.getElementById("btnAgregarProducto").addEventListener("click", agregarProducto);


// =====================================================
// 4. Jugando con la canción
// =====================================================

let cancion = ["mi", "barba", "tiene", "tres", "pelos"];

const frase = document.getElementById("frase");
const inputCancion = document.getElementById("inputCancion");
const btnSacarPalabra = document.getElementById("btnSacarPalabra");

function mostrarCancion() {
    frase.innerText = cancion.join(" ");
}

function sacarPalabra() {
    const palabra = inputCancion.value.trim().toLowerCase();
    const posicion = cancion.indexOf(palabra);

    if (posicion !== -1) {
        cancion.splice(posicion, 1);
        mostrarCancion();
    }

    inputCancion.value = "";
}

mostrarCancion();
btnSacarPalabra.addEventListener("click", sacarPalabra);

document.getElementById("formCancion").addEventListener("submit", function (e) {
    e.preventDefault();
    sacarPalabra();
});


// =====================================================
// 5. Día y noche
// =====================================================

const seccionNoche = document.getElementById("seccionNoche");
const tituloNoche = document.getElementById("tituloNoche");
const murcielago = document.getElementById("murcielago");

tituloNoche.addEventListener("mouseover", function () {
    seccionNoche.style.backgroundColor = "darkblue";
    murcielago.classList.remove("oculto");
});

tituloNoche.addEventListener("mouseout", function () {
    seccionNoche.style.backgroundColor = "white";
    murcielago.classList.add("oculto");
});


// =====================================================
// 6. Gestión de turnos
// =====================================================

// Días: 1 Lunes, 2 Martes, 3 Miércoles, 4 Jueves, 5 Viernes, 6 Sábado, 7 Domingo
const turnos = [{
    especialidad: "Cardiología",
    paciente: "Marcos González",
    diaturno: 1,
    horario: "09:30"
}, {
    especialidad: "Dermatología",
    paciente: "Juana Pérez",
    diaturno: 3,
    horario: "11:00"
}, {
    especialidad: "Pediatría",
    paciente: "Lucio Fernández",
    diaturno: 4,
    horario: "15:45"
}, {
    especialidad: "Traumatología",
    paciente: "Carla Ruiz",
    diaturno: 5,
    horario: "08:15"
}];

function filtrarTurnosPorEspecialidad(especialidad) {
    const resultado = turnos.filter(function (turno) {
        return turno.especialidad.toLowerCase() === especialidad.toLowerCase();
    });

    if (resultado.length === 0) {
        return "No se poseen turnos agendados para la especialidad solicitada";
    }
    return resultado;
}

function obtenerProximoTurno(diaActual) {
    let proximoTurno = null;
    let menorDistancia = 8;

    for (const turno of turnos) {
        // Cuántos días faltan para el turno, dando la vuelta a la semana.
        // Ej: hoy viernes (5) y turno lunes (1): (1 - 5 + 7) % 7 = 3 días
        const distancia = (turno.diaturno - diaActual + 7) % 7;

        if (distancia < menorDistancia) {
            menorDistancia = distancia;
            proximoTurno = turno;
        }
    }

    return proximoTurno;
}

console.log("Ejercicio 6 - Turnos de Pediatría:", filtrarTurnosPorEspecialidad("Pediatría"));
console.log("Ejercicio 6 - Turnos de Oftalmología:", filtrarTurnosPorEspecialidad("Oftalmología"));
console.log("Ejercicio 6 - Próximo turno si hoy es Sábado (6):", obtenerProximoTurno(6));
console.log("Ejercicio 6 - Próximo turno si hoy es Martes (2):", obtenerProximoTurno(2));


// =====================================================
// 7. Confirmando contraseña
// =====================================================

const formPassword = document.getElementById("formPassword");
const pass1 = document.getElementById("pass1");
const pass2 = document.getElementById("pass2");
const mensajePassword = document.getElementById("mensajePassword");

function verificarContrasenia(contrasenia, confirmacion) {
    if (contrasenia.length < 9) {
        return "La contraseña debe tener 9 caracteres o más";
    }

    if (!contrasenia.includes("!") && !contrasenia.includes("$") && !contrasenia.includes("*")) {
        return "La contraseña debe tener alguno de estos símbolos: ! $ *";
    }

    if (contrasenia !== confirmacion) {
        return "Las contraseñas no coinciden";
    }

    return "Contraseña válida";
}

formPassword.addEventListener("submit", function (e) {
    e.preventDefault();
    const resultado = verificarContrasenia(pass1.value, pass2.value);
    mensajePassword.innerText = resultado;
    mensajePassword.style.color = resultado === "Contraseña válida" ? "green" : "red";
});


// =====================================================
// 8. Taller mecánico
// =====================================================

let vehiculos = [];

function agregarVehiculo(marca, anio, titular) {
    if (marca === undefined || anio === undefined || titular === undefined) {
        return "no podemos agregar el vehículo ya que falta completar un dato";
    }

    const vehiculo = {
        marca: String(marca),
        anio: Number(anio),
        titular: String(titular),
        reparado: false
    };

    vehiculos.push(vehiculo);
    return vehiculo;
}

console.log("Ejercicio 8 -", agregarVehiculo("Ford", 2018, "Ana López"));
console.log("Ejercicio 8 -", agregarVehiculo("Fiat", 2020));
console.log("Ejercicio 8 - Vehículos en el taller:", vehiculos);


// =====================================================
// 9. Modificando productos
// =====================================================

// Se renombra a "productosLibreria" para no chocar con la lista del ejercicio 3
let productosLibreria = [{
    nombre: "agenda 2026",
    precio: 35000,
    stock: 100
}, {
    nombre: "cartuchera",
    precio: 11400,
    stock: 22
}, {
    nombre: "pluma",
    precio: 30000,
    stock: 3
}, {
    nombre: "crayones jumbo",
    precio: 4600,
    stock: 47
}, {
    nombre: "cuaderno a4",
    precio: 8100,
    stock: 111
}];

function sacarStock(nombreProducto, cantidad) {
    const producto = productosLibreria.find(function (p) {
        return p.nombre === nombreProducto;
    });

    if (!producto) {
        return "No se encontró el producto " + nombreProducto;
    }

    if (cantidad > producto.stock) {
        return "No hay stock suficiente del producto " + producto.nombre + ". Stock actual: " + producto.stock;
    }

    producto.stock = producto.stock - cantidad;

    if (producto.stock === 0) {
        return "Nos quedamos sin el producto " + producto.nombre + ", reponer!";
    }
    return "Cantidad restante del producto " + producto.nombre + ":" + producto.stock;
}

console.log("Ejercicio 9 -", sacarStock("pluma", 1));
console.log("Ejercicio 9 -", sacarStock("cartuchera", 22));


// =====================================================
// 10. Veterinaria
// =====================================================

let pacientes = [{
    nombre: "Pepito",
    edad: 2,
    tipo: "perro",
    veterinario: "Julia"
}, {
    nombre: "Merlin",
    edad: 10,
    tipo: "gato",
    veterinario: "Marcos"
}, {
    nombre: "Pipo",
    edad: 12,
    tipo: "hamster",
    veterinario: "Julia"
}, {
    nombre: "Ara",
    edad: 4,
    tipo: "perro",
    veterinario: "Luciano"
}, {
    nombre: "Berlin",
    edad: 8,
    tipo: "gato",
    veterinario: "Nora"
}, {
    nombre: "Nino",
    edad: 3,
    tipo: "perro",
    veterinario: "Marcos"
}];

function buscarPaciente(paciente, veterinario) {
    const encontrado = pacientes.find(function (p) {
        return p.nombre === paciente;
    });

    if (!encontrado) {
        return "No se encuentra el paciente " + paciente + " entre los pacientes de la veterinaria";
    }

    if (encontrado.veterinario !== veterinario) {
        return "El paciente " + paciente + " no esta asignado entre los pacientes de " + veterinario;
    }

    return encontrado;
}

console.log("Ejercicio 10 -", buscarPaciente("Nino", "Julia"));
console.log("Ejercicio 10 -", buscarPaciente("Bilbo", "Julia"));
console.log("Ejercicio 10 -", buscarPaciente("Merlin", "Marcos"));
