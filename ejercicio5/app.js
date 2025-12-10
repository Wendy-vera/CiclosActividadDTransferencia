// Ejercicio 5 – Tienda de productos 
// Crea un programa que: simule la venta de productos. 
// El usuario podrá registrar la compra de varios artículos hasta que decida no comprar más. 
// Se debe calcular el total de la compra y aplicar un descuento del 10% si el valor supera los $100.000.


import PromptSync from "prompt-sync";
const prompt = PromptSync();

console.log("TIENDA DE PRODUCTOS");

let totalCompra = 0;
let continuar = true;
let numeroProducto = 1;

while (continuar) {
  console.log("\n");
  console.log(`Producto ${numeroProducto} \n`);
  let nombre = prompt('Nombre del producto: ');
  let precio = parseFloat(prompt('Precio del producto: '));
  
  totalCompra += precio;
  console.log(`${nombre} agregado: ${precio}`);
  console.log(`Subtotal actual: ${totalCompra}\n`);
  
  numeroProducto++;
  
  let respuesta = prompt('¿Desea agregar otro producto? (si/no): ').toLowerCase();
  if (respuesta !== 'si' && respuesta !== 's') {
    continuar = false;
    
  }
}

console.log("\n");
console.log("COMPRA");
console.log("--------------------------");
console.log(`Subtotal: ${totalCompra.toFixed(2)}`);

if (totalCompra > 100000) {
  let descuento = totalCompra * 0.10;
  let totalConDescuento = totalCompra - descuento;
  
  console.log(`Descuento (10%): -${descuento.toFixed(2)}`);
  console.log(`TOTAL A PAGAR: ${totalConDescuento.toFixed(2)}`);
} else {
  console.log(`TOTAL A PAGAR: ${totalCompra.toFixed(2)}`);
}
