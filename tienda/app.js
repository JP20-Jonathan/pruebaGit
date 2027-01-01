// ===== Catálogo =====
const productos = [
  { id: 1, nombre: "Camiseta", precio: 20000 },
  { id: 2, nombre: "Pantalón", precio: 45000 },
  { id: 3, nombre: "Gorra", precio: 15000 },
];

// ===== Utilidades =====
function formatearPrecio(valor) {
  return "$" + valor.toLocaleString("es-CO");
}

// ===== Carrito =====
function contarItems(carrito) {
  let cantidad = 0;
  for (const item of carrito) {
    cantidad += item.cantidad;
  }
  return cantidad;
}

function calcularTotal(carrito) {
  let total = 0;
  for (const item of carrito) {
    total += item.precio * item.cantidad;
  }
  return total;
}

function vaciarCarrito(carrito) {
  carrito.length = 0;
  return carrito;
}

// ===== Exportar (para pruebas con Node) =====
if (typeof module !== "undefined") {
  module.exports = { productos, formatearPrecio, contarItems, calcularTotal, vaciarCarrito };
}
