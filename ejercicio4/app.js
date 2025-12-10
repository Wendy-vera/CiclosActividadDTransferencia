// Ejercicio 4 – Promedio de notas
// Crea un programa que: lea las notas de 5 estudiantes. 
// Calcula el promedio de cada uno y determina, mediante condicionales, si aprueba (nota ≥ 3.0) o reprueba. 
// Usa ciclos para ingresar los datos de manera ordenada.

import PromptSync from "prompt-sync";
const prompt = PromptSync();

console.log("PROMEDIO DE NOTAS\n");

let totalEstudiantes = 5;

for (let i = 1; i <= totalEstudiantes; i++) {
  console.log(`Estudiante ${i} \n`);
  let nombre = prompt('Nombre del estudiante: ');
  
  let notas = [];
  let suma = 0;
  
  for (let n = 1; n <= 3; n++) {
    let nota = parseFloat(prompt(`Nota ${n} (0.0 a 5.0): `));
    notas.push(nota);
    suma += nota;
  }
  
  let promedio = suma / notas.length;
  
  console.log(`\nEstudiante: ${nombre}`);
  console.log(`Notas: ${notas.join(", ")}`);
  console.log(`Promedio: ${promedio.toFixed(2)}`);
  
  if (promedio >= 3.0) {
    console.log("Estado: APROBADO\n");
  } else {
    console.log("Estado: REPROBADO\n");
  }
}
