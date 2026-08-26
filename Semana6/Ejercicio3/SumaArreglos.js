const valores = [4, 8, 15, 16, 23, 42];
const total = valores.reduce((acumulado, valorActual) => acumulado + valorActual, 0);

console.log('Arreglo:', valores);
console.log('Suma total:', total);
