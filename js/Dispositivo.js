// Clase base para los dispositivos de la tercera sala
export class Dispositivo {
    // Propiedad estática compartida por toda la clase
    static totalDispositivos = 0;

    // Propiedad privada
    #numeroSerie;

    constructor(nombre, mensaje, numeroSerie) {
        this.nombre = nombre;
        this.mensaje = mensaje;
        this.#numeroSerie = numeroSerie;
        Dispositivo.totalDispositivos++;
    }

    // Método privado (#)
    #obtenerEtiquetaSerie() {
        return `[S/N: ${this.#numeroSerie}]`;
    }

    // Método público que usa el método privado
    consultar() {
        return `${this.nombre} ${this.#obtenerEtiquetaSerie()}: ${this.mensaje}`;
    }

    // Método estático de la clase
    static obtenerTotal() {
        return Dispositivo.totalDispositivos;
    }
}
