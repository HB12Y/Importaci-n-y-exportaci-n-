# Taller de programación orientada a objetos

Cinco ejercicios en JavaScript. Cada archivo define tres clases, crea objetos de ejemplo y muestra sus datos en la consola.

| Ejercicio | Clases | Ejemplo |
| --- | --- | --- |
| [1. Biblioteca](01-biblioteca.js) | Libro, Usuario y Prestamo | Laura solicita dos libros y David solicita uno. |
| [2. Gimnasio](02-gimnasio.js) | Cliente, Entrenador y Rutina | Mateo tiene dos rutinas a cargo de Camila. |
| [3. Restaurante](03-restaurante.js) | Plato, Cliente y Pedido | El jugo de mora aparece en dos pedidos. La sopa está agotada y se excluye del total. |
| [4. Alquiler de vehículos](04-vehiculos.js) | Vehiculo, Cliente y Alquiler | Nicolás alquila dos vehículos en fechas distintas. |
| [5. Citas médicas](05-citas-medicas.js) | Paciente, Medico y Cita | Carlos tiene citas con dos médicos de distintas especialidades. |

## Cómo ejecutar los ejercicios

Con Node.js instalado, abre una terminal en la carpeta del taller y ejecuta el comando del ejercicio que quieras revisar.

```bash
node 01-biblioteca.js
node 02-gimnasio.js
node 03-restaurante.js
node 04-vehiculos.js
node 05-citas-medicas.js
```

Cada archivo funciona por separado y usa únicamente JavaScript. Los datos de las personas son ficticios y los precios están en pesos colombianos.

## Cómo se relacionan los objetos

En la biblioteca, cada usuario empieza con una lista vacía de préstamos. Cuando Laura pide un libro, el método `solicitarPrestamo` crea un objeto `Prestamo` con el usuario, el libro y las fechas. Después lo guarda en la lista con `push`.

En el restaurante, cada pedido tiene su propia lista de platos. El mismo objeto `plato2` se agrega a dos pedidos. Para comprobar cómo funciona la disponibilidad, cambia el último valor de `plato4` de `false` a `true` y ejecuta de nuevo el ejercicio. El primer pedido pasa de $19.000 a $25.000.
