// Pistas iniciales
const pistasArchivadores = [
    ["archivadorA", { orden: 1, letra: "A", texto: "Posición 1: letra 'A' (Archivador A)." }],
    ["archivadorB", { orden: 2, letra: "B", texto: "Posición 2: letra 'B' (Archivador B)." }]
];

const pistasPizarra = [
    ["pizarra1", { orden: 3, letra: "R", texto: "Posición 3: letra 'R' (Pizarra)." }],
    ["pizarra2", { orden: 4, letra: "E", texto: "Posición 4: letra 'E' (Pizarra)." }]
];

// Operador spread para juntar los arrays pistasArchivadores y pistasPizarra
const todasLasPistas = [...pistasArchivadores, ...pistasPizarra];

// Map para guardar las pistas de la sala por clave
const pistasSala = new Map(todasLasPistas);

// Set para almacenar las pistas que recoge el jugador sin que se repitan
const pistasEncontradas = new Set();

// Referencias a los elementos del HTML
const btnArchivadorA = document.getElementById("btn-archivador-a");
const btnArchivadorB = document.getElementById("btn-archivador-b");
const btnPizarra = document.getElementById("btn-pizarra");
const btnVerPistas = document.getElementById("btn-ver-pistas");

const listaPistas = document.getElementById("lista-pistas");
const textoPista = document.getElementById("texto-pista");

const formCodigo = document.getElementById("form-codigo");
const inputCodigo = document.getElementById("input-codigo");
const mensajeResultado = document.getElementById("mensaje-resultado");
const btnSiguiente = document.getElementById("btn-siguiente");

// Función para guardar una pista del Map en el Set
function guardarPista(clave) {
    const pista = pistasSala.get(clave);
    pistasEncontradas.add(pista);

    // Desestructuración para sacar la propiedad texto del objeto pista
    const { texto } = pista;
    return texto;
}

// Eventos de los botones para recoger las pistas
btnArchivadorA.addEventListener("click", function () {
    textoPista.textContent = guardarPista("archivadorA");
});

btnArchivadorB.addEventListener("click", function () {
    textoPista.textContent = guardarPista("archivadorB");
});

btnPizarra.addEventListener("click", function () {
    const pista3 = guardarPista("pizarra1");
    const pista4 = guardarPista("pizarra2");
    textoPista.textContent = `${pista3} | ${pista4}`;
});

// Botón para ver todas las pistas guardadas y ordenadas
btnVerPistas.addEventListener("click", function () {
    listaPistas.innerHTML = "";

    if (pistasEncontradas.size === 0) {
        textoPista.textContent = "Todavía no has recogido ninguna pista.";
        return;
    }

    // Con array.from convertimos los valores del Set en un Array
    const pistasArray = Array.from(pistasEncontradas);

    // Método 1 de Array (sort): ordenar las pistas por su número de orden
    pistasArray.sort((a, b) => a.orden - b.orden);

    for (const pista of pistasArray) {
        const { texto } = pista;
        const li = document.createElement("li");
        li.textContent = texto;
        listaPistas.appendChild(li);
    }

    // Método 2 (map) y Método 3 (join): sacar las letras y unirlas en un texto
    const letras = pistasArray.map((pista) => pista.letra);
    const claveFormada = letras.join("");

    textoPista.textContent = `Pistas guardadas (${pistasArray.length}/4). Letras conseguidas: ${claveFormada}`;
});

// Comprobar la clave final
formCodigo.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const codigoUsuario = inputCodigo.value.trim().toUpperCase();

    if (codigoUsuario === "ABRE") {
        mensajeResultado.textContent = "¡Correcto! Has abierto la puerta.";
        btnSiguiente.disabled = false;
    } else {
        mensajeResultado.textContent = "Clave incorrecta. Revisa las pistas.";
    }
});

// Pasar a la Tercera Sala
btnSiguiente.onclick = function () {
    window.location.href = "../Tercera sala/tercerasala.html";
};
