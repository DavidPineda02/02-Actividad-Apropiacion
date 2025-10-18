// 4. El contador de visitas
// Un sitio web comienza con un contador de visitas en 100. 
// En un día recibe 25 visitas adicionales, luego pierde 10 por un error de registro, y finalmente se duplican las visitas. 
// Representa esta situación y determina cuál es el valor final del contador.

let contador = 100;

contador += 25;
contador -= 10;
contador *= 2;

console.log(`Visitas finales: ${contador}`);
alert(`Visitas finales: ${contador}`);