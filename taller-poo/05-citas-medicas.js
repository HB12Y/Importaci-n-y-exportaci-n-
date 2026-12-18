// 5. Sistema de citas médicas

class Paciente {
  constructor(nombre, documento, edad, telefono) {
    this.nombre = nombre;
    this.documento = documento;
    this.edad = edad;
    this.telefono = telefono;
    this.citas = [];
  }

  agendarCita(fecha, hora, motivo, medico) {
    // Cada cita queda guardada en la lista del paciente.
    const cita = new Cita(fecha, hora, motivo, this, medico);
    this.citas.push(cita);
  }
}

class Medico {
  constructor(nombre, documento, especialidad, telefono) {
    this.nombre = nombre;
    this.documento = documento;
    this.especialidad = especialidad;
    this.telefono = telefono;
  }
}

class Cita {
  constructor(fecha, hora, motivo, paciente, medico) {
    this.fecha = fecha;
    this.hora = hora;
    this.motivo = motivo;
    this.paciente = paciente;
    this.medico = medico;
  }

  mostrarInformacion() {
    console.log("Fecha:", this.fecha, "| Hora:", this.hora);
    console.log("Motivo:", this.motivo);
    console.log("Paciente:", this.paciente.nombre, "| Edad:", this.paciente.edad);
    console.log("Documento:", this.paciente.documento, "| Teléfono:", this.paciente.telefono);
    console.log("Médico:", this.medico.nombre, "| Especialidad:", this.medico.especialidad);
    console.log("Documento:", this.medico.documento, "| Teléfono:", this.medico.telefono);
    console.log("");
  }
}

const paciente1 = new Paciente("Carlos Soto", "5001", 28, "0000000011");
const paciente2 = new Paciente("Ana Gómez", "5002", 34, "0000000012");

const medico1 = new Medico("Diego Lara", "5003", "Medicina general", "0000000013");
const medico2 = new Medico("Sofía Cano", "5004", "Dermatología", "0000000014");

paciente1.agendarCita("06/04/2026", "09:00", "Control general", medico1);
paciente1.agendarCita("09/04/2026", "14:30", "Revisión de un lunar", medico2);
paciente2.agendarCita("10/04/2026", "10:00", "Lectura de exámenes", medico1);

console.log("CITAS MÉDICAS");
for (const paciente of [paciente1, paciente2]) {
  for (const cita of paciente.citas) {
    cita.mostrarInformacion();
  }
}
