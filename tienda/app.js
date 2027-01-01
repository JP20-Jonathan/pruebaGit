// ===== Catálogo =====
const productos = [
  { id: 1, nombre: "Camiseta", precio: 20000 },
  { id: 2, nombre: "Pantalón", precio: 45000 },
  { id: 3, nombre: "Gorra", precio: 18000 },
];

// ===== Utilidades =====
function formatoMoneda(valor) {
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

const IVA = 0.19;

function calcularTotal(carrito) {
  let subtotal = 0;
  for (const item of carrito) {
    subtotal += item.precio * item.cantidad;
  }
  return Math.round(subtotal * (1 + IVA));
}

function vaciarCarrito(carrito) {
  carrito.length = 0;
  return carrito;
}

// ===== Exportar (para pruebas con Node) =====
if (typeof module !== "undefined") {
  module.exports = { productos, formatoMoneda, contarItems, calcularTotal, vaciarCarrito, IVA };
}
