const valor = Number(prompt('Ingresa un número para consultar su tabla:'));

function mostrarOperacion(factor) {
	const resultado = valor * factor;
	console.log(`${valor} x ${factor} = ${resultado}`);
}

Array.from({ length: 10 }, (_, posicion) => posicion + 1)
	.forEach(mostrarOperacion);
