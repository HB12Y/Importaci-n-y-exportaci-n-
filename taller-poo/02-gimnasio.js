// 2. Sistema de gimnasio

class Cliente {
  constructor(nombre, documento, telefono, edad) {
    this.nombre = nombre;
    this.documento = documento;
    this.telefono = telefono;
    this.edad = edad;
    this.rutinas = [];
  }

  asignarRutina(rutina) {
    this.rutinas.push(rutina);
  }

  mostrarRutinas() {
    console.log("Cliente:", this.nombre, "| Edad:", this.edad);
    console.log("Documento:", this.documento, "| Teléfono:", this.telefono);

    for (const rutina of this.rutinas) {
      rutina.mostrarInformacion();
    }
    console.log("");
  }
}

class Entrenador {
  constructor(nombre, especialidad, telefono) {
    this.nombre = nombre;
    this.especialidad = especialidad;
    this.telefono = telefono;
  }
}

class Rutina {
  constructor(nombre, objetivo, duracion, entrenador) {
    this.nombre = nombre;
    this.objetivo = objetivo;
    this.duracion = duracion;
    this.entrenador = entrenador;
  }

  mostrarInformacion() {
    console.log("Rutina:", this.nombre, "| Duración:", this.duracion, "minutos");
    console.log("Objetivo:", this.objetivo);
    console.log("Entrenador:", this.entrenador.nombre, "| Teléfono:", this.entrenador.telefono);
    console.log("Especialidad:", this.entrenador.especialidad);
  }
}

const cliente1 = new Cliente("Mateo Mora", "2001", "0000000003", 21);
const cliente2 = new Cliente("Luisa Díaz", "2002", "0000000004", 24);

const entrenador1 = new Entrenador("Camila Ríos", "Fuerza", "0000000005");
const entrenador2 = new Entrenador("Juan Paz", "Cardio", "0000000006");

// Camila está encargada de dos rutinas diferentes.
const rutina1 = new Rutina("Pierna", "Fortalecer las piernas", 45, entrenador1);
const rutina2 = new Rutina("Espalda", "Mejorar la postura", 35, entrenador1);
const rutina3 = new Rutina("Bicicleta", "Aumentar la resistencia", 30, entrenador2);

cliente1.asignarRutina(rutina1);
cliente1.asignarRutina(rutina2);
cliente2.asignarRutina(rutina3);

console.log("GIMNASIO");
cliente1.mostrarRutinas();
cliente2.mostrarRutinas();
