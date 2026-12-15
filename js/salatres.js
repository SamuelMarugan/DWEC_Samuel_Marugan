// Importación de las clases desde sus módulos
import { Dispositivo } from "./Dispositivo.js";
import { PanelCentral } from "./PanelCentral.js";

// Creación de los objetos a partir de las clases importadas
const terminal = new Dispositivo(
    "Terminal A",
    "Primera parte del código maestro: 90",
    "T-100"
);

const lector = new Dispositivo(
    "Lector de tarjetas",
    "Segunda parte del código maestro: 21",
    "L-200"
);

const panel = new PanelCentral(
    "Panel central",
    "Une las dos partes del código para desbloquear la salida.",
    "P-999",
    "9021"
);

// Referencias a los elementos del HTML
const btnTerminal = document.getElementById("btn-terminal");
const btnLector = document.getElementById("btn-lector");
const btnPanel = document.getElementById("btn-panel");
const textoPista = document.getElementById("texto-pista");

const formCodigo = document.getElementById("form-codigo");
const inputCodigo = document.getElementById("input-codigo");
const mensajeResultado = document.getElementById("mensaje-resultado");
const btnFinalizar = document.getElementById("btn-finalizar");

// Eventos para consultar cada dispositivo
btnTerminal.addEventListener("click", function () {
    textoPista.textContent = terminal.consultar();
});

btnLector.addEventListener("click", function () {
    textoPista.textContent = lector.consultar();
});

btnPanel.addEventListener("click", function () {
    // Comprobación de clase con instanceof y llamada a método estático
    if (panel instanceof PanelCentral) {
        textoPista.textContent = `${panel.consultar()} | Dispositivos en sala: ${Dispositivo.obtenerTotal()}`;
    }
});

// Comprobar el código maestro
formCodigo.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const codigoUsuario = inputCodigo.value.trim();

    if (panel.verificarCodigo(codigoUsuario)) {
        mensajeResultado.textContent = "¡Código maestro correcto! Ya puedes salir del Escape Room.";
        btnFinalizar.disabled = false;
    } else {
        mensajeResultado.textContent = "Código incorrecto. Consulta los dispositivos de la sala.";
    }
});

// Botón final para reiniciar desde la Primera Sala
btnFinalizar.onclick = function () {
    alert("¡Enhorabuena! Has completado todas las salas del Escape Room.");
    window.location.href = "../Primera sala/index.html";
};
