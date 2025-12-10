// Ejercicio 8 - Control de acceso
// Crea un programa que: solicite un usuario y contraseña. 
// El programa debe permitir hasta 3 intentos; si el usuario falla en todos, mostrar un mensaje de “Acceso denegado”. 
// Si acierta, mostrar “Bienvenido”.

import PromptSync from "prompt-sync";
const prompt = PromptSync();

console.log("CONTROL DE ACCESO");
console.log("--------------------------\n");

let USUARIO_CORRECTO = "admin";
let PASSWORD_CORRECTA = "1234";

let MAX_INTENTOS = 3;
let intentosRealizados = 0;
let accesoPermitido = false;

while (intentosRealizados < MAX_INTENTOS && !accesoPermitido) {
  intentosRealizados++;
  console.log(`Intento ${intentosRealizados}/${MAX_INTENTOS}\n`);
  
  let usuario = prompt('Usuario: ');
  let password = prompt('Contraseña: ');
  
  if (usuario === USUARIO_CORRECTO && password === PASSWORD_CORRECTA) {
    console.log("\n¡BIENVENIDO!");
    accesoPermitido = true;
  } else {
    let intentosRestantes = MAX_INTENTOS - intentosRealizados;
    console.log(`Usuario o contraseña incorrectos`);
    
    if (intentosRestantes > 0) {
      console.log(`Te quedan ${intentosRestantes} intento(s)\n`);
    }
  }
}

if (!accesoPermitido) {
  console.log("\nACCESO DENEGADO");
  console.log("Has superado el número máximo de intentos.");
}