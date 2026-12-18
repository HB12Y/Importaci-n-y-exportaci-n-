// 3. Sistema de restaurante

class Plato {
  constructor(nombre, categoria, precio, disponible) {
    this.nombre = nombre;
    this.categoria = categoria;
    this.precio = precio;
    this.disponible = disponible;
  }
}

class Cliente {
  constructor(nombre, documento, telefono) {
    this.nombre = nombre;
    this.documento = documento;
    this.telefono = telefono;
    this.pedidos = [];
  }

  realizarPedido(fecha, numeroPedido) {
    const pedido = new Pedido(fecha, numeroPedido, this);
    this.pedidos.push(pedido);
    return pedido;
  }
}

class Pedido {
  constructor(fecha, numeroPedido, cliente) {
    this.fecha = fecha;
    this.numeroPedido = numeroPedido;
    this.cliente = cliente;
    this.platos = [];
  }

  agregarPlato(plato) {
    if (plato.disponible) {
      this.platos.push(plato);
    } else {
      console.log("No hay disponibilidad de", plato.nombre);
    }
  }

  mostrarInformacion() {
    console.log("Pedido:", this.numeroPedido, "| Fecha:", this.fecha);
    console.log("Cliente:", this.cliente.nombre);
    console.log("Documento:", this.cliente.documento, "| Teléfono:", this.cliente.telefono);

    let total = 0;
    for (const plato of this.platos) {
      console.log(plato.nombre, "|", plato.categoria, "| $", plato.precio);
      total = total + plato.precio;
    }
    console.log("Total: $", total);
    console.log("");
  }
}

const plato1 = new Plato("Arroz con pollo", "Plato fuerte", 15000, true);
const plato2 = new Plato("Jugo de mora", "Bebida", 4000, true);
const plato3 = new Plato("Flan", "Postre", 5000, true);
const plato4 = new Plato("Sopa de verduras", "Entrada", 6000, false);

const cliente1 = new Cliente("Sara León", "3001", "0000000007");
const cliente2 = new Cliente("Andrés Vega", "3002", "0000000008");

console.log("RESTAURANTE");
const pedido1 = cliente1.realizarPedido("10/03/2026", 1);
pedido1.agregarPlato(plato1);
pedido1.agregarPlato(plato2);
pedido1.agregarPlato(plato4);

// El mismo jugo hace parte de dos pedidos.
const pedido2 = cliente1.realizarPedido("11/03/2026", 2);
pedido2.agregarPlato(plato2);
pedido2.agregarPlato(plato3);

const pedido3 = cliente2.realizarPedido("11/03/2026", 3);
pedido3.agregarPlato(plato1);

for (const cliente of [cliente1, cliente2]) {
  for (const pedido of cliente.pedidos) {
    pedido.mostrarInformacion();
  }
}
