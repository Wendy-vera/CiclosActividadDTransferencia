// Ejercicio 1 – Números primos
// Crea un programa que: muestre todos los números primos entre 1 y 50. 
// Utiliza ciclos y condicionales para verificar qué números cumplen la condición de ser primos.

console.log("NÚMEROS PRIMOS ENTRE 1 Y 50\n");

for (let num = 2; num <= 50; num++) {
  let Primo = true;
  
  for (let div = 2; div < num; div++) {
    if (num % div === 0) 
    {
      Primo = false;
      break;
    }
  }
  if (Primo) {
    console.log(num);
  }
}