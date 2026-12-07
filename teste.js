const frutas = ["maçã", "banana", "uva", "laranja", "pera", "manga"];

const inicio = 2;
const fim = 4;

frutas.splice(inicio, fim - inicio + 1);

console.log(frutas);
// ["maçã", "banana", "manga"]