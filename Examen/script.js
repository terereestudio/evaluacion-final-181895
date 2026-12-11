// ===============================
// 1. Diccionario
// ===============================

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

let inputPalabra = document.getElementById("palabra");
let btnDefinicion = document.getElementById("btnDefinicion");
let recuadroCeleste = document.getElementById("recuadroCeleste");

function buscarDefinicion() {
    let palabraBuscada = inputPalabra.value.toLowerCase();
    let resultado = diccionario.find(item => item.palabra == palabraBuscada);

    if (resultado) {
        recuadroCeleste.innerText = resultado.definicion;
    } else {
        recuadroCeleste.innerText = "lo sentimos, nuestro diccionario no dispone de esta esta definición por el momento";
    }
}

btnDefinicion.addEventListener("click", buscarDefinicion);


// ===============================
// 2. Comprando muebles
// ===============================

let contador = document.getElementById("contador");
let total = document.getElementById("total");
let btnComprar = document.getElementById("btnComprar");
let btnSacarItem = document.getElementById("sacarItem");

let precio = 2500;
let cantidad = 0;

function comprar() {
    cantidad = cantidad + 1;
    contador.innerText = cantidad;
    total.innerText = "TOTAL: $" + cantidad * precio;
}

function sacarProducto() {
    if (cantidad > 0) {
        cantidad = cantidad - 1;
        contador.innerText = cantidad;
        total.innerText = "TOTAL: $" + cantidad * precio;
    }
}

btnComprar.addEventListener("click", comprar);
btnSacarItem.addEventListener("click", sacarProducto);


// ===============================
// 3. Sumando productos al stock
// ===============================

let usuarioAdministrador = "Cosme Fulanito";
let password = "Admin123";

// Le cambio el nombre a la lista porque en el ejercicio 9 hay otra lista llamada "productos"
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
    let usuario = prompt("Ingrese su usuario");
    let pass = prompt("Ingrese su contraseña");

    if (usuario == usuarioAdministrador && pass == password) {
        let nombreProducto = prompt("Ingrese el nombre del producto");
        let precioProducto = Number(prompt("Ingrese el precio"));
        let stockProducto = Number(prompt("Ingrese el stock"));

        productosStock.push({
            nombreProducto: nombreProducto,
            precio: precioProducto,
            stock: stockProducto
        });

        console.log(productosStock);
    } else {
        alert("Usted no es administrador");
    }
}

document.getElementById("btnAgregarProducto").addEventListener("click", agregarProducto);


// ===============================
// 4. Jugando con la canción
// ===============================

let cancion = ["mi", "barba", "tiene", "tres", "pelos"];

let frase = document.getElementById("frase");
let inputCancion = document.getElementById("inputCancion");
let btnSacarPalabra = document.getElementById("btnSacarPalabra");

frase.innerText = cancion.join(" ");

function sacarPalabra() {
    let posicion = cancion.indexOf(inputCancion.value);

    if (posicion != -1) {
        cancion.splice(posicion, 1);
        frase.innerText = cancion.join(" ");
    }

    inputCancion.value = "";
}

btnSacarPalabra.addEventListener("click", sacarPalabra);


// ===============================
// 5. Día y noche
// ===============================

let seccionNoche = document.getElementById("seccionNoche");
let tituloNoche = document.getElementById("tituloNoche");
let murcielago = document.getElementById("murcielago");

tituloNoche.addEventListener("mouseover", function () {
    seccionNoche.style.backgroundColor = "darkblue";
    murcielago.style.display = "block";
});

tituloNoche.addEventListener("mouseout", function () {
    seccionNoche.style.backgroundColor = "white";
    murcielago.style.display = "none";
});


// ===============================
// 6. Gestión de turnos
// ===============================

// 1 Lunes, 2 Martes, 3 Miércoles, 4 Jueves, 5 Viernes, 6 Sábado, 7 Domingo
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

function filtrarPorEspecialidad(especialidad) {
    let resultado = turnos.filter(turno => turno.especialidad == especialidad);

    if (resultado.length == 0) {
        return "No se poseen turnos agendados para la especialidad solicitada";
    }
    return resultado;
}

function obtenerProximoTurno(diaActual) {
    let proximoTurno;
    let menorDistancia = 8;

    for (let turno of turnos) {
        let distancia;

        if (turno.diaturno >= diaActual) {
            distancia = turno.diaturno - diaActual;
        } else {
            // el turno es la semana que viene
            distancia = turno.diaturno + 7 - diaActual;
        }

        if (distancia < menorDistancia) {
            menorDistancia = distancia;
            proximoTurno = turno;
        }
    }

    return proximoTurno;
}

console.log(filtrarPorEspecialidad("Pediatría"));
console.log(filtrarPorEspecialidad("Oftalmología"));
console.log(obtenerProximoTurno(6));


// ===============================
// 7. Confirmando contraseña
// ===============================

let formPassword = document.getElementById("formPassword");
let pass1 = document.getElementById("pass1");
let pass2 = document.getElementById("pass2");
let mensajePassword = document.getElementById("mensajePassword");

formPassword.addEventListener("submit", function (e) {
    e.preventDefault();

    let contrasenia = pass1.value;

    if (contrasenia.length < 9) {
        mensajePassword.innerText = "La contraseña debe tener 9 caracteres o más";
    } else if (!contrasenia.includes("!") && !contrasenia.includes("$") && !contrasenia.includes("*")) {
        mensajePassword.innerText = "La contraseña debe tener alguno de estos símbolos: ! $ *";
    } else if (contrasenia != pass2.value) {
        mensajePassword.innerText = "Las contraseñas no coinciden";
    } else {
        mensajePassword.innerText = "Contraseña correcta";
    }
});


// ===============================
// 8. Taller mecánico
// ===============================

let vehiculos = [];

function agregarVehiculo(marca, anio, titular) {
    if (marca == undefined || anio == undefined || titular == undefined) {
        return "no podemos agregar el vehículo ya que falta completar un dato";
    }

    let vehiculo = {
        marca: marca,
        anio: anio,
        titular: titular,
        reparado: false
    };

    vehiculos.push(vehiculo);
    return vehiculos;
}

console.log(agregarVehiculo("Ford", 2018, "Ana López"));
console.log(agregarVehiculo("Fiat", 2020));


// ===============================
// 9. Modificando productos
// ===============================

let productos = [{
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

function sacarStock(nombreProducto, cantidadASacar) {
    let producto = productos.find(p => p.nombre == nombreProducto);

    producto.stock = producto.stock - cantidadASacar;

    if (producto.stock == 0) {
        return "Nos quedamos sin el producto " + producto.nombre + ", reponer!";
    }
    return "Cantidad restante del producto " + producto.nombre + ":" + producto.stock;
}

console.log(sacarStock("pluma", 1));
console.log(sacarStock("cartuchera", 22));


// ===============================
// 10. Veterinaria
// ===============================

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
    let encontrado = pacientes.find(p => p.nombre == paciente);

    if (encontrado == undefined) {
        return "No se encuentra el paciente " + paciente + " entre los pacientes de la veterinaria";
    }

    if (encontrado.veterinario != veterinario) {
        return "El paciente " + paciente + " no esta asignado entre los pacientes de " + veterinario;
    }

    return encontrado;
}

console.log(buscarPaciente("Nino", "Julia"));
console.log(buscarPaciente("Bilbo", "Julia"));
console.log(buscarPaciente("Merlin", "Marcos"));
