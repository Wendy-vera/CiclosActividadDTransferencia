// Ejercicio 7 - Contador de pares e impares 
// Crea un programa que: permita al usuario ingresar 10 números. 
// Al final, muestra cuántos fueron pares y cuántos impares.


import PromptSync from "prompt-sync";
const prompt = PromptSync();

console.log("CONTADOR DE PARES E IMPARES\n");
console.log("Ingrese 10 números\n");

let contadorPares = 0;
let contadorImpares = 0;
let numeros = [];

for (let i = 1; i <= 10; i++) {
  let numero = parseInt(prompt(`Número ${i}: `));
  numeros.push(numero);
  
  if (numero % 2 === 0) {
    contadorPares++;
  } else {
    contadorImpares++;
  }
}

console.log("\nNÚMEROS INGRESADOS");
console.log("--------------------------");
for (let i = 0; i < numeros.length; i++) {
  console.log(`${numeros[i]}`);
}

console.log("\nRESULTADOS");
console.log("--------------------------");
console.log(`Números PARES: ${contadorPares}`);
console.log(`Números IMPARES: ${contadorImpares}`);