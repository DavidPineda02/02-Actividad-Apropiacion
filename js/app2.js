// 2. Las tres notas del estudiante
// Un aprendiz obtuvo tres notas en sus evaluaciones. Necesita calcular el promedio
// para saber cómo le fue en la asignatura. Crea un programa que, a partir de tres
// valores numéricos, muestre el promedio en pantalla.

let nota1 = parseFloat(prompt("Ingresa la primera nota"));
let nota2 = parseFloat(prompt("Ingresa la segunda nota"));
let nota3 = parseFloat(prompt("Ingresa la tercera nota"));

let promedio = (nota1 + nota2 + nota3) / 3;

console.log(`Promedio: ${promedio}`);
alert(`Promedio: ${promedio}`);