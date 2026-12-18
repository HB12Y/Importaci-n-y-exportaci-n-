// 1. Sistema de biblioteca

class Libro {
  constructor(titulo, autor, genero, anioPublicacion) {
    this.titulo = titulo;
    this.autor = autor;
    this.genero = genero;
    this.anioPublicacion = anioPublicacion;
  }
}

class Usuario {
  constructor(nombre, documento, telefono) {
    this.nombre = nombre;
    this.documento = documento;
    this.telefono = telefono;
    this.prestamos = [];
  }

  solicitarPrestamo(libro, fechaPrestamo, fechaDevolucion) {
    // "this" es el usuario que solicita el libro.
    const prestamo = new Prestamo(fechaPrestamo, fechaDevolucion, this, libro);
    this.prestamos.push(prestamo);
  }
}

class Prestamo {
  constructor(fechaPrestamo, fechaDevolucion, usuario, libro) {
    this.fechaPrestamo = fechaPrestamo;
    this.fechaDevolucion = fechaDevolucion;
    this.usuario = usuario;
    this.libro = libro;
  }

  mostrarInformacion() {
    console.log("Usuario:", this.usuario.nombre);
    console.log("Documento:", this.usuario.documento, "| Teléfono:", this.usuario.telefono);
    console.log("Libro:", this.libro.titulo, "| Autor:", this.libro.autor);
    console.log("Género:", this.libro.genero, "| Año:", this.libro.anioPublicacion);
    console.log("Préstamo:", this.fechaPrestamo, "| Devolución:", this.fechaDevolucion);
    console.log("");
  }
}

const libro1 = new Libro("Cien años de soledad", "Gabriel García Márquez", "Novela", 1967);
const libro2 = new Libro("El principito", "Antoine de Saint-Exupéry", "Fábula", 1943);
const libro3 = new Libro("La vorágine", "José Eustasio Rivera", "Novela", 1924);

const usuario1 = new Usuario("Laura Gil", "1001", "0000000001");
const usuario2 = new Usuario("David Ruiz", "1002", "0000000002");

usuario1.solicitarPrestamo(libro1, "02/03/2026", "09/03/2026");
usuario1.solicitarPrestamo(libro2, "05/03/2026", "12/03/2026");
usuario2.solicitarPrestamo(libro3, "06/03/2026", "13/03/2026");

console.log("BIBLIOTECA");
for (const usuario of [usuario1, usuario2]) {
  for (const prestamo of usuario.prestamos) {
    prestamo.mostrarInformacion();
  }
}
