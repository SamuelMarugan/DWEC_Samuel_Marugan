import { Dispositivo } from "./Dispositivo.js";

// Clase hija que hereda de Dispositivo
export class PanelCentral extends Dispositivo {
    // Propiedad estática propia de PanelCentral
    static nivelSeguridad = "Alto";

    // Propiedad privada para proteger el código maestro
    #codigoMaestro;

    constructor(nombre, mensaje, numeroSerie, codigoMaestro) {
        super(nombre, mensaje, numeroSerie);
        this.#codigoMaestro = codigoMaestro;
    }

    // Sobrescribir el método consultar reutilizando el de la clase padre
    consultar() {
        return `${super.consultar()} (Nivel de seguridad: ${PanelCentral.nivelSeguridad})`;
    }

    // Método para comprobar si el código introducido coincide con el privado
    verificarCodigo(codigoUsuario) {
        return codigoUsuario === this.#codigoMaestro;
    }
}
