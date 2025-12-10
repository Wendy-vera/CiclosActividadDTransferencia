// Ejercicio 2 – Tabla de multiplicar personalizada
// Crea un programa que: dado un número ingresado por el usuario, muestre su tabla de multiplicar hasta el 12. 
// El ciclo debe permitir repetir el proceso si el usuario desea consultar otra tabla.

import PromptSync from "prompt-sync";
const prompt = PromptSync();

console.log("TABLA DE MULTIPLICAR \n");

let numero = parseInt(prompt('Ingrese un número: '));

console.log(`\nTabla del ${numero}:`);
console.log("------------------------\n");

for (let i = 1; i <= 12; i++) {
  console.log(`${numero} x ${i} = ${numero * i}`);
}