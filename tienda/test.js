// Pruebas de aceptación del release. Ejecutar con:  node tienda/test.js
const assert = require("assert");
const app = require("./app.js");

const gorra = app.productos.find((p) => p.nombre === "Gorra");
const carrito = [
  { ...app.productos[0], cantidad: 2 }, // Camiseta x2
  { ...gorra, cantidad: 1 },            // Gorra x1
];

const pruebas = {
  "Precio oficial de la gorra es 18000": () => assert.strictEqual(gorra.precio, 18000),
  "Existe formatoMoneda": () => assert.strictEqual(app.formatoMoneda(4000), "$4.000"),
  "Ya no se exporta formatearPrecio": () => assert.strictEqual(app.formatearPrecio, undefined),
  "Total sin cupón incluye IVA": () => assert.strictEqual(app.calcularTotal(carrito), 69020),
  "Total con NAVIDAD10: descuento primero, luego IVA": () => assert.strictEqual(app.calcularTotal(carrito, "NAVIDAD10"), 62118),
  "Cupón inválido no descuenta": () => assert.strictEqual(app.calcularTotal(carrito, "FALSO"), 69020),
  "mostrarAhorro funciona": () => assert.strictEqual(app.mostrarAhorro(carrito, "NAVIDAD10"), "Ahorraste $5.800"),
  "Se exporta IVA": () => assert.strictEqual(app.IVA, 0.19),
};

let fallos = 0;
for (const [nombre, fn] of Object.entries(pruebas)) {
  try { fn(); console.log("✅", nombre); }
  catch (e) { fallos++; console.log("❌", nombre, "->", e.message.split("\n")[0]); }
}
console.log(fallos ? `\n${fallos} prueba(s) fallando` : "\nTodo OK, listo para release 🎉");
process.exit(fallos ? 1 : 0);
