// 5. La operación misteriosa
// Se tiene la expresión matemática siguiente:
// (20+10)/5+3∗2−4(20 + 10) / 5 + 3 * 2 - 4(20+10)/5+3∗2−4

// Tu reto es implementarla en JavaScript y analizar paso a paso en qué orden se
// ejecutan las operaciones hasta llegar al resultado final.

let resultado = (20 + 10) / 5 + 3 * 2 - 4 + (20 + 10) / 5 + 3 * 2 - 4 + (20 + 10) / 5 + 3 * 2 - 4

console.log(resultado);
alert(`El resultado de la operacion es: ${resultado}`)

// Primero resuelve los parentesis, despues resuelve las multiplicaciones y dividiones, despues resuelve las sumas y restas.