// Objeto base de la caja fuerte con un objeto anidado (datos)
const cajaBase = {
    modelo: "Segur-24",
    estado: "cerrada",
    datos: {
        anioFabricacion: 1987,
        codigoReal: "4387"
    }
};

// Objeto con propiedades de tipos de datos simples
const configBase = {
    nombre: "El despacho cerrado",
    intentos: 0,
    abierta: false
};

// Objeto principal de la sala creado clonando
const despacho = Object.assign({}, configBase, {
    // Objetos anidados
    mesa: {
        material: "madera",
        patas: 4,
        cajon: {
            cantidad: 3,
            pista: "Las dos primeras cifras del código son 43 (4 patas y 3 cajones)."
        }
    },
    nota: {
        autor: "Director",
        texto: "Las dos últimas cifras son los dos últimos dígitos del año de la caja fuerte."
    },

    // Clonación profunda con structuredClone para copiar también el objeto anidado "datos"
    cajaFuerte: structuredClone(cajaBase),

    // Propiedades con funciones (métodos del objeto usando "this" y encadenamiento opcional "?.")
    examinarMesa: function () {
        const pistaCajon = this.mesa?.cajon?.pista ?? "No hay pistas en el cajón.";
        return `La mesa es de ${this.mesa?.material}. Dentro del cajón hay un papel: "${pistaCajon}"`;
    },

    leerNota: function () {
        const autor = this.nota?.autor ?? "Desconocido";
        const texto = this.nota?.texto ?? "La nota está en blanco.";
        return `Nota de ${autor}: "${texto}"`;
    },

    revisarCaja: function () {
        const modelo = this.cajaFuerte?.modelo ?? "Sin modelo";
        const anio = this.cajaFuerte?.datos?.anioFabricacion ?? "desconocido";
        return `Caja fuerte modelo ${modelo} (año ${anio}). Estado actual: ${this.cajaFuerte?.estado}.`;
    },

    comprobarCodigo: function (codigoUsuario) {
        this.intentos++;
        const codigoCorrecto = this.cajaFuerte?.datos?.codigoReal;

        if (codigoUsuario === codigoCorrecto) {
            this.abierta = true;
            this.cajaFuerte.estado = "abierta";
            return true;
        }
        return false;
    }
});

// Referencias a los elementos del DOM
const btnMesa = document.getElementById("btn-mesa");
const btnNota = document.getElementById("btn-nota");
const btnCaja = document.getElementById("btn-caja");
const textoPista = document.getElementById("texto-pista");

const formCodigo = document.getElementById("form-codigo");
const inputCodigo = document.getElementById("input-codigo");
const mensajeResultado = document.getElementById("mensaje-resultado");
const btnSiguiente = document.getElementById("btn-siguiente");

// Eventos para examinar los objetos de la sala
btnMesa.addEventListener("click", function () {
    textoPista.textContent = despacho.examinarMesa();
});

btnNota.addEventListener("click", function () {
    textoPista.textContent = despacho.leerNota();
});

btnCaja.addEventListener("click", function () {
    textoPista.textContent = despacho.revisarCaja();
});

// Manejo de errores para pasar de pantalla
formCodigo.addEventListener("submit", function (evento) {
    evento.preventDefault();

    try {
        const codigo = inputCodigo.value.trim();

        if (codigo === "") {
            throw new Error("Debes introducir un código antes de comprobar.");
        }

        if (!/^\d{4}$/.test(codigo)) {
            throw new Error("El código debe estar formado exactamente por 4 números.");
        }

        if (despacho.comprobarCodigo(codigo)) {
            mensajeResultado.textContent = `¡Correcto! Has abierto la puerta en ${despacho.intentos} intento(s).`;
            btnSiguiente.disabled = false;
        } else {
            mensajeResultado.textContent = `Código incorrecto. Llevas ${despacho.intentos} intento(s). Revisa las pistas.`;
        }
    } catch (error) {
        mensajeResultado.textContent = `Error: ${error.message}`;
    }
});

// Cambio de pantalla a la Segunda Sala
btnSiguiente.onclick = function () {
    window.location.href = "../Segunda sala/segundasala.html";
};
