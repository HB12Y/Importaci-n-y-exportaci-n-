// 4. Sistema de alquiler de vehículos

class Vehiculo {
  constructor(placa, marca, modelo, tipo) {
    this.placa = placa;
    this.marca = marca;
    this.modelo = modelo;
    this.tipo = tipo;
  }
}

class Cliente {
  constructor(nombre, documento, telefono) {
    this.nombre = nombre;
    this.documento = documento;
    this.telefono = telefono;
    this.alquileres = [];
  }

  realizarAlquiler(vehiculo, fechaInicio, fechaFin) {
    const alquiler = new Alquiler(fechaInicio, fechaFin, this, vehiculo);
    this.alquileres.push(alquiler);
  }
}

class Alquiler {
  constructor(fechaInicio, fechaFin, cliente, vehiculo) {
    this.fechaInicio = fechaInicio;
    this.fechaFin = fechaFin;
    this.cliente = cliente;
    this.vehiculo = vehiculo;
  }

  mostrarInformacion() {
    console.log("Cliente:", this.cliente.nombre);
    console.log("Documento:", this.cliente.documento, "| Teléfono:", this.cliente.telefono);
    console.log("Vehículo:", this.vehiculo.marca, this.vehiculo.modelo);
    console.log("Placa:", this.vehiculo.placa, "| Tipo:", this.vehiculo.tipo);
    console.log("Inicio:", this.fechaInicio, "| Fin:", this.fechaFin);
    console.log("");
  }
}

const vehiculo1 = new Vehiculo("ABC123", "Renault", "Logan 2022", "Automóvil");
const vehiculo2 = new Vehiculo("XYZ456", "Toyota", "Hilux 2024", "Camioneta");

const cliente1 = new Cliente("Nicolás López", "4001", "0000000009");
const cliente2 = new Cliente("María Ortiz", "4002", "0000000010");

cliente1.realizarAlquiler(vehiculo1, "01/04/2026", "04/04/2026");
cliente1.realizarAlquiler(vehiculo2, "10/04/2026", "12/04/2026");
cliente2.realizarAlquiler(vehiculo1, "15/04/2026", "18/04/2026");

console.log("ALQUILER DE VEHÍCULOS");
for (const cliente of [cliente1, cliente2]) {
  for (const alquiler of cliente.alquileres) {
    alquiler.mostrarInformacion();
  }
}
