// Ejercicio 6 - Juego del adivinador
// Crea un programa que: genere un número aleatorio entre 1 y 20. 
// El usuario intentará adivinarlo y el ciclo repetirá los intentos hasta que lo logre. 
// Cada vez que falle, el programa debe indicar si el número buscado es mayor o menor que el ingresado.


import PromptSync from "prompt-sync";
const prompt = PromptSync();

console.log("JUEGO DEL ADIVINADOR\n");
console.log("Adivina el número entre 1 y 20\n");

// Número aleatorio entre 1 y 20
let numeroSecreto = Math.floor(Math.random() * 20) + 1;
let adivinado = false;
let numeroIntentos = 0;

while (!adivinado) {
  let intento = parseInt(prompt('Ingresa un número (1-20): '));
  numeroIntentos++;
  
  if (intento === numeroSecreto) {
    console.log(`\n¡FELICITACIONES! Adivinaste el número en ${numeroIntentos} intento(s).`);
    console.log(`El número era: ${numeroSecreto}`);
    adivinado = true;

  } else if (intento < numeroSecreto) {
    console.log("El número es MAYOR\n");

  } else {
    console.log("El número es MENOR\n");
  }
}