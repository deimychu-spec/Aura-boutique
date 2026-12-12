// Variables para guardar el conteo y el total del carrito
let cantidadArticulos = 0;
let totalPagar = 0;

// Función 1: Mostrar promoción en la página de inicio
function mostrarPromo() {
  const parrafo = document.getElementById("mensaje-promo");
  parrafo.textContent = "🎉 ¡Usa el código AURA15 para obtener un 15% de descuento en tu primera compra!";
}

// Función 2: Agregar productos al carrito y actualizar la pantalla
function agregarAlCarrito(nombreProducto, precio) {
  cantidadArticulos = cantidadArticulos + 1;
  totalPagar = totalPagar + precio;

  // Actualizamos los números en el HTML
  document.getElementById("contador-carrito").textContent = cantidadArticulos;
  document.getElementById("total-carrito").textContent = totalPagar;

  alert("Agregaste: " + nombreProducto + " ($" + precio + " MXN)");
}

// Función 3: Reiniciar el carrito a cero
function vaciarCarrito() {
  cantidadArticulos = 0;
  totalPagar = 0;

  document.getElementById("contador-carrito").textContent = cantidadArticulos;
  document.getElementById("total-carrito").textContent = totalPagar;
}

// Función 4: Responder al formulario de la página de Accesorios
function enviarConsulta(evento) {
  evento.preventDefault(); // Evita que la página se recargue

  const nombreUsuario = document.getElementById("nombre").value;
  const categoria = document.getElementById("producto").value;
  const respuesta = document.getElementById("respuesta-formulario");

  respuesta.textContent = "¡Gracias, " + nombreUsuario + "! Pronto te enviaremos nuestro catálogo completo de " + categoria + ".";
}