// 1. El terreno rectangular
// Un agricultor tiene un terreno rectangular y conoce su base y su altura en metros.
// Quiere calcular tanto el área como el perímetro del terreno para cercarlo y sembrar.
// Diseña un programa en el que él pueda obtener ambos valores.

let base = parseFloat(prompt("Ingresa la base del terreno en metros"));
let altura = parseFloat(prompt("Ingresa la altura del terreno en metros"));

let area = base * altura;
let perimetro = 2 * (base + altura);

console.log(`Area: ${area} m²`);
alert(`Area: ${area} m²`);

console.log(`Perimetro: ${perimetro} m`);
alert(`Perimetro: ${perimetro} m`);