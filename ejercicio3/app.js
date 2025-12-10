// Ejercicio 3 – Cajero automático 
// Crea un programa que: simule un cajero automático. El usuario inicia con un saldo definido en una variable constante. 
// Podrá retirar dinero varias veces mientras tenga fondos suficientes. 
// Si intenta retirar más de lo que tiene, debe aparecer un mensaje de error y no permitir la transacción.


import PromptSync from "prompt-sync";
const prompt = PromptSync();

console.log("CAJERO AUTOMÁTICO \n");

const SALDO_INICIAL = 500000;
let saldo = SALDO_INICIAL;

console.log(`Saldo inicial: ${saldo}\n`);

let continuar = true;

while (continuar) {
  console.log(`Saldo disponible: ${saldo}`);
  let montoRetiro = parseInt(prompt('Ingrese el monto a retirar:'));
  
  if (montoRetiro > saldo) {
    console.log("Saldo insuficientes");
    console.log(`Saldo disponible: ${saldo}\n`);
  } else {
    saldo -= montoRetiro;
    console.log("Retiro exitoso");
    console.log(`Nuevo saldo: ${saldo}\n`);
  }
  
  if (saldo === 0) {
    console.log("Sin saldo");
    continuar = false;
  } else {
    let respuesta = prompt('¿Desea realizar otro retiro? (si/no): ').toLowerCase();
    if (respuesta !== 'si' && respuesta !== 's') {
      continuar = false;
    }
  }
}